import Link from 'next/link';
import Image from 'next/image';
import { Product } from '@/types/product';
import { formatPrice } from '@/lib/api';

interface ProductCardProps {
  product: Product;
  index: number;
}

export default function ProductCard({ product, index }: ProductCardProps) {
  const delay = (index % 8) * 0.05;

  return (
    <Link href={`/products/${product.id}`} className="group block">
      <article
        className="card-hover bg-white border border-black/5 rounded-2xl overflow-hidden shadow-sm"
        style={{ animationDelay: `${delay}s` }}
      >
        {/* Image */}
        <div className="relative aspect-square bg-[#e8e8e6] overflow-hidden">
          <Image
            src={product.thumbnail}
            alt={product.title}
            fill
            sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            loading={index < 8 ? 'eager' : 'lazy'}
            priority={index < 4}
          />
          {/* Category chip */}
          <span className="absolute top-3 left-3 text-[10px] font-syne font-bold uppercase tracking-widest bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full text-stone-600 border border-black/10">
            {product.category}
          </span>
        </div>

        {/* Info */}
        <div className="p-4">
          <h3 className="font-syne font-bold text-sm leading-tight line-clamp-2 mb-1 text-[#1a1a1a] group-hover:text-[#2563eb] transition-colors">
            {product.title}
          </h3>
          <p className="text-xs text-stone-400 line-clamp-2 mb-3 leading-relaxed">
            {product.description}
          </p>
          <div className="flex items-center justify-between">
            <span className="font-syne font-black text-[#2563eb] text-lg">
              {formatPrice(product.price)}
            </span>
            {product.discountPercentage > 5 && (
              <span className="text-[10px] bg-blue-50 text-[#2563eb] border border-blue-200 px-2 py-0.5 rounded-full font-bold">
                -{Math.round(product.discountPercentage)}%
              </span>
            )}
          </div>
        </div>
      </article>
    </Link>
  );
}
