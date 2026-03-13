import React, { createContext, useContext, useState, useCallback, useMemo, useEffect } from 'react';
import { Product, CartItem, User, Order, LoyaltyAccount, LoyaltyTransaction, Badge, LoyaltyStatus, CheckoutDetails } from '@/types';
import { statusThresholds, products } from '@/data/products';
import { useSupabaseAuth } from '@/hooks/useSupabaseAuth';
import { supabase } from '@/integrations/supabase/client';

const defaultLoyalty: LoyaltyAccount = {
  points: 0, totalSpent: 0, status: 'explorer', transactions: [], badges: [], totalDonated: 0,
};

function calcStatus(totalSpent: number): LoyaltyStatus {
  if (totalSpent >= statusThresholds.guardian.min) return 'guardian';
  if (totalSpent >= statusThresholds.conqueror.min) return 'conqueror';
  return 'explorer';
}

function getCashbackRate(status: LoyaltyStatus): number {
  return statusThresholds[status].cashback;
}

function genId() { return Math.random().toString(36).slice(2, 10); }

function randomDate(daysAgo: number) {
  const d = new Date();
  d.setDate(d.getDate() - Math.floor(Math.random() * daysAgo));
  return d.toISOString().slice(0, 10);
}

function getExpiryDate(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}

interface AppContextType {
  user: User | null;
  cart: CartItem[];
  orders: Order[];
  loyalty: LoyaltyAccount;
  isDemoMode: boolean;
  cartTotal: number;
  cartCount: number;
  isAuthenticated: boolean;
  authLoading: boolean;
  login: (phone: string, name?: string) => Promise<void>;
  logout: () => Promise<void>;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  placeOrder: (details: CheckoutDetails) => Promise<void>;
  spendPoints: (amount: number) => void;
  donatePoints: (amount: number) => void;
  fillDemoData: () => void;
}

