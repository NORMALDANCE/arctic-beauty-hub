import React, { createContext, useContext, useState, useCallback, useMemo } from 'react';
import { Product, CartItem, User, Order, LoyaltyAccount, LoyaltyTransaction, Badge, LoyaltyStatus, CheckoutDetails } from '@/types';
import { statusThresholds } from '@/data/products';

const defaultLoyalty: LoyaltyAccount = {
  points: 0,
  totalSpent: 0,
  status: 'explorer',
  transactions: [],
  badges: [],
  totalDonated: 0,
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

interface AppContextType {
  user: User | null;
  cart: CartItem[];
  orders: Order[];
  loyalty: LoyaltyAccount;
  isDemoMode: boolean;
  cartTotal: number;
  cartCount: number;
  isAuthenticated: boolean;
  login: (phone: string, name?: string) => void;
  logout: () => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, qty: number) => void;
  clearCart: () => void;
  placeOrder: (details: CheckoutDetails) => void;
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
  const [user, setUser] = useState<User | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loyalty, setLoyalty] = useState<LoyaltyAccount>(defaultLoyalty);
  const [isDemoMode, setIsDemoMode] = useState(false);

  const isAuthenticated = !!user;

  const cartTotal = useMemo(() => cart.reduce((s, i) => s + i.product.price * i.quantity, 0), [cart]);
  const cartCount = useMemo(() => cart.reduce((s, i) => s + i.quantity, 0), [cart]);

  const login = useCallback((phone: string, name?: string) => {
    setUser({ id: genId(), phone, name: name || '' });
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setCart([]);
    setOrders([]);
    setLoyalty(defaultLoyalty);
    setIsDemoMode(false);
  }, []);

  const addToCart = useCallback((product: Product) => {
    setCart(prev => {
      const existing = prev.find(i => i.product.id === product.id);
      if (existing) return prev.map(i => i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i);
      return [...prev, { product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart(prev => prev.filter(i => i.product.id !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, qty: number) => {
    if (qty <= 0) { removeFromCart(productId); return; }
    setCart(prev => prev.map(i => i.product.id === productId ? { ...i, quantity: qty } : i));
  }, [removeFromCart]);

  const clearCart = useCallback(() => setCart([]), []);

  const addTransaction = useCallback((tx: Omit<LoyaltyTransaction, 'id'>) => {
    setLoyalty(prev => ({
      ...prev,
      transactions: [{ ...tx, id: genId() }, ...prev.transactions],
    }));
  }, []);

  const placeOrder = useCallback((details: CheckoutDetails) => {
    const total = cartTotal - details.bonusToSpend;
    const status = calcStatus(loyalty.totalSpent + total);
    const cashbackRate = getCashbackRate(status);
    const bonusEarned = Math.floor(total * cashbackRate / 100);

    const order: Order = {
      id: genId(),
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

    setLoyalty(prev => {
      const newTotalSpent = prev.totalSpent + total;
      const newStatus = calcStatus(newTotalSpent);
      const newPoints = prev.points - details.bonusToSpend + bonusEarned;
      const donationAmount = details.donateToEco ? 50 : 0;
      const txs: LoyaltyTransaction[] = [];
      if (details.bonusToSpend > 0) {
        txs.push({ id: genId(), type: 'spent', amount: -details.bonusToSpend, description: `Списание на заказ ${order.id.slice(0, 6)}`, date: order.date });
      }
      txs.push({ id: genId(), type: 'cashback', amount: bonusEarned, description: `Кэшбек ${cashbackRate}% за заказ`, date: order.date, expiresAt: getExpiryDate(365) });
      if (details.donateToEco) {
        txs.push({ id: genId(), type: 'donation', amount: -donationAmount, description: 'Пожертвование в эко-фонд', date: order.date });
      }
      return {
        ...prev,
        points: newPoints - donationAmount,
        totalSpent: newTotalSpent,
        status: newStatus,
        transactions: [...txs, ...prev.transactions],
        totalDonated: prev.totalDonated + donationAmount,
      };
    });
  }, [cart, cartTotal, loyalty.totalSpent]);

  const spendPoints = useCallback((amount: number) => {
    setLoyalty(prev => ({ ...prev, points: prev.points - amount }));
  }, []);

  const donatePoints = useCallback((amount: number) => {
    setLoyalty(prev => ({
      ...prev,
      points: prev.points - amount,
      totalDonated: prev.totalDonated + amount,
      transactions: [
        { id: genId(), type: 'donation', amount: -amount, description: 'Пожертвование «Подарить баллы Арктике»', date: new Date().toISOString().slice(0, 10) },
        ...prev.transactions,
      ],
    }));
  }, []);

  const fillDemoData = useCallback(() => {
    const demoUser: User = { id: 'demo-user', phone: '+7 900 123-45-67', name: 'Анна Северная' };
    setUser(demoUser);
    setIsDemoMode(true);

    const demoOrders: Order[] = [
      { id: 'ord-001', items: [{ productName: 'Адаптивный крем-батэр «Арктическая энергия»', quantity: 1, price: 2490 }, { productName: 'Тоник «Северная брусника и мох»', quantity: 1, price: 1890 }], total: 4380, bonusUsed: 0, bonusEarned: 219, status: 'delivered', date: randomDate(60), donatedToEco: false },
      { id: 'ord-002', items: [{ productName: 'Питательный крем «Постбиотики и северные травы»', quantity: 1, price: 3490 }, { productName: 'Пенка «Арктический Иммуно-Бустер»', quantity: 1, price: 1590 }], total: 5080, bonusUsed: 200, bonusEarned: 254, status: 'shipped', date: randomDate(14), donatedToEco: true },
      { id: 'ord-003', items: [{ productName: 'Сыворотка «Антиоксиданты Арктики»', quantity: 2, price: 3890 }], total: 7780, bonusUsed: 0, bonusEarned: 389, status: 'processing', date: randomDate(2), donatedToEco: false },
    ];

    const demoTxs: LoyaltyTransaction[] = [];
    for (let i = 0; i < 25; i++) {
      const types: LoyaltyTransaction['type'][] = ['cashback', 'promo', 'spent', 'bonus', 'donation'];
      const t = types[i % types.length];
      const amt = t === 'spent' || t === 'donation' ? -(Math.floor(Math.random() * 200) + 50) : (Math.floor(Math.random() * 300) + 30);
      demoTxs.push({
        id: genId(),
        type: t,
        amount: amt,
        description: t === 'cashback' ? 'Кэшбек за покупку' : t === 'promo' ? 'Промо-бонус' : t === 'spent' ? 'Списание баллов' : t === 'donation' ? 'Пожертвование' : 'Бонус за активность',
        date: randomDate(180),
        ...(t === 'cashback' ? { expiresAt: getExpiryDate(365) } : t === 'promo' ? { expiresAt: getExpiryDate(45) } : {}),
      });
    }

    const demoBadges: Badge[] = [
      { id: 'b1', name: 'Первопроходец', description: 'Первая покупка', icon: '🏔️', earnedAt: randomDate(90) },
      { id: 'b2', name: 'Эко-герой', description: 'Первое пожертвование', icon: '🌿', earnedAt: randomDate(45) },
      { id: 'b3', name: 'Знаток', description: 'Пройден квиз о коже', icon: '🧪', earnedAt: randomDate(20) },
    ];

    setOrders(demoOrders);
    setLoyalty({
      points: 1847,
      totalSpent: 21750,
      status: 'conqueror',
      transactions: demoTxs.sort((a, b) => b.date.localeCompare(a.date)),
      badges: demoBadges,
      totalDonated: 350,
    });
  }, []);

  const value = useMemo<AppContextType>(() => ({
    user, cart, orders, loyalty, isDemoMode, cartTotal, cartCount, isAuthenticated,
    login, logout, addToCart, removeFromCart, updateQuantity, clearCart,
    placeOrder, spendPoints, donatePoints, fillDemoData,
  }), [user, cart, orders, loyalty, isDemoMode, cartTotal, cartCount, isAuthenticated,
    login, logout, addToCart, removeFromCart, updateQuantity, clearCart,
    placeOrder, spendPoints, donatePoints, fillDemoData]);

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

function getExpiryDate(days: number) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().slice(0, 10);
}
