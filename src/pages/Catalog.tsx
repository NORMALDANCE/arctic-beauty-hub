import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, typeLabels, categoryLabels } from '@/data/products';
import { useApp } from '@/context/AppContext';
import ProductImage from '@/components/ProductImage';

const categories = [
  { key: 'all', label: 'Все' },
  { key: 'creams', label: 'Кремы' },
  { key: 'cleansing', label: 'Очищение' },
  { key: 'serums', label: 'Сыворотки' },
  { key: 'body', label: 'Для тела' },
  { key: 'eyes', label: 'Для глаз' },
  { key: 'toners', label: 'Тоники' },
] as const;

const allTypes = Object.entries(typeLabels);

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart, cart } = useApp();
  const [showFilters, setShowFilters] = useState(false);

  const activeCategory = searchParams.get('cat') || 'all';
  const activeTypes = searchParams.getAll('type');

  const setCategory = (cat: string) => {
    const p = new URLSearchParams(searchParams);
    if (cat === 'all') p.delete('cat'); else p.set('cat', cat);
    p.delete('type');
    setSearchParams(p);
  };

  const toggleType = (type: string) => {
    const p = new URLSearchParams(searchParams);
    const types = p.getAll('type');
    if (types.includes(type)) {
      p.delete('type');
      types.filter(t => t !== type).forEach(t => p.append('type', t));
    } else {
      p.append('type', type);
    }
    setSearchParams(p);
  };

  const clearFilters = () => {
    setSearchParams({});
  };

  const filtered = useMemo(() => {
    let result = products;
    if (activeCategory !== 'all') result = result.filter(p => p.category === activeCategory);
    if (activeTypes.length > 0) result = result.filter(p => activeTypes.includes(p.type));
    return result;
  }, [activeCategory, activeTypes]);

  const getCartQty = (id: string) => cart.find(i => i.product.id === id)?.quantity || 0;

  const availableTypes = useMemo(() => {
    const cats = activeCategory === 'all' ? products : products.filter(p => p.category === activeCategory);
    const typesInCat = new Set(cats.map(p => p.type));
    return allTypes.filter(([key]) => typesInCat.has(key));
  }, [activeCategory]);

  return (
    <main className="pt-20 pb-16 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <motion.h1
          className="font-display font-extralight text-4xl md:text-5xl mb-8 tracking-tight"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        >
          Каталог
        </motion.h1>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map(c => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === c.key
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {c.label}
            </button>
          ))}
          <Button variant="glass" size="sm" onClick={() => setShowFilters(!showFilters)} className="ml-auto">
            <SlidersHorizontal className="h-4 w-4" />
            Фильтры
          </Button>
        </div>

        {/* Active Filters Chips */}
        {activeTypes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {activeTypes.map(t => (
              <button
                key={t}
                onClick={() => toggleType(t)}
                className="flex items-center gap-1 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium"
              >
                {typeLabels[t]} <X className="h-3 w-3" />
              </button>
            ))}
            <button onClick={clearFilters} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Сбросить все
            </button>
          </div>
        )}

        {/* Filter Panel */}
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="glass rounded-2xl p-6 mb-6 border border-border/50"
          >
            <h3 className="text-sm font-semibold mb-3 text-muted-foreground uppercase tracking-wider">Тип продукта</h3>
            <div className="flex flex-wrap gap-2">
              {availableTypes.map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => toggleType(key)}
                  className={`px-3 py-1.5 rounded-xl text-sm transition-all ${
                    activeTypes.includes(key)
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-muted text-muted-foreground hover:bg-muted/80'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </motion.div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {filtered.map((product, i) => {
            const qty = getCartQty(product.id);
            return (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05, duration: 0.4 }}
                className="group"
              >
                <Link to={`/product/${product.id}`}>
                  <ProductImage
                    gradientClass={product.gradientClass}
                    icon={product.icon}
                    name={product.name}
                    className="aspect-square mb-3 group-hover:scale-[1.02] transition-transform duration-300"
                  />
                </Link>
                <Link to={`/product/${product.id}`}>
                  <h3 className="font-display text-sm font-semibold leading-snug mb-1 group-hover:text-primary transition-colors line-clamp-2">
                    {product.name}
                  </h3>
                </Link>
                {product.volume && (
                  <p className="text-xs text-muted-foreground mb-1">{product.volume}</p>
                )}
                <p className="text-xs text-muted-foreground mb-2 line-clamp-2">{product.description}</p>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display font-bold text-base">{product.price.toLocaleString('ru-RU')} ₽</span>
                  {qty > 0 ? (
                    <div className="flex items-center gap-1">
                      <span className="text-xs text-primary font-medium">В корзине: {qty}</span>
                      <Button size="sm" variant="secondary" onClick={(e) => { e.preventDefault(); addToCart(product); }}>+</Button>
                    </div>
                  ) : (
                    <Button size="sm" onClick={(e) => { e.preventDefault(); addToCart(product); }}>
                      Купить
                    </Button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground text-lg">Товары не найдены</p>
            <Button variant="ghost" onClick={clearFilters} className="mt-4">Сбросить фильтры</Button>
          </div>
        )}
      </div>
    </main>
  );
}
