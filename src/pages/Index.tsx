import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, FlaskConical, Leaf, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import heroBg from '@/assets/hero-bg.jpg';
import { useState, useEffect } from 'react';

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.15, duration: 0.6, ease: [0, 0, 0.2, 1] as const } }),
};

const testimonials = [
  { text: '«Кожа преобразилась за 2 недели. Чувствую себя защищённой даже в −30°»', author: 'Мария К., Мурманск' },
  { text: '«Наконец-то нашла натуральную косметику, которая реально работает. Сыворотка — мой фаворит»', author: 'Анна Л., Санкт-Петербург' },
  { text: '«Набор "Полярный Ритуал" — идеальный подарок. Упаковка потрясающая»', author: 'Екатерина В., Москва' },
  { text: '«Мне нравится, что бренд заботится об Арктике. Покупаю и помогаю природе»', author: 'Ольга С., Новосибирск' },
];

export default function HomePage() {
  const [currentTestimonial, setCurrentTestimonial] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTestimonial(prev => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <main>
      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        <div className="absolute inset-0">
          <img src={heroBg} alt="Арктический пейзаж" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-transparent" />
        </div>
        <div className="container mx-auto px-4 md:px-8 relative z-10 pt-20">
          <div className="max-w-2xl">
            <motion.h1
              className="font-display font-extralight text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight mb-6"
              variants={fadeUp} initial="hidden" animate="visible" custom={0}
            >
              Адаптивная
              <br />
              дермакосметика
            </motion.h1>
            <motion.p
              className="text-lg md:text-xl text-muted-foreground mb-10 max-w-lg leading-relaxed"
              variants={fadeUp} initial="hidden" animate="visible" custom={1}
            >
              Арктические адаптогены и биоферментация для кожи, которая сияет в любых условиях
            </motion.p>
            <motion.div
              className="flex flex-wrap gap-4"
              variants={fadeUp} initial="hidden" animate="visible" custom={2}
            >
              <Link to="/catalog">
                <Button variant="hero" size="xl">
                  Купить <ArrowRight className="h-5 w-5 ml-1" />
                </Button>
              </Link>
              <a href="#technology">
                <Button variant="glass" size="xl">
                  О бренде
                </Button>
              </a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Technology */}
      <section id="technology" className="dark-section py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <FlaskConical className="h-10 w-10 mx-auto mb-6 text-accent" />
            <h2 className="font-display font-light text-4xl md:text-5xl mb-6 tracking-tight">
              Биоферментация
            </h2>
            <p className="text-2xl md:text-3xl font-display font-light mb-4 text-accent">
              Усиление 5–10×
            </p>
            <p className="text-lg leading-relaxed opacity-70 max-w-xl mx-auto">
              Мы подвергаем арктические экстракты биоферментации — процессу, при котором полезные молекулы становятся мельче и проникают в кожу в 5–10 раз эффективнее, чем классические экстракты.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Eco Mission */}
      <section className="py-24 md:py-32 bg-card">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            className="max-w-3xl mx-auto text-center"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <Leaf className="h-10 w-10 mx-auto mb-6 text-primary" />
            <h2 className="font-display font-light text-4xl md:text-5xl mb-6 tracking-tight">
              Сохранить то, что даёт нам силу
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto mb-8">
              Каждая покупка — вклад в сохранение арктических экосистем. 1% от выручки направляется в фонд защиты тундры. Упаковка из переработанных материалов, формулы без микропластика.
            </p>
            <div className="grid grid-cols-3 gap-6 max-w-md mx-auto">
              <div>
                <p className="font-display text-3xl font-bold text-primary">0%</p>
                <p className="text-xs text-muted-foreground mt-1">Микропластика</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-primary">100%</p>
                <p className="text-xs text-muted-foreground mt-1">Переработка</p>
              </div>
              <div>
                <p className="font-display text-3xl font-bold text-primary">1%</p>
                <p className="text-xs text-muted-foreground mt-1">В эко-фонд</p>
              </div>
            </div>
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
            <Quote className="h-8 w-8 mx-auto mb-8 text-muted-foreground/30" />
            <div className="relative min-h-[160px] flex items-center justify-center">
              <motion.div
                key={currentTestimonial}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="absolute"
              >
                <p className="font-display text-xl md:text-2xl font-light leading-relaxed mb-4">
                  {testimonials[currentTestimonial].text}
                </p>
                <p className="text-sm text-muted-foreground">
                  {testimonials[currentTestimonial].author}
                </p>
              </motion.div>
            </div>
            <div className="flex items-center justify-center gap-3 mt-8">
              <Button
                variant="ghost" size="icon"
                onClick={() => setCurrentTestimonial((currentTestimonial - 1 + testimonials.length) % testimonials.length)}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <div className="flex gap-1.5">
                {testimonials.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setCurrentTestimonial(i)}
                    className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentTestimonial ? 'bg-primary w-4' : 'bg-muted-foreground/20'}`}
                  />
                ))}
              </div>
              <Button
                variant="ghost" size="icon"
                onClick={() => setCurrentTestimonial((currentTestimonial + 1) % testimonials.length)}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4 md:px-8 text-center">
          <h2 className="font-display font-light text-3xl md:text-4xl mb-4 tracking-tight">
            Начните свой арктический ритуал
          </h2>
          <p className="text-muted-foreground mb-8">Откройте силу Севера для вашей кожи</p>
          <Link to="/catalog">
            <Button variant="hero" size="lg">
              Перейти в каталог <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
