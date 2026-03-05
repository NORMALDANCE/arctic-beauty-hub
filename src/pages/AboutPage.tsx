import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const values = [
  { title: 'Наука', desc: 'Каждая формула — результат дерматологических исследований и клинических тестов. Мы не используем маркетинговые пустышки.' },
  { title: 'Арктика', desc: 'Растения, выжившие в экстремальных условиях Севера, содержат уникальные защитные молекулы. Мы переносим эту силу в косметику.' },
  { title: 'Чистота', desc: 'Без парабенов, силиконов, микропластика и искусственных отдушек. Только то, что работает и не вредит.' },
  { title: 'Ответственность', desc: '1% выручки — в фонд сохранения арктических экосистем. Упаковка из переработанных материалов.' },
];

export default function AboutPage() {
  return (
    <main className="pt-24 pb-20 min-h-screen">
      {/* Hero */}
      <section className="container mx-auto px-4 md:px-8 py-16 md:py-24">
        <motion.div
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">О бренде</p>
          <h1 className="font-display font-extralight text-4xl md:text-6xl tracking-tight leading-tight mb-8">
            FormulaSK —<br />
            Formula of<br />
            Northern Beauty
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
            Мы создали бренд на стыке дерматологической науки и силы арктической природы. 
            Наши формулы помогают коже адаптироваться к любым условиям — от сурового мороза до сухого воздуха мегаполиса.
          </p>
        </motion.div>
      </section>

      {/* Story */}
      <section className="bg-card py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <h2 className="font-display font-extralight text-3xl md:text-4xl tracking-tight mb-6">
                Рождённые на Севере
              </h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Идея FormulaSK родилась в научной экспедиции по Кольскому полуострову, 
                где исследователи обнаружили, что арктические ягоды содержат в 2–3 раза больше 
                антиоксидантов, чем их южные собратья.
              </p>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Мы разработали запатентованную технологию биоферментации, которая позволяет 
                раскрыть потенциал этих ингредиентов и усилить их биодоступность в 5–10 раз.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Сегодня FormulaSK — это линейка адаптивной дермакосметики, которая помогает коже 
                оставаться здоровой и сияющей в любых условиях.
              </p>
            </motion.div>
            <motion.div
              className="bg-secondary rounded-lg aspect-[4/3] flex items-center justify-center"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <span className="text-6xl">🏔️</span>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.p
            className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            Наши ценности
          </motion.p>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10 mt-12">
            {values.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <h3 className="font-display font-medium text-lg mb-3">{v.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="bg-foreground text-background py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-10 text-center">
            {[
              { num: '19', label: 'Продуктов' },
              { num: '0%', label: 'Микропластика' },
              { num: '100%', label: 'Перерабатываемая упаковка' },
              { num: '1%', label: 'Выручки в эко-фонд' },
            ].map((s, i) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
              >
                <p className="font-display text-4xl md:text-5xl font-extralight mb-2">{s.num}</p>
                <p className="text-xs opacity-50">{s.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 text-center">
        <div className="container mx-auto px-4 md:px-8">
          <h2 className="font-display font-extralight text-3xl md:text-4xl tracking-tight mb-6">
            Откройте силу Севера
          </h2>
          <Link to="/catalog">
            <Button size="lg" className="rounded-full">
              Перейти в каталог <ArrowRight className="h-4 w-4 ml-1" />
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}
