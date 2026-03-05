import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const adaptogens = [
  { name: 'Эдельвейс', desc: 'Мощный антиоксидант, защищающий клетки от УФ-повреждений и оксидативного стресса.' },
  { name: 'Критмум морской', desc: 'Стимулирует обновление клеток и повышает устойчивость кожи к агрессивным факторам среды.' },
  { name: 'Исландский мох', desc: 'Природный иммуномодулятор с противовоспалительным действием.' },
  { name: 'Родиола розовая', desc: 'Классический адаптоген, повышающий энергетический потенциал клеток кожи.' },
  { name: 'Ламинария', desc: 'Содержит 60+ микроэлементов, поддерживает минеральный баланс кожи.' },
  { name: 'Тремелла', desc: 'Притягивает и удерживает влагу в 5 раз эффективнее гиалуроновой кислоты.' },
];

export default function SciencePage() {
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
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Наука</p>
          <h1 className="font-display font-extralight text-4xl md:text-6xl tracking-tight leading-tight mb-8">
            Адаптивная<br />космецевтика
          </h1>
          <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
            Космецевтика — это категория средств на пересечении косметики и фармацевтики. 
            Наши формулы содержат активные ингредиенты в концентрациях, достаточных для 
            клинически значимого результата.
          </p>
        </motion.div>
      </section>

      {/* Biofermentation */}
      <section className="bg-foreground text-background py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >
              <p className="text-xs tracking-[0.3em] uppercase opacity-40 mb-4">Технология</p>
              <h2 className="font-display font-extralight text-3xl md:text-5xl tracking-tight mb-6">
                Биоферментация
              </h2>
              <p className="opacity-60 leading-relaxed mb-6">
                Биоферментация — это контролируемый процесс ферментации арктических экстрактов 
                с помощью специально подобранных штаммов микроорганизмов. В результате:
              </p>
              <ul className="space-y-3 opacity-60 text-sm">
                <li>• Молекулы активных веществ становятся мельче и проникают глубже</li>
                <li>• Биодоступность увеличивается в 5–10 раз</li>
                <li>• Появляются новые полезные метаболиты — постбиотики</li>
                <li>• Снижается аллергенный потенциал ингредиентов</li>
              </ul>
            </motion.div>
            <motion.div
              className="text-center"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <p className="font-display text-[8rem] md:text-[10rem] font-extralight leading-none opacity-20">5–10×</p>
              <p className="text-sm opacity-40 mt-4">Усиление биодоступности</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Adaptogens */}
      <section className="py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="mb-16"
          >
            <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Ингредиенты</p>
            <h2 className="font-display font-extralight text-3xl md:text-5xl tracking-tight mb-6">
              Арктические адаптогены
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl">
              Адаптогены — вещества, которые помогают организму адаптироваться к стрессовым условиям. 
              Арктические растения вырабатывают их в повышенных концентрациях, чтобы выжить в экстремальном климате.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {adaptogens.map((a, i) => (
              <motion.div
                key={a.name}
                className="border-t border-border pt-6"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
              >
                <h3 className="font-display font-medium text-lg mb-2">{a.name}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{a.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Approach */}
      <section className="bg-card py-24 md:py-32">
        <div className="container mx-auto px-4 md:px-8 max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-display font-extralight text-3xl md:text-4xl tracking-tight mb-6">
              Наш подход
            </h2>
            <div className="space-y-6 text-muted-foreground leading-relaxed text-left">
              <p>
                <strong className="text-foreground">Клиническая эффективность.</strong> Мы используем активные ингредиенты 
                в терапевтических концентрациях, подтверждённых исследованиями.
              </p>
              <p>
                <strong className="text-foreground">Адаптивные формулы.</strong> Наши средства «учитывают» состояние кожи 
                и внешние факторы, работая там, где это нужно больше всего.
              </p>
              <p>
                <strong className="text-foreground">Минимализм состава.</strong> Каждый компонент имеет обоснование. 
                Мы не добавляем ингредиенты ради длинного списка на этикетке.
              </p>
            </div>
            <Link to="/catalog" className="inline-block mt-10">
              <Button size="lg" className="rounded-full">
                Попробовать <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}
