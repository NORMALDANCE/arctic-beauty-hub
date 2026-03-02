import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 md:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="font-display font-bold text-lg mb-3">Формула Северной Красоты</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Адаптивная дермакосметика с арктическими компонентами. Биоферментация. Наука. Экология.
            </p>
          </div>
          <div>
            <h4 className="font-display font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Навигация</h4>
            <div className="flex flex-col gap-2">
              <Link to="/catalog" className="text-sm text-foreground hover:text-primary transition-colors">Каталог</Link>
              <Link to="/account" className="text-sm text-foreground hover:text-primary transition-colors">Личный кабинет</Link>
            </div>
          </div>
          <div>
            <h4 className="font-display font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Контакты</h4>
            <p className="text-sm text-muted-foreground">info@formula-sk.ru</p>
            <p className="text-sm text-muted-foreground">+7 (800) 555-00-00</p>
          </div>
        </div>
        <div className="border-t border-border pt-6 text-center">
          <p className="text-xs text-muted-foreground">© 2026 Формула Северной Красоты. Все права защищены.</p>
        </div>
      </div>
    </footer>
  );
}
