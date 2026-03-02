import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Phone, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useApp } from '@/context/AppContext';

type Step = 'phone' | 'code' | 'done';

export default function AuthPage() {
  const { login, isAuthenticated } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  if (isAuthenticated) {
    navigate('/account');
    return null;
  }

  const handleSendCode = () => {
    if (phone.length < 10) { setError('Введите корректный номер'); return; }
    setLoading(true);
    setError('');
    setTimeout(() => {
      setLoading(false);
      setStep('code');
    }, 1200);
  };

  const handleVerify = () => {
    setError('');
    if (code !== '0000' && code.length !== 4) { setError('Введите 4 цифры'); return; }
    setLoading(true);
    setTimeout(() => {
      if (code === '0000' || code.length === 4) {
        login(phone);
        setStep('done');
        setTimeout(() => navigate('/account'), 800);
      } else {
        setError('Неверный код');
      }
      setLoading(false);
    }, 1000);
  };

  return (
    <main className="pt-24 pb-16 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-sm px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass rounded-3xl p-8 border border-border/50"
        >
          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Phone className="h-6 w-6 text-primary" />
            </div>
            <h1 className="font-display font-light text-2xl mb-1">Вход</h1>
            <p className="text-sm text-muted-foreground">Passwordless по телефону</p>
          </div>

          {step === 'phone' && (
            <div className="space-y-4">
              <input
                type="tel"
                placeholder="+7 900 123-45-67"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                className="w-full h-12 px-4 rounded-2xl border border-input bg-background text-sm text-center font-mono focus:outline-none focus:ring-2 focus:ring-ring"
                autoFocus
              />
              {error && <p className="text-xs text-destructive text-center">{error}</p>}
              <Button variant="hero" size="lg" className="w-full" onClick={handleSendCode} disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Получить звонок'}
              </Button>
              <p className="text-[11px] text-muted-foreground text-center">В демо — введите любой номер, код 0000</p>
            </div>
          )}

          {step === 'code' && (
            <div className="space-y-4">
              <div className="text-center mb-2">
                <p className="text-sm text-muted-foreground mb-1">Входящий звонок на</p>
                <p className="font-mono font-medium">{phone}</p>
              </div>
              <div className="glass-dark rounded-2xl p-4 text-center mb-2">
                <p className="text-xs text-accent mb-1">📞 Входящий звонок</p>
                <p className="text-xs opacity-60">+7 (XXX) XXX-XX-XX</p>
                <p className="text-[11px] opacity-40 mt-1">Введите последние 4 цифры номера</p>
              </div>
              <input
                type="text"
                maxLength={4}
                placeholder="0000"
                value={code}
                onChange={e => setCode(e.target.value.replace(/\D/g, ''))}
                className="w-full h-14 px-4 rounded-2xl border border-input bg-background text-2xl text-center font-mono tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-ring"
                autoFocus
              />
              {error && <p className="text-xs text-destructive text-center">{error}</p>}
              <Button variant="hero" size="lg" className="w-full" onClick={handleVerify} disabled={loading || code.length < 4}>
                {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : 'Подтвердить'}
              </Button>
            </div>
          )}

          {step === 'done' && (
            <div className="text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} className="text-4xl mb-3">✓</motion.div>
              <p className="text-sm text-muted-foreground">Добро пожаловать!</p>
            </div>
          )}
        </motion.div>
      </div>
    </main>
  );
}
