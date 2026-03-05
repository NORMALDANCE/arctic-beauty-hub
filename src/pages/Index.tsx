import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useState, useEffect } from 'react';
import { products } from '@/data/products';
import ProductImage from '@/components/ProductImage';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.7, ease: [0.25, 0.1, 0, 1] as [number, number, number, number] } }),
};

const ingredients = [
  { name: 'Арктические ягоды', desc: 'Клюква, брусника и морошка — природные антиоксиданты с повышенной концентрацией витамина C', icon: '🫐' },
  { name: 'Северные водоросли', desc: 'Ламинария и фукус — источники 60+ микроэлементов для минерализации кожи', icon: '🌿' },
  { name: 'Исландский мох', desc: 'Мощный природный иммуномодулятор, укрепляющий защитный барьер кожи', icon: '🌱' },
  { name: 'Постбиотики', desc: 'Ферментированные метаболиты Bifida и Lactobacillus для здорового микробиома', icon: '🧬' },
];

const testimonials = [
  { text: 'Кожа преобразилась за 2 недели. Чувствую себя защищённой даже в −30°', author: 'Мария К.', location: 'Мурманск' },
  { text: 'Наконец-то нашла натуральную косметику, которая реально работает', author: 'Анна Л.', location: 'Санкт-Петербург' },
  { text: 'Сыворотка с витамином C — мой абсолютный фаворит. Тон кожи выровнялся за месяц', author: 'Екатерина В.', location: 'Москва' },
  { text: 'Покупаю и помогаю природе — это именно тот бренд, которого мне не хватало', author: 'Ольга С.', location: 'Новосибирск' },
];

const highlights = products.slice(0, 4);

export default function HomePage() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % testimonials.length), 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="min-h-[100svh] flex items-center justify-center px-4">
        <div className="max-w-3xl mx-auto text-center pt-20">
          <motion.p
            className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6"
            variants={fadeUp} initial="hidden" animate="visible" custom={0}
          >
            FormulaSK — Adaptive Cosmeceutics
          </motion.p>
          <motion.h1
            className="font-display font-extralight text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.05] tracking-tight mb-8"
            variants={fadeUp} initial="hidden" animate="visible" custom={1}
          >
            Адаптивная
            <br />
            дермакосметика
            <br />
            <span className="text-muted-foreground">из Арктики</span>
          </motion.h1>
          <motion.p
            className="text-lg md:text-xl text-muted-foreground max-w-lg mx-auto mb-10 leading-relaxed"
            variants={fadeUp} initial="hidden" animate="visible" custom={2}
          >
            Арктические адаптогены и биоферментация для кожи, которая сияет в любых условиях
          </motion.p>
          <motion.div
            className="flex flex-wrap justify-center gap-4"
            variants={fadeUp} initial="hidden" animate="visible" custom={3}
          >
            <Link to="/catalog">
              <Button size="xl" className="rounded-full px-10">
                Каталог <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
            <Link to="/about">
              <Button variant="outline" size="xl" className="rounded-full px-10">
                О бренде
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 md:py-32 border-t border-border">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="max-w-2xl"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Философия</p>
            <h2 className="font-display font-extralight text-3xl md:text-5xl leading-tight tracking-tight mb-6">
              Scientific Clean Beauty
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Мы создаём косметику на стыке науки и природы. Каждая формула — результат исследований арктической флоры 
              и запатентованной технологии биоферментации, которая усиливает активные компоненты в 5–10 раз.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Key Ingredients */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Ключевые ингредиенты</p>
            <h2 className="font-display font-extralight text-3xl md:text-5xl tracking-tight mb-16">
              Сила арктической природы
            </h2>
          </motion.div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {ingredients.map((ing, i) => (
              <motion.div
                key={ing.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <span className="text-4xl mb-4 block">{ing.icon}</span>
                <h3 className="font-display font-medium text-lg mb-2">{ing.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{ing.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Product Highlights */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Бестселлеры</p>
              <h2 className="font-display font-extralight text-3xl md:text-5xl tracking-tight">
                Избранное
              </h2>
            </div>
            <Link to="/catalog" className="text-sm text-muted-foreground hover:text-foreground transition-colors hidden md:flex items-center gap-1">
              Все продукты <ArrowRight className="h-3 w-3" />
            </Link>
          </div>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
            {highlights.map((p, i) => (
              <motion.div
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <Link to={`/product/${p.id}`} className="group block">
                  <ProductImage
                    gradientClass={p.gradientClass}
                    icon={p.icon}
                    name={p.name}
                    className="aspect-[3/4] mb-4 group-hover:opacity-90 transition-opacity duration-300"
                  />
                  <h3 className="font-display text-sm font-medium leading-snug mb-1 line-clamp-2">{p.name}</h3>
                  {p.volume && <p className="text-xs text-muted-foreground mb-1">{p.volume}</p>}
                  <p className="text-sm font-medium">{p.price.toLocaleString('ru-RU')} ₽</p>
                </Link>
              </motion.div>
            ))}
          </div>
          <Link to="/catalog" className="md:hidden flex items-center justify-center gap-1 text-sm text-muted-foreground mt-8">
            Все продукты <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
      </section>

      {/* Science */}
      <section className="py-24 md:py-32 bg-foreground text-background">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase opacity-50 mb-4">Технология</p>
            <h2 className="font-display font-extralight text-3xl md:text-5xl tracking-tight mb-6">
              Биоферментация
            </h2>
            <p className="text-4xl md:text-6xl font-display font-extralight mb-6 opacity-60">
              5–10×
            </p>
            <p className="text-lg leading-relaxed opacity-60 max-w-xl mx-auto mb-10">
              Мы подвергаем арктические экстракты биоферментации — процессу, при котором полезные молекулы становятся мельче 
              и проникают в кожу в 5–10 раз эффективнее, чем классические экстракты.
            </p>
            <Link to="/science">
              <Button variant="outline" className="rounded-full border-background/30 text-background hover:bg-background/10">
                Узнать больше <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="max-w-2xl mx-auto text-center"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-12">Отзывы</p>
            <div className="relative min-h-[180px] flex items-center justify-center">
              <motion.div
                key={current}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="absolute"
              >
                <p className="font-display text-xl md:text-2xl font-extralight leading-relaxed mb-6">
                  «{testimonials[current].text}»
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[current].author} — {testimonials[current].location}
                </p>
              </motion.div>
            </div>
            <div className="flex items-center justify-center gap-4 mt-8">
              <button onClick={() => setCurrent((current - 1 + testimonials.length) % testimonials.length)} className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                <ChevronLeft className="h-5 w-5" />
              </button>
              <div className="flex gap-2">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrent(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all duration-300 ${i === current ? 'bg-foreground w-6' : 'bg-border'}`}
                  />
                ))}
              </div>
              <button onClick={() => setCurrent((current + 1) % testimonials.length)} className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="max-w-md mx-auto text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display font-extralight text-3xl md:text-4xl tracking-tight mb-4">
              Будьте в курсе
            </h2>
            <p className="text-muted-foreground mb-8">
              Подпишитесь на рассылку — получайте научные бьюти-инсайты и эксклюзивные предложения
            </p>
            <form onSubmit={e => e.preventDefault()} className="flex gap-2">
              <input
                type="email"
                placeholder="Ваш email"
                className="flex-1 h-12 px-4 rounded-full border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
              <Button className="rounded-full h-12 px-6">Подписаться</Button>
            </form>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
