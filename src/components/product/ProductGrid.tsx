'use client';

import { useState, useMemo, useTransition } from 'react';
import { Product, SortOrder } from '@/types/product';
import ProductCard from './ProductCard';

interface ProductGridProps {
  products: Product[];
  categories: string[];
}

export default function ProductGrid({ products, categories }: ProductGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [sortOrder, setSortOrder] = useState<SortOrder>('default');
  const [, startTransition] = useTransition();

  const filtered = useMemo(() => {
    let result = selectedCategory === 'all'
      ? products
      : products.filter((p) => p.category === selectedCategory);

    if (sortOrder === 'asc') result = [...result].sort((a, b) => a.price - b.price);
    else if (sortOrder === 'desc') result = [...result].sort((a, b) => b.price - a.price);

    return result;
  }, [products, selectedCategory, sortOrder]);

  const handleCategory = (cat: string) => {
    startTransition(() => setSelectedCategory(cat));
  };

  return (
    <div>
      {/* Controls */}
      <div className="flex flex-col sm:flex-row gap-4 mb-8 items-start sm:items-center justify-between">
        {/* Category filter */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => handleCategory('all')}
            className={`px-4 py-1.5 rounded-full text-xs font-syne font-bold uppercase tracking-wider border transition-all ${
              selectedCategory === 'all'
                ? 'bg-[#2563eb] text-white border-[#2563eb]'
                : 'border-black/15 text-stone-500 hover:border-black/30 bg-white'
            }`}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={`px-4 py-1.5 rounded-full text-xs font-syne font-bold uppercase tracking-wider border transition-all ${
                selectedCategory === cat
                  ? 'bg-[#2563eb] text-white border-[#2563eb]'
                  : 'border-black/15 text-stone-500 hover:border-black/30 bg-white'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Sort */}
        <div className="flex items-center gap-2 shrink-0">
          <span className="text-xs text-zinc-500 font-syne uppercase tracking-wider">Sort:</span>
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value as SortOrder)}
            className="bg-white border border-black/15 rounded-lg px-3 py-1.5 text-xs text-stone-600 focus:outline-none focus:border-[#2563eb] cursor-pointer"
          >
            <option value="default">Default</option>
            <option value="asc">Price: Low → High</option>
            <option value="desc">Price: High → Low</option>
          </select>
        </div>
      </div>

      {/* Count */}
      <p className="text-xs text-stone-400 mb-6">
        Showing <span className="text-stone-600">{filtered.length}</span> products
      </p>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 lg:gap-5">
        {filtered.map((product, i) => (
          <ProductCard key={product.id} product={product} index={i} />
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-24 text-stone-400">
          <p className="font-syne text-2xl font-bold mb-2">No products found</p>
          <p className="text-sm">Try a different category</p>
        </div>
      )}
    </div>
  );
}
