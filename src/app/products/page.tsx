import { Suspense } from 'react';
import { getAllProducts, getCategories } from '@/lib/api';
import ProductGrid from '@/components/product/ProductGrid';
import { ProductGridSkeleton } from '@/components/ui/Skeleton';

export const revalidate = 60;

export const metadata = {
   title: 'All Products — ELSU',
};

async function Products() {
   const [{ products }, categories] = await Promise.all([
      getAllProducts(),
      getCategories(),
   ]);

   const uniqueCategories = categories.map((c) =>
      typeof c === 'string' ? c : c.slug
   );

   return (
      <ProductGrid products={products} categories={uniqueCategories} />
   );
}

export default function ProductsPage() {
   return (
      <main className="max-w-7xl mx-auto px-6 py-12">
         <div className="mb-12 fade-up">
            <p className="text-xs font-syne font-bold uppercase tracking-[0.25em] text-[#2563eb] mb-3">
               New Arrivals
            </p>
            <h1 className="font-syne font-black text-4xl sm:text-5xl lg:text-6xl leading-none text-[#1a1a1a]">
               All Products
            </h1>
            <p className="text-stone-400 mt-4 text-sm max-w-xl">
               Curated selection across every category. Filter by type, sort by price.
            </p>
         </div>

         <Suspense fallback={<ProductGridSkeleton />}>
            <Products />
         </Suspense>
      </main>
   );
}