const AppContext = createContext<AppContextType | null>(null);

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be inside AppProvider');
  return ctx;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const { user: supabaseUser, loading: authLoading, signInWithPhone, signOut } = useSupabaseAuth();

  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loyalty, setLoyalty] = useState<LoyaltyAccount>(defaultLoyalty);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [dataLoaded, setDataLoaded] = useState(false);

  const isAuthenticated = !!user;

  // Sync with Supabase auth
  useEffect(() => {
    if (supabaseUser) {
      const phone = supabaseUser.user_metadata?.phone || supabaseUser.email?.replace(/@.*/, '') || '';
      const name = supabaseUser.user_metadata?.name || '';
      setUser({ id: supabaseUser.id, phone, name });
    } else {
      setUser(null);
      setCart([]);
      setOrders([]);
      setLoyalty(defaultLoyalty);
      setIsDemoMode(false);
      setDataLoaded(false);
    }
  }, [supabaseUser]);

  // Load user data from Supabase when authenticated
  useEffect(() => {
    if (!supabaseUser || dataLoaded) return;

    const loadData = async () => {
      const userId = supabaseUser.id;

      // Load profile
      const { data: profile } = await supabase
        .from('profiles')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      if (profile) {
        setUser(prev => prev ? { ...prev, name: profile.name || '', phone: profile.phone || prev.phone } : prev);
      }

      // Load cart items
      const { data: cartItems } = await supabase
        .from('cart_items')
        .select('*')
        .eq('user_id', userId);

      if (cartItems && cartItems.length > 0) {
        const cartWithProducts: CartItem[] = cartItems
          .map(ci => {
            const product = products.find(p => p.id === ci.product_id);
            return product ? { product, quantity: ci.quantity } : null;
          })
          .filter(Boolean) as CartItem[];
        setCart(cartWithProducts);
      }

      // Load orders with items
      const { data: orderRows } = await supabase
        .from('orders')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      if (orderRows && orderRows.length > 0) {
        const loadedOrders: Order[] = [];
        for (const o of orderRows) {
          const { data: items } = await supabase
            .from('order_items')
            .select('*')
            .eq('order_id', o.id);

          loadedOrders.push({
            id: o.id,
            items: (items || []).map(i => ({ productName: i.product_name, quantity: i.quantity, price: i.price })),
            total: o.total,
            bonusUsed: o.bonus_used,
            bonusEarned: o.bonus_earned,
            status: o.status as Order['status'],
            date: o.created_at.slice(0, 10),
            donatedToEco: o.donated_to_eco,
          });
        }
        setOrders(loadedOrders);
      }

      // Load loyalty
      const { data: loyaltyRow } = await supabase
        .from('loyalty_accounts')
        .select('*')
        .eq('user_id', userId)
        .maybeSingle();

      const { data: txRows } = await supabase
        .from('loyalty_transactions')
        .select('*')
        .eq('user_id', userId)
        .order('created_at', { ascending: false });

      const { data: badgeRows } = await supabase
        .from('badges')
        .select('*')
        .eq('user_id', userId);

      if (loyaltyRow) {
        setLoyalty({
          points: loyaltyRow.points,
          totalSpent: loyaltyRow.total_spent,
          status: loyaltyRow.status as LoyaltyStatus,
          totalDonated: loyaltyRow.total_donated,
          transactions: (txRows || []).map(t => ({
            id: t.id,
            type: t.type as LoyaltyTransaction['type'],
            amount: t.amount,
            description: t.description,
            date: t.created_at.slice(0, 10),
            expiresAt: t.expires_at || undefined,
          })),
          badges: (badgeRows || []).map(b => ({
            id: b.id,
            name: b.name,
            description: b.description,
            icon: b.icon,
            earnedAt: b.earned_at.slice(0, 10),
          })),
        });
      }

      setDataLoaded(true);
    };

    loadData();
  }, [supabaseUser, dataLoaded]);

  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.product.price * i.quantity, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);

  // Sync cart to Supabase
  const syncCart = useCallback(async (newCart: CartItem[]) => {
    if (!supabaseUser) return;
    const userId = supabaseUser.id;

    // Delete all then insert (simple sync)
    await supabase.from('cart_items').delete().eq('user_id', userId);
    if (newCart.length > 0) {
      await supabase.from('cart_items').insert(
        newCart.map(ci => ({ user_id: userId, product_id: ci.product.id, quantity: ci.quantity }))
      );
    }
  }, [supabaseUser]);

  const login = useCallback(async (phone: string, _name?: string) => {
    await signInWithPhone(phone);
  }, [signInWithPhone]);

  const logout = useCallback(async () => {
    await signOut();
  }, [signOut]);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      const next = existing
        ? prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i)
        : [...prev, { product, quantity: 1 }];
      syncCart(next);
      return next;
    });
  }, [syncCart]);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => {
      const next = prev.filter(i => i.product.id !== productId);
      syncCart(next);
      return next;
    });
  }, [syncCart]);

  const updateQuantity = useCallback((productId: string, qty: number) => {
    if (qty <= 0) { removeFromCart(productId); return; }
    setCart(prev => {
      const next = prev.map(i => i.product.id === productId ? { ...i, quantity: qty } : i);
      syncCart(next);
      return next;
    });
  }, [removeFromCart, syncCart]);

  const clearCart = useCallback(() => {
    setCart([]);
    syncCart([]);
  }, [syncCart]);

  const placeOrder = useCallback(async (details: CheckoutDetails) => {
    if (!supabaseUser) return;
    const userId = supabaseUser.id;
    const total = cartTotal - details.bonusToSpend;
    const status = calcStatus(loyalty.totalSpent + total);
    const cashbackRate = getCashbackRate(status);
    const bonusEarned = Math.floor(total * cashbackRate / 100);

    // Insert order
    const { data: orderRow, error: orderError } = await supabase
      .from('orders')
      .insert({
        user_id: userId,
        total,
        bonus_used: details.bonusToSpend,
        bonus_earned: bonusEarned,
        status: 'processing',
        donated_to_eco: details.donateToEco,
      })
      .select()
      .single();

    if (orderError || !orderRow) {
      console.error('Order insert failed', orderError);
      return;
    }

    // Insert order items
    await supabase.from('order_items').insert(
      cart.map(i => ({
        order_id: orderRow.id,
        product_name: i.product.name,
        product_id: i.product.id,
        quantity: i.quantity,
        price: i.product.price,
      }))
    );

    // Update loyalty
    const newTotalSpent = loyalty.totalSpent + total;
    const newStatus = calcStatus(newTotalSpent);
    const donationAmount = details.donateToEco ? 50 : 0;
    const newPoints = loyalty.points - details.bonusToSpend + bonusEarned - donationAmount;

    await supabase.from('loyalty_accounts').update({
      points: newPoints,
      total_spent: newTotalSpent,
      status: newStatus,
      total_donated: loyalty.totalDonated + donationAmount,
    }).eq('user_id', userId);

    // Insert loyalty transactions
    const txs: { user_id: string; type: string; amount: number; description: string; expires_at?: string }[] = [];
    if (details.bonusToSpend > 0) {
      txs.push({ user_id: userId, type: 'spent', amount: -details.bonusToSpend, description: `Списание на заказ ${orderRow.id.slice(0, 8)}` });
    }
    txs.push({ user_id: userId, type: 'cashback', amount: bonusEarned, description: `Кэшбек ${cashbackRate}% за заказ`, expires_at: getExpiryDate(365) });
    if (details.donateToEco) {
      txs.push({ user_id: userId, type: 'donation', amount: -donationAmount, description: 'Пожертвование в эко-фонд' });
    }
    await supabase.from('loyalty_transactions').insert(txs);

    // Clear cart
    await supabase.from('cart_items').delete().eq('user_id', userId);

    // Update local state
    const order: Order = {
      id: orderRow.id,
      items: cart.map(i => ({ productName: i.product.name, quantity: i.quantity, price: i.product.price })),
      total,
      bonusUsed: details.bonusToSpend,
      bonusEarned,
      status: 'processing',
      date: new Date().toISOString().slice(0, 10),
      donatedToEco: details.donateToEco,
    };

    setOrders(prev => [order, ...prev]);
    setCart([]);
    setLoyalty(prev => ({
      ...prev,
      points: newPoints,
      totalSpent: newTotalSpent,
      status: newStatus,
      totalDonated: prev.totalDonated + donationAmount,
      transactions: [
        ...txs.map(t => ({ id: genId(), type: t.type as LoyaltyTransaction['type'], amount: t.amount, description: t.description, date: new Date().toISOString().slice(0, 10), expiresAt: t.expires_at })),
        ...prev.transactions,
      ],
    }));
  }, [cart, cartTotal, loyalty, supabaseUser]);

  const spendPoints = useCallback((amount: number) => {
    setLoyalty(prev => ({ ...prev, points: prev.points - amount }));
    if (supabaseUser) {
      supabase.from('loyalty_accounts').update({ points: loyalty.points - amount }).eq('user_id', supabaseUser.id);
    }
  }, [supabaseUser, loyalty.points]);

  const donatePoints = useCallback(async (amount: number) => {
    if (!supabaseUser) return;
    const userId = supabaseUser.id;

    await supabase.from('loyalty_accounts').update({
      points: loyalty.points - amount,
      total_donated: loyalty.totalDonated + amount,
    }).eq('user_id', userId);

    await supabase.from('loyalty_transactions').insert({
      user_id: userId,
      type: 'donation',
      amount: -amount,
      description: 'Пожертвование «Подарить баллы Арктике»',
    });

    setLoyalty(prev => ({
      ...prev,
      points: prev.points - amount,
      totalDonated: prev.totalDonated + amount,
      transactions: [
        { id: genId(), type: 'donation', amount: -amount, description: 'Пожертвование «Подарить баллы Арктике»', date: new Date().toISOString().slice(0, 10) },
        ...prev.transactions,
      ],
    }));
  }, [supabaseUser, loyalty.points, loyalty.totalDonated]);

  const fillDemoData = useCallback(async () => {
    if (!supabaseUser) return;
    const userId = supabaseUser.id;
    setIsDemoMode(true);

    // Update profile name
    await supabase.from('profiles').update({ name: 'Анна Северная' }).eq('user_id', userId);
    setUser(prev => prev ? { ...prev, name: 'Анна Северная' } : prev);

    // Demo orders
    const demoOrdersData = [
      { total: 4380, bonus_used: 0, bonus_earned: 219, status: 'delivered', donated_to_eco: false, items: [{ product_name: 'Адаптивный крем-батэр «Арктическая энергия»', quantity: 1, price: 2490 }, { product_name: 'Тоник «Северная брусника и мох»', quantity: 1, price: 1890 }] },
      { total: 5080, bonus_used: 200, bonus_earned: 254, status: 'shipped', donated_to_eco: true, items: [{ product_name: 'Питательный крем «Постбиотики и северные травы»', quantity: 1, price: 3490 }, { product_name: 'Пенка «Арктический Иммуно-Бустер»', quantity: 1, price: 1590 }] },
      { total: 7780, bonus_used: 0, bonus_earned: 389, status: 'processing', donated_to_eco: false, items: [{ product_name: 'Сыворотка «Антиоксиданты Арктики»', quantity: 2, price: 3890 }] },
    ];

    const insertedOrders: Order[] = [];
    for (const od of demoOrdersData) {
      const { data: row } = await supabase.from('orders').insert({
        user_id: userId, total: od.total, bonus_used: od.bonus_used, bonus_earned: od.bonus_earned,
        status: od.status, donated_to_eco: od.donated_to_eco,
      }).select().single();

      if (row) {
        await supabase.from('order_items').insert(
          od.items.map(it => ({ order_id: row.id, product_name: it.product_name, quantity: it.quantity, price: it.price }))
        );
        insertedOrders.push({
          id: row.id, items: od.items.map(it => ({ productName: it.product_name, quantity: it.quantity, price: it.price })),
          total: od.total, bonusUsed: od.bonus_used, bonusEarned: od.bonus_earned,
          status: od.status as Order['status'], date: row.created_at.slice(0, 10), donatedToEco: od.donated_to_eco,
        });
      }
    }
    setOrders(insertedOrders);

    // Demo loyalty transactions
    const demoTxs: { user_id: string; type: string; amount: number; description: string; expires_at?: string }[] = [];
    const types = ['cashback', 'promo', 'spent', 'bonus', 'donation'] as const;
    for (let i = 0; i < 25; i++) {
      const t = types[i % types.length];
      const amt = t === 'spent' || t === 'donation' ? -(Math.floor(Math.random() * 200) + 50) : (Math.floor(Math.random() * 300) + 30);
      demoTxs.push({
        user_id: userId, type: t, amount: amt,
        description: t === 'cashback' ? 'Кэшбек за покупку' : t === 'promo' ? 'Промо-бонус' : t === 'spent' ? 'Списание баллов' : t === 'donation' ? 'Пожертвование' : 'Бонус за активность',
        ...(t === 'cashback' ? { expires_at: getExpiryDate(365) } : t === 'promo' ? { expires_at: getExpiryDate(45) } : {}),
      });
    }
    await supabase.from('loyalty_transactions').insert(demoTxs);

    // Demo badges
    const demoBadges = [
      { user_id: userId, name: 'Первопроходец', description: 'Первая покупка', icon: '🏔️' },
      { user_id: userId, name: 'Эко-герой', description: 'Первое пожертвование', icon: '🌿' },
      { user_id: userId, name: 'Знаток', description: 'Пройден квиз о коже', icon: '🧪' },
    ];
    await supabase.from('badges').insert(demoBadges);

    // Update loyalty account
    await supabase.from('loyalty_accounts').update({
      points: 1847, total_spent: 21750, status: 'conqueror' as const, total_donated: 350,
    }).eq('user_id', userId);

    // Reload data
    setDataLoaded(false);
  }, [supabaseUser]);

  const value = useMemo<AppContextType>(() => ({
    user, cart, orders, loyalty, isDemoMode, cartTotal, cartCount, isAuthenticated, authLoading,
    login, logout, addToCart, removeFromCart, updateQuantity, clearCart,
    placeOrder, spendPoints, donatePoints, fillDemoData,
  }), [user, cart, orders, loyalty, isDemoMode, cartTotal, cartCount, isAuthenticated, authLoading,
    login, logout, addToCart, removeFromCart, updateQuantity, clearCart,
    placeOrder, spendPoints, donatePoints, fillDemoData]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
