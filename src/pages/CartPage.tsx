import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Trash2, ArrowLeft, Gift, Loader2, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import ProductImage from '@/components/ProductImage';

export default function CartPage() {
  const { cart, cartTotal, updateQuantity, removeFromCart, isAuthenticated, loyalty, placeOrder, clearCart } = useApp();
  const navigate = useNavigate();
  const [bonusToSpend, setBonusToSpend] = useState(0);
  const [donateToEco, setDonateToEco] = useState(false);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [isOrdering, setIsOrdering] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [showCheckout, setShowCheckout] = useState(false);

  const maxBonus = Math.min(loyalty.points, Math.floor(cartTotal * 0.3));
  const finalTotal = cartTotal - bonusToSpend;

  const handleOrder = () => {
    setIsOrdering(true);
    setTimeout(() => {
      placeOrder({ name, phone, address, bonusToSpend, donateToEco });
      setIsOrdering(false);
      setOrderPlaced(true);
    }, 1500);
  };

  if (orderPlaced) {
    return (
      <main className="pt-24 pb-16 min-h-screen container mx-auto px-4 text-center">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.5 }}>
          <CheckCircle2 className="h-16 w-16 text-primary mx-auto mb-4" />
          <h1 className="font-display font-light text-3xl mb-3">Заказ оформлен!</h1>
          <p className="text-muted-foreground mb-6">Бонусы начислены. Спасибо за покупку!</p>
          <div className="flex justify-center gap-3">
            <Link to="/account"><Button>В личный кабинет</Button></Link>
            <Link to="/catalog"><Button variant="ghost">Продолжить покупки</Button></Link>
          </div>
        </motion.div>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="pt-24 pb-16 min-h-screen container mx-auto px-4 text-center">
        <h1 className="font-display font-light text-3xl mb-3">Корзина пуста</h1>
        <p className="text-muted-foreground mb-6">Добавьте товары из каталога</p>
        <Link to="/catalog"><Button variant="hero" size="lg">Перейти в каталог</Button></Link>
      </main>
    );
  }

  return (
    <main className="pt-20 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-3xl">
        <Link to="/catalog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" /> Каталог
        </Link>
        <h1 className="font-display font-extralight text-4xl mb-8 tracking-tight">Корзина</h1>

        <div className="space-y-4 mb-8">
          {cart.map(item => (
            <motion.div
              key={item.product.id}
              layout
              className="flex gap-4 items-center glass rounded-2xl p-4 border border-border/50"
            >
              <ProductImage
                gradientClass={item.product.gradientClass}
                icon={item.product.icon}
                name={item.product.name}
                className="w-20 h-20 flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <h3 className="font-display text-sm font-semibold truncate">{item.product.name}</h3>
                <p className="text-sm text-muted-foreground">{item.product.price.toLocaleString('ru-RU')} ₽</p>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.quantity - 1)}>
                  <Minus className="h-3 w-3" />
                </Button>
                <span className="font-medium text-sm w-6 text-center">{item.quantity}</span>
                <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => updateQuantity(item.product.id, item.quantity + 1)}>
                  <Plus className="h-3 w-3" />
                </Button>
                <Button variant="ghost" size="icon" className="h-8 w-8 text-destructive" onClick={() => removeFromCart(item.product.id)}>
                  <Trash2 className="h-3 w-3" />
                </Button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bonus Slider */}
        {isAuthenticated && loyalty.points > 0 && (
          <div className="glass rounded-2xl p-5 border border-border/50 mb-4">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm font-medium">Списать бонусы</span>
              <span className="text-sm text-primary font-bold">{bonusToSpend} из {loyalty.points}</span>
            </div>
            <input
              type="range"
              min={0}
              max={maxBonus}
              value={bonusToSpend}
              onChange={e => setBonusToSpend(Number(e.target.value))}
              className="w-full accent-primary"
            />
            <p className="text-xs text-muted-foreground mt-1">Можно списать до 30% от суммы заказа</p>
          </div>
        )}

        {/* Eco Donate */}
        <label className="flex items-center gap-3 glass rounded-2xl p-4 border border-border/50 mb-6 cursor-pointer">
          <input type="checkbox" checked={donateToEco} onChange={e => setDonateToEco(e.target.checked)} className="accent-primary w-5 h-5" />
          <div>
            <span className="text-sm font-medium flex items-center gap-1"><Gift className="h-4 w-4 text-primary" /> Пожертвовать 50 баллов в эко-фонд</span>
            <span className="text-xs text-muted-foreground">Ваш вклад в сохранение арктических экосистем</span>
          </div>
        </label>

        {/* Total */}
        <div className="flex items-center justify-between mb-6">
          <span className="text-lg font-display">Итого</span>
          <div className="text-right">
            {bonusToSpend > 0 && <p className="text-sm text-muted-foreground line-through">{cartTotal.toLocaleString('ru-RU')} ₽</p>}
            <p className="text-2xl font-display font-bold">{finalTotal.toLocaleString('ru-RU')} ₽</p>
          </div>
        </div>

        {!showCheckout ? (
          <Button
            variant="hero"
            size="xl"
            className="w-full"
            onClick={() => isAuthenticated ? setShowCheckout(true) : navigate('/auth')}
          >
            {isAuthenticated ? 'Оформить заказ' : 'Войти для оформления'}
          </Button>
        ) : (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-3">
            <input
              placeholder="Имя"
              value={name}
              onChange={e => setName(e.target.value)}
              className="w-full h-12 px-4 rounded-2xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              placeholder="Телефон"
              value={phone}
              onChange={e => setPhone(e.target.value)}
              className="w-full h-12 px-4 rounded-2xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <input
              placeholder="Адрес доставки"
              value={address}
              onChange={e => setAddress(e.target.value)}
              className="w-full h-12 px-4 rounded-2xl border border-input bg-background text-sm focus:outline-none focus:ring-2 focus:ring-ring"
            />
            <Button
              variant="hero"
              size="xl"
              className="w-full"
              onClick={handleOrder}
              disabled={isOrdering || !name || !phone}
            >
              {isOrdering ? <><Loader2 className="h-4 w-4 animate-spin" /> Оформляем...</> : `Оплатить ${finalTotal.toLocaleString('ru-RU')} ₽ (демо)`}
            </Button>
          </motion.div>
        )}
      </div>
    </main>
  );
}
