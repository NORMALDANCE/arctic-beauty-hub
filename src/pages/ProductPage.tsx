import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Check, ChevronDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products } from '@/data/products';
import { useApp } from '@/context/AppContext';
import ProductImage from '@/components/ProductImage';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from '@/components/ui/accordion';

export default function ProductPage() {
  const { id } = useParams<{ id: string }>();
  const { addToCart, cart } = useApp();
  const product = products.find(p => p.id === id);

  if (!product) {
    return (
      <main className="pt-24 pb-16 min-h-screen container mx-auto px-4 text-center">
        <p className="text-muted-foreground">Товар не найден</p>
        <Link to="/catalog" className="text-sm text-muted-foreground hover:text-foreground mt-4 inline-block">← Каталог</Link>
      </main>
    );
  }

  const inCart = cart.find(i => i.product.id === product.id)?.quantity || 0;
  const related = products.filter(p => product.relatedIds.includes(p.id));

  return (
    <main className="pt-20 pb-20 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <Link to="/catalog" className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
          <ArrowLeft className="h-4 w-4" /> Каталог
        </Link>

        <div className="grid md:grid-cols-2 gap-8 md:gap-16 mb-20">
          {/* Image */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
            <ProductImage
              gradientClass={product.gradientClass}
              icon={product.icon}
              name={product.name}
              className="aspect-square w-full rounded-lg"
            />
          </motion.div>

          {/* Info */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.1 }}>
            <h1 className="font-display font-extralight text-3xl md:text-4xl mb-2 tracking-tight leading-tight">{product.name}</h1>
            {product.volume && <p className="text-sm text-muted-foreground mb-6">{product.volume}</p>}
            
            <p className="text-muted-foreground mb-8 leading-relaxed">{product.fullDescription}</p>
            
            <p className="text-2xl font-medium mb-8">{product.price.toLocaleString('ru-RU')} ₽</p>

            {inCart > 0 ? (
              <div className="flex items-center gap-3 mb-10">
                <Button variant="secondary" size="lg" className="rounded-full" disabled>
                  <Check className="h-4 w-4 mr-1" /> В корзине ({inCart})
                </Button>
                <Button size="lg" className="rounded-full" onClick={() => addToCart(product)}>Ещё +1</Button>
              </div>
            ) : (
              <Button size="xl" className="rounded-full w-full md:w-auto mb-10" onClick={() => addToCart(product)}>
                Добавить в корзину
              </Button>
            )}

            {/* Accordion Details */}
            <Accordion type="multiple" className="border-t border-border">
              <AccordionItem value="ingredients">
                <AccordionTrigger className="text-sm font-medium">Ключевые активы</AccordionTrigger>
                <AccordionContent>
                  <div className="flex flex-wrap gap-2">
                    {product.activeIngredients.map(ing => (
                      <span key={ing} className="px-3 py-1 rounded-full bg-secondary text-xs">{ing}</span>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="howto">
                <AccordionTrigger className="text-sm font-medium">Как применять</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.howToUse}</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="science">
                <AccordionTrigger className="text-sm font-medium">Наука</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.scienceNote}</p>
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="eco">
                <AccordionTrigger className="text-sm font-medium">Безопасность и экология</AccordionTrigger>
                <AccordionContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">{product.ecoImpact}</p>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <h2 className="font-display font-extralight text-2xl md:text-3xl mb-8 tracking-tight">Вам также понравится</h2>
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
              {related.map(p => (
                <Link key={p.id} to={`/product/${p.id}`} className="group">
                  <ProductImage
                    gradientClass={p.gradientClass}
                    icon={p.icon}
                    name={p.name}
                    className="aspect-[3/4] mb-3 group-hover:opacity-90 transition-opacity duration-300"
                  />
                  <h3 className="text-sm font-medium line-clamp-2 mb-1">{p.name}</h3>
                  <p className="text-sm">{p.price.toLocaleString('ru-RU')} ₽</p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
