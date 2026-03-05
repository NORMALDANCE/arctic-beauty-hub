import { Link } from 'react-router-dom';

const footerLinks = {
  'Магазин': [
    { to: '/catalog', label: 'Каталог' },
    { to: '/catalog?cat=serums', label: 'Сыворотки' },
    { to: '/catalog?cat=creams', label: 'Кремы' },
    { to: '/catalog?cat=cleansing', label: 'Очищение' },
  ],
  'Компания': [
    { to: '/about', label: 'О бренде' },
    { to: '/science', label: 'Наука' },
    { to: '/faq', label: 'FAQ' },
    { to: '/contact', label: 'Контакты' },
  ],
};

export default function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="container mx-auto px-4 md:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          <div className="md:col-span-2">
            <h3 className="font-display font-semibold text-base mb-3">FormulaSK</h3>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-sm">
              Адаптивная дермакосметика с арктическими адаптогенами. 
              Scientific clean beauty из самого сердца Севера.
            </p>
          </div>
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-xs tracking-[0.2em] uppercase text-muted-foreground mb-4">{title}</h4>
              <div className="flex flex-col gap-2.5">
                {links.map(l => (
                  <Link key={l.to} to={l.to} className="text-sm text-foreground hover:text-muted-foreground transition-colors">
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="border-t border-border pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted-foreground">© 2026 FormulaSK. Все права защищены.</p>
          <div className="flex gap-6">
            <a href="mailto:info@formula-sk.ru" className="text-xs text-muted-foreground hover:text-foreground transition-colors">info@formula-sk.ru</a>
            <a href="https://t.me/formulask" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Telegram</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
