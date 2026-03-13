import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Star, Gift, ShoppingBag, ArrowUpRight, ArrowDownRight, LogOut,
  TreePine, Award, QrCode, Loader2, Heart
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';
import { statusLabels, statusThresholds } from '@/data/products';
import { LoyaltyStatus } from '@/types';

const statusInfo: Record<LoyaltyStatus, { color: string; next: string; nextMin: number }> = {
  explorer: { color: 'text-muted-foreground', next: 'Покоритель Севера', nextMin: 5000 },
  conqueror: { color: 'text-accent', next: 'Хранитель Арктики', nextMin: 25000 },
  guardian: { color: 'text-primary', next: '', nextMin: 0 },
};

export default function AccountPage() {
  const { user, isAuthenticated, loyalty, orders, logout, donatePoints, fillDemoData, isDemoMode, authLoading } = useApp();
  const navigate = useNavigate();
  const [donateAmount, setDonateAmount] = useState(100);
  const [donating, setDonating] = useState(false);
  const [showDonate, setShowDonate] = useState(false);
  const [activeTab, setActiveTab] = useState<'orders' | 'transactions' | 'badges'>('orders');

  if (!isAuthenticated) {
    return (
      <main className="pt-24 pb-16 min-h-screen container mx-auto px-4 text-center">
        <h1 className="font-display font-light text-3xl mb-3">Личный кабинет</h1>
        <p className="text-muted-foreground mb-6">Войдите, чтобы увидеть свои данные</p>
        <div className="flex flex-col gap-3 items-center">
          <Link to="/auth"><Button variant="hero" size="lg">Войти</Button></Link>
          <Button variant="glass" size="lg" onClick={() => { fillDemoData(); }}>
            ✨ Заполнить демо-данные
          </Button>
        </div>
      </main>
    );
  }

  const si = statusInfo[loyalty.status];
  const progress = loyalty.status === 'guardian' ? 100 : Math.min(100, (loyalty.totalSpent / si.nextMin) * 100);
  const cashbackRate = statusThresholds[loyalty.status].cashback;
  const tundraM2 = Math.floor((loyalty.totalDonated + loyalty.totalSpent * 0.01) / 10);

  const handleDonate = () => {
    setDonating(true);
    setTimeout(() => {
      donatePoints(donateAmount);
      setDonating(false);
      setShowDonate(false);
    }, 1000);
  };

  const txTypeIcon = (type: string) => {
    switch (type) {
      case 'cashback': return <ArrowDownRight className="h-4 w-4 text-accent" />;
      case 'promo': return <Gift className="h-4 w-4 text-primary" />;
      case 'spent': return <ArrowUpRight className="h-4 w-4 text-destructive" />;
      case 'donation': return <Heart className="h-4 w-4 text-primary" />;
      default: return <Star className="h-4 w-4 text-accent" />;
    }
  };

  return (
    <main className="pt-20 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-8 max-w-2xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="font-display font-extralight text-3xl tracking-tight">{user?.name || 'Кабинет'}</h1>
            <p className="text-sm text-muted-foreground">{user?.phone}</p>
          </div>
          <div className="flex gap-2">
            {isDemoMode && (
              <span className="px-3 py-1 rounded-full bg-accent/20 text-accent text-xs font-medium">DEMO</span>
            )}
            <Button variant="ghost" size="icon" onClick={() => { logout(); navigate('/'); }}>
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Demo Button */}
        {!isDemoMode && (
          <Button variant="glass" className="w-full mb-6" onClick={fillDemoData}>
            ✨ Заполнить демо-данные
          </Button>
        )}

        {/* Bonus Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl p-6 mb-4 bg-gradient-to-br from-foreground to-foreground/80 text-background"
        >
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs opacity-60 mb-1">Мои бонусы</p>
              <p className="font-display text-4xl font-bold">{loyalty.points.toLocaleString('ru-RU')}</p>
              <p className="text-sm opacity-60">≈ {loyalty.points} ₽</p>
            </div>
            <div className="text-right">
              <p className={`text-sm font-semibold ${si.color === 'text-primary' ? 'text-berry-light' : si.color === 'text-accent' ? 'text-icy-light' : 'opacity-70'}`}>
                {statusLabels[loyalty.status]}
              </p>
              <p className="text-xs opacity-60">Кэшбек {cashbackRate}%</p>
            </div>
          </div>

          {/* Progress */}
          {loyalty.status !== 'guardian' && (
            <div className="mb-4">
              <div className="flex justify-between text-xs opacity-60 mb-1">
                <span>{loyalty.totalSpent.toLocaleString('ru-RU')} ₽</span>
                <span>{si.nextMin.toLocaleString('ru-RU')} ₽ → {si.next}</span>
              </div>
              <div className="h-1.5 bg-background/20 rounded-full overflow-hidden">
                <div className="h-full bg-accent rounded-full transition-all duration-500" style={{ width: `${progress}%` }} />
              </div>
            </div>
          )}

          {/* QR */}
          <div className="flex items-center justify-center gap-2 pt-4 border-t border-background/10">
            <QrCode className="h-5 w-5 opacity-40" />
            <span className="text-xs opacity-40 font-mono">FSK-{user?.id?.slice(0, 8)?.toUpperCase()}</span>
          </div>
        </motion.div>

        {/* Eco Impact */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="rounded-2xl p-5 mb-4 bg-card border border-border"
        >
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
              <TreePine className="h-6 w-6 text-primary" />
            </div>
            <div>
              <p className="text-sm font-semibold">Ваши покупки помогли спасти</p>
              <p className="font-display text-2xl font-bold text-primary">{tundraM2} м² тундры</p>
            </div>
          </div>
        </motion.div>

        {/* Donate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl p-5 mb-6 bg-card border border-border"
        >
          {!showDonate ? (
            <Button variant="glass" className="w-full" onClick={() => setShowDonate(true)}>
              <Heart className="h-4 w-4 text-primary" /> Подарить баллы Арктике
            </Button>
          ) : (
            <div>
              <p className="text-sm font-semibold mb-3">Подарить баллы</p>
              <input
                type="range"
                min={50}
                max={Math.min(loyalty.points, 2000)}
                step={50}
                value={donateAmount}
                onChange={e => setDonateAmount(Number(e.target.value))}
                className="w-full accent-primary mb-2"
              />
              <div className="flex justify-between text-sm mb-4">
                <span className="font-bold text-primary">{donateAmount} баллов</span>
                <span className="text-muted-foreground">≈ {Math.floor(donateAmount / 250)} кг пластика</span>
              </div>
              <div className="flex gap-2">
                <Button variant="hero" className="flex-1" onClick={handleDonate} disabled={donating || donateAmount > loyalty.points}>
                  {donating ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Пожертвовать'}
                </Button>
                <Button variant="ghost" onClick={() => setShowDonate(false)}>Отмена</Button>
              </div>
              <div className="mt-3 glass rounded-xl p-3 text-center">
                <p className="text-xs text-muted-foreground">Сообщество пожертвовало</p>
                <p className="font-display font-bold text-lg text-primary">12 480 баллов</p>
              </div>
            </div>
          )}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 mb-4 bg-secondary rounded-xl p-1">
          {[
            { key: 'orders' as const, label: 'Заказы', icon: ShoppingBag },
            { key: 'transactions' as const, label: 'Баллы', icon: Star },
            { key: 'badges' as const, label: 'Бейджи', icon: Award },
          ].map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex-1 flex items-center justify-center gap-1.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                activeTab === tab.key ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground'
              }`}
            >
              <tab.icon className="h-4 w-4" />
              {tab.label}
            </button>
          ))}
        </div>

        {/* Orders */}
        {activeTab === 'orders' && (
          <div className="space-y-3">
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <ShoppingBag className="h-10 w-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground">Заказов пока нет</p>
                <Link to="/catalog"><Button variant="ghost" className="mt-3">В каталог</Button></Link>
              </div>
            ) : orders.map(order => (
              <div key={order.id} className="glass rounded-2xl p-4 border border-border/50">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-xs text-muted-foreground">#{order.id.slice(0, 8)}</span>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                    order.status === 'delivered' ? 'bg-primary/10 text-primary' :
                    order.status === 'shipped' ? 'bg-accent/20 text-accent' :
                    'bg-muted text-muted-foreground'
                  }`}>
                    {order.status === 'delivered' ? 'Доставлен' : order.status === 'shipped' ? 'В пути' : 'Обработка'}
                  </span>
                </div>
                <div className="space-y-1 mb-2">
                  {order.items.map((item, i) => (
                    <p key={i} className="text-sm">{item.productName} <span className="text-muted-foreground">×{item.quantity}</span></p>
                  ))}
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">{order.date}</span>
                  <span className="font-bold">{order.total.toLocaleString('ru-RU')} ₽</span>
                </div>
                {order.bonusEarned > 0 && (
                  <p className="text-xs text-accent mt-1">+{order.bonusEarned} бонусов начислено</p>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Transactions */}
        {activeTab === 'transactions' && (
          <div className="space-y-2">
            {loyalty.transactions.length === 0 ? (
              <div className="text-center py-12">
                <Star className="h-10 w-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground">Транзакций пока нет</p>
              </div>
            ) : loyalty.transactions.map(tx => (
              <div key={tx.id} className="flex items-center gap-3 py-3 border-b border-border/50 last:border-0">
                {txTypeIcon(tx.type)}
                <div className="flex-1 min-w-0">
                  <p className="text-sm truncate">{tx.description}</p>
                  <p className="text-xs text-muted-foreground">{tx.date}{tx.expiresAt ? ` • до ${tx.expiresAt}` : ''}</p>
                </div>
                <span className={`font-mono text-sm font-semibold ${tx.amount > 0 ? 'text-accent' : 'text-foreground'}`}>
                  {tx.amount > 0 ? '+' : ''}{tx.amount}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Badges */}
        {activeTab === 'badges' && (
          <div className="grid grid-cols-2 gap-3">
            {loyalty.badges.length === 0 ? (
              <div className="col-span-2 text-center py-12">
                <Award className="h-10 w-10 text-muted-foreground/20 mx-auto mb-3" />
                <p className="text-muted-foreground">Бейджей пока нет</p>
              </div>
            ) : loyalty.badges.map(badge => (
              <div key={badge.id} className="glass rounded-2xl p-4 border border-border/50 text-center">
                <span className="text-3xl mb-2 block">{badge.icon}</span>
                <p className="font-display text-sm font-semibold">{badge.name}</p>
                <p className="text-xs text-muted-foreground mt-1">{badge.description}</p>
                <p className="text-[10px] text-muted-foreground/60 mt-2">{badge.earnedAt}</p>
              </div>
            ))}
          </div>
        )}

        {/* Loyalty Info */}
        <div className="mt-8 glass rounded-2xl p-6 border border-border/50">
          <h3 className="font-display font-semibold text-lg mb-4">Программа лояльности</h3>
          <div className="space-y-4">
            {(['explorer', 'conqueror', 'guardian'] as LoyaltyStatus[]).map(s => {
              const t = statusThresholds[s];
              const isActive = loyalty.status === s;
              return (
                <div key={s} className={`flex items-center gap-3 p-3 rounded-xl ${isActive ? 'bg-primary/5 border border-primary/20' : ''}`}>
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${isActive ? 'bg-primary text-primary-foreground' : 'bg-muted'}`}>
                    <span className="text-sm font-bold">{t.cashback}%</span>
                  </div>
                  <div>
                    <p className="text-sm font-semibold">{statusLabels[s]}</p>
                    <p className="text-xs text-muted-foreground">
                      {t.max === Infinity ? `от ${t.min.toLocaleString('ru-RU')} ₽` : `${t.min.toLocaleString('ru-RU')}–${t.max.toLocaleString('ru-RU')} ₽`}
                    </p>
                  </div>
                  {isActive && <span className="ml-auto text-xs text-primary font-medium">Текущий</span>}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </main>
  );
}
