import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getProductById, getAllProductIds, formatPrice, getAvailabilityColor } from '@/lib/api';
import Carousel from '@/components/product/Carousel';

export async function generateStaticParams() {
   const ids = await getAllProductIds();
   return ids.map((id) => ({ id }));
}

export const revalidate = 60;

interface Props {
   params: Promise<{ id: string }>;
}

export async function generateMetadata({ params }: Props) {
   const { id } = await params;
   const product = await getProductById(id).catch(() => null);
   if (!product) return { title: 'Product Not Found' };
   return {
      title: `${product.title} — ELSU`,
      description: product.description,
   };
}

export default async function ProductPage({ params }: Props) {
   const { id } = await params;
   const product = await getProductById(id).catch(() => null);

   if (!product) notFound();

   const badgeClass = getAvailabilityColor(product.availabilityStatus);
   const discountedPrice = product.price * (1 - product.discountPercentage / 100);

   return (
      <main className="max-w-7xl mx-auto px-6 py-12">
         {/* Breadcrumb */}
         <nav className="flex items-center gap-2 text-xs text-stone-400 mb-10 fade-up">
            <Link href="/products" className="hover:text-stone-600 transition-colors">Products</Link>
            <span>/</span>
            <span className="capitalize">{product.category}</span>
            <span>/</span>
            <span className="text-zinc-400 truncate max-w-[200px]">{product.title}</span>
         </nav>

         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Left: Carousel */}
            <div className="fade-up">
               <Carousel images={product.images} title={product.title} />
            </div>

            {/* Right: Info */}
            <div className="space-y-6">
               {/* Category + badge */}
               <div className="flex items-center gap-3 fade-up fade-up-delay-1">
                  <span className="text-xs font-syne font-bold uppercase tracking-widest text-stone-500 border border-black/10 px-3 py-1 rounded-full bg-white">
                     {product.category}
                  </span>
                  <span className={`text-xs font-bold px-3 py-1 rounded-full border ${badgeClass}`}>
                     {product.availabilityStatus}
                  </span>
               </div>

               {/* Title */}
               <h1 className="font-syne font-black text-3xl sm:text-4xl leading-tight fade-up fade-up-delay-1 text-[#1a1a1a]">
                  {product.title}
               </h1>

               {/* Rating */}
               <div className="flex items-center gap-2 fade-up fade-up-delay-2">
                  <div className="flex">
                     {Array.from({ length: 5 }).map((_, i) => (
                        <svg
                           key={i}
                           width="14"
                           height="14"
                           viewBox="0 0 14 14"
                           fill={i < Math.round(product.rating) ? '#2563eb' : '#d1d5db'}
                        >
                           <path d="M7 1l1.54 3.12L12 4.69l-2.5 2.44.59 3.44L7 8.77l-3.09 1.8.59-3.44L2 4.69l3.46-.57z" />
                        </svg>
                     ))}
                  </div>
                  <span className="text-xs text-stone-400">{product.rating.toFixed(1)} · {product.stock} in stock</span>
               </div>

               {/* Description */}
               <p className="text-stone-500 text-sm leading-relaxed fade-up fade-up-delay-2">
                  {product.description}
               </p>

               {/* Tags */}
               {product.tags?.length > 0 && (
                  <div className="flex flex-wrap gap-2 fade-up fade-up-delay-2">
                     {product.tags.map((tag) => (
                        <span key={tag} className="text-[10px] text-stone-400 border border-black/10 px-2 py-1 rounded bg-white">
                           #{tag}
                        </span>
                     ))}
                  </div>
               )}

               {/* Price */}
               <div className="border-t border-black/5 pt-6 fade-up fade-up-delay-3">
                  <div className="flex items-end gap-3 mb-6">
                     <span className="font-syne font-black text-4xl text-[#2563eb]">
                        {formatPrice(discountedPrice)}
                     </span>
                     {product.discountPercentage > 1 && (
                        <div className="flex flex-col pb-1">
                           <span className="text-sm text-stone-400 line-through">{formatPrice(product.price)}</span>
                           <span className="text-xs text-[#2563eb] font-bold">-{Math.round(product.discountPercentage)}% off</span>
                        </div>
                     )}
                  </div>

                  {/* CTA */}
                  <div className="flex gap-3">
                     <button className="flex-1 bg-[#2563eb] text-white font-syne font-black py-4 rounded-xl hover:bg-[#1d4ed8] transition-colors text-sm uppercase tracking-wider">
                        Add to Cart
                     </button>
                     <button className="w-14 border border-black/10 rounded-xl flex items-center justify-center hover:border-black/30 transition-colors bg-white">
                        <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                           <path d="M9 15.5S2 11 2 6.5a3.5 3.5 0 017 0 3.5 3.5 0 017 0C16 11 9 15.5 9 15.5z" stroke="#1a1a1a" strokeWidth="1.5" strokeLinejoin="round" />
                        </svg>
                     </button>
                  </div>
               </div>

               {/* Brand */}
               {product.brand && (
                  <p className="text-xs text-stone-400 fade-up fade-up-delay-3">
                     Brand: <span className="text-stone-600">{product.brand}</span>
                  </p>
               )}
            </div>
         </div>
      </main>
   );
}
