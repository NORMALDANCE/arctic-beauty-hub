import { useState, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { products, typeLabels } from '@/data/products';
import { useApp } from '@/context/AppContext';
import ProductImage from '@/components/ProductImage';
import { Skeleton } from '@/components/ui/skeleton';
import { useEffect } from 'react';

const categories = [
  { key: 'all', label: 'Все' },
  { key: 'cleansing', label: 'Очищение' },
  { key: 'toners', label: 'Тоники' },
  { key: 'serums', label: 'Сыворотки' },
  { key: 'creams', label: 'Кремы' },
  { key: 'eyes', label: 'Для глаз' },
  { key: 'body', label: 'Для тела' },
] as const;

const allTypes = Object.entries(typeLabels);

function ProductSkeleton() {
  return (
    <div>
      <Skeleton className="aspect-[3/4] rounded-lg mb-3" />
      <Skeleton className="h-4 w-3/4 mb-2" />
      <Skeleton className="h-3 w-1/2 mb-2" />
      <Skeleton className="h-4 w-1/3" />
    </div>
  );
}

export default function CatalogPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const { addToCart, cart } = useApp();
  const [loading, setLoading] = useState(true);
  const [showTypes, setShowTypes] = useState(false);

  const activeCategory = searchParams.get('cat') || 'all';
  const activeTypes = searchParams.getAll('type');

  useEffect(() => {
    setLoading(true);
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, [activeCategory]);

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

  const clearFilters = () => setSearchParams({});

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
    <main className="pt-24 pb-20 min-h-screen">
      <div className="container mx-auto px-4 md:px-8">
        <motion.h1
          className="font-display font-extralight text-4xl md:text-5xl mb-2 tracking-tight"
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        >
          Каталог
        </motion.h1>
        <p className="text-muted-foreground mb-10">{products.length} продуктов</p>

        {/* Category Tabs */}
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2 -mx-4 px-4 md:mx-0 md:px-0">
          {categories.map(c => (
            <button
              key={c.key}
              onClick={() => setCategory(c.key)}
              className={`px-4 py-2 rounded-full text-sm whitespace-nowrap transition-all ${
                activeCategory === c.key
                  ? 'bg-foreground text-background'
                  : 'bg-secondary text-muted-foreground hover:text-foreground'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        {/* Type filter toggle */}
        {availableTypes.length > 1 && (
          <div className="mb-6">
            <button
              onClick={() => setShowTypes(!showTypes)}
              className="text-xs text-muted-foreground hover:text-foreground transition-colors"
            >
              {showTypes ? 'Скрыть фильтры' : 'Фильтр по типу'}
            </button>
            {showTypes && (
              <div className="flex flex-wrap gap-2 mt-3">
                {availableTypes.map(([key, label]) => (
                  <button
                    key={key}
                    onClick={() => toggleType(key)}
                    className={`px-3 py-1.5 rounded-full text-xs transition-all ${
                      activeTypes.includes(key)
                        ? 'bg-foreground text-background'
                        : 'bg-secondary text-muted-foreground hover:text-foreground'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Active filter chips */}
        {activeTypes.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-6">
            {activeTypes.map(t => (
              <button
                key={t}
                onClick={() => toggleType(t)}
                className="flex items-center gap-1 px-3 py-1 rounded-full bg-foreground/5 text-foreground text-xs"
              >
                {typeLabels[t]} <X className="h-3 w-3" />
              </button>
            ))}
            <button onClick={clearFilters} className="text-xs text-muted-foreground hover:text-foreground transition-colors">
              Сбросить
            </button>
          </div>
        )}

        {/* Product Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6 lg:gap-8">
          {loading
            ? Array.from({ length: 8 }).map((_, i) => <ProductSkeleton key={i} />)
            : filtered.map((product, i) => {
                const qty = getCartQty(product.id);
                return (
                  <motion.div
                    key={product.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.04, duration: 0.4 }}
                    className="group"
                  >
                    <Link to={`/product/${product.id}`}>
                      <ProductImage
                        gradientClass={product.gradientClass}
                        icon={product.icon}
                        name={product.name}
                        className="aspect-[3/4] mb-3 group-hover:opacity-90 transition-opacity duration-300"
                      />
                    </Link>
                    <Link to={`/product/${product.id}`}>
                      <h3 className="text-sm font-medium leading-snug mb-1 line-clamp-2">{product.name}</h3>
                    </Link>
                    {product.volume && <p className="text-xs text-muted-foreground mb-1">{product.volume}</p>}
                    <div className="flex items-center justify-between gap-2 mt-2">
                      <span className="text-sm font-medium">{product.price.toLocaleString('ru-RU')} ₽</span>
                      {qty > 0 ? (
                        <button
                          onClick={() => addToCart(product)}
                          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                          В корзине ({qty})
                        </button>
                      ) : (
                        <button
                          onClick={() => addToCart(product)}
                          className="text-xs text-muted-foreground hover:text-foreground transition-colors"
                        >
                          + В корзину
                        </button>
                      )}
                    </div>
                  </motion.div>
                );
              })}
        </div>

        {!loading && filtered.length === 0 && (
          <div className="text-center py-20">
            <p className="text-muted-foreground">Товары не найдены</p>
            <button onClick={clearFilters} className="text-sm text-muted-foreground hover:text-foreground mt-4">
              Сбросить фильтры
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
