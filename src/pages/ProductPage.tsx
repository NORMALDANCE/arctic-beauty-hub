import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, FlaskConical, Leaf, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { useApp } from '@/context/AppContext';
import ProductImage from '@/components/ProductImage';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart, cart } = useApp();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <main className="pt-24 pb-16 min-h-screen container mx-auto px-4 text-center">
        <p className="text-muted-foreground text-lg">Товар не найден</p>
        <Link to="/catalog"><Button variant="ghost" className="mt-4">← В каталог</Button></Link>
      </main>
    );
  }

  const inCart = cart.find(i => i.product.id === product.id)?.quantity || 0;
  const related = products.filter(p => product.relatedIds.includes(p.id));

  return (
    <main className="pt-20 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <Link to="/catalog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-6">
          <ArrowLeft className="h-4 w-4" /> Каталог
        </Link>

        <div className="grid md:grid-cols-2 gap-8 md:gap-12 mb-16">
          {/* Gallery */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}>
            <ProductImage
              gradientClass={product.gradientClass}
              icon={product.icon}
              name={product.name}
              className="aspect-square w-full"
            />
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h1 className="font-display font-light text-3xl md:text-4xl mb-2 tracking-tight">{product.name}</h1>
            {product.volume && <p className="text-sm text-muted-foreground mb-4">{product.volume}</p>}
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">{product.fullDescription}</p>
            <p className="font-display text-3xl font-bold mb-6">{product.price.toLocaleString('ru-RU')} ₽</p>

            {inCart > 0 ? (
              <div className="flex items-center gap-4 mb-8">
                <Button variant="secondary" size="lg" disabled>
                  <Check className="h-4 w-4 mr-1" /> В корзине ({inCart})
                </Button>
                <Button size="lg" onClick={() => addToCart(product)}>Ещё +1</Button>
              </div>
            ) : (
              <Button variant="hero" size="xl" onClick={() => addToCart(product)} className="mb-8">
                Добавить в корзину
              </Button>
            )}

            {/* Ingredients */}
            <div className="mb-6">
              <h3 className="font-display font-semibold text-sm mb-3 text-muted-foreground uppercase tracking-wider">Ключевые активы</h3>
              <div className="flex flex-wrap gap-2">
                {product.activeIngredients.map(ing => (
                  <span key={ing} className="px-3 py-1 rounded-full bg-icy-light text-xs font-medium text-foreground">
                    {ing}
                  </span>
                ))}
              </div>
            </div>

            {/* How to use */}
            <div className="glass rounded-2xl p-5 border border-border/50">
              <div className="flex items-center gap-2 mb-2">
                <BookOpen className="h-4 w-4 text-muted-foreground" />
                <h3 className="font-display font-semibold text-sm text-muted-foreground uppercase tracking-wider">Как применять</h3>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{product.howToUse}</p>
            </div>
          </motion.div>
        </div>

        {/* Science & Eco */}
        <div className="grid md:grid-cols-2 gap-6 mb-16">
          <div className="dark-section rounded-2xl p-8">
            <FlaskConical className="h-6 w-6 mb-3 text-accent" />
            <h3 className="font-display font-semibold text-lg mb-3">Наука</h3>
            <p className="text-sm leading-relaxed opacity-70">{product.scienceNote}</p>
          </div>
          <div className="bg-card rounded-2xl p-8 border border-border">
            <Leaf className="h-6 w-6 mb-3 text-primary" />
            <h3 className="font-display font-semibold text-lg mb-3">Эко-импакт</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">{product.ecoImpact}</p>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <h2 className="font-display font-light text-2xl mb-6">Вам также понравится</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-6">
              {related.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="group">
                  <ProductImage
                    gradientClass={p.gradientClass}
                    icon={p.icon}
                    name={p.name}
                    className="aspect-square mb-3 group-hover:scale-[1.02] transition-transform duration-300"
                  />
                  <h3 className="font-display text-sm font-semibold group-hover:text-primary transition-colors line-clamp-2">{p.name}</h3>
                  <p className="font-display font-bold text-sm mt-1">{p.price.toLocaleString('ru-RU')} ₽</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
