import { motion } from 'framer-motion';
import { Mail, Phone, MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  return (
    <main className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <motion.div
          className="max-w-2xl mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs tracking-[0.3em] uppercase text-muted-foreground mb-4">Контакты</p>
          <h1 className="font-display font-extralight text-4xl md:text-5xl tracking-tight mb-4">
            Свяжитесь с нами
          </h1>
          <p className="text-muted-foreground">
            Мы всегда рады ответить на ваши вопросы о продукции и уходе за кожей.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-16 max-w-4xl">
          {/* Contact Info */}
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
          >
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Mail className="h-4 w-4 text-muted-foreground" />
                <h3 className="font-medium text-sm">Email</h3>
              </div>
              <a href="mailto:info@formula-sk.ru" className="text-muted-foreground hover:text-foreground transition-colors">
                info@formula-sk.ru
              </a>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <Phone className="h-4 w-4 text-muted-foreground" />
                <h3 className="font-medium text-sm">Телефон</h3>
              </div>
              <a href="tel:+78005550000" className="text-muted-foreground hover:text-foreground transition-colors">
                +7 (800) 555-00-00
              </a>
              <p className="text-xs text-muted-foreground mt-1">Бесплатно по России, пн–пт 10:00–19:00</p>
            </div>
            <div>
              <div className="flex items-center gap-3 mb-2">
                <MapPin className="h-4 w-4 text-muted-foreground" />
                <h3 className="font-medium text-sm">Адрес</h3>
              </div>
              <p className="text-muted-foreground">Мурманск, ул. Научная, 12</p>
            </div>

            <div className="pt-4">
              <h3 className="font-medium text-sm mb-3">Мы в соцсетях</h3>
              <div className="flex gap-4">
                <a href="https://t.me/formulask" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Telegram</a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">VK</a>
                <a href="#" className="text-sm text-muted-foreground hover:text-foreground transition-colors">Instagram</a>
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.form
            onSubmit={e => e.preventDefault()}
            className="space-y-4"
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Имя</label>
              <input
                type="text"
                className="w-full h-12 px-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Email</label>
              <input
                type="email"
                className="w-full h-12 px-4 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground mb-1.5 block">Сообщение</label>
              <textarea
                rows={5}
                className="w-full px-4 py-3 rounded-lg border border-input bg-background text-sm focus:outline-none focus:ring-1 focus:ring-ring resize-none"
              />
            </div>
            <Button className="rounded-full w-full h-12">Отправить</Button>
          </motion.form>
        </div>
      </div>
    </main>
  );
}
