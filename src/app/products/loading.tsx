import { ProductGridSkeleton } from '@/components/ui/Skeleton';

export default function Loading() {
   return (
      <main className="max-w-7xl mx-auto px-6 py-12">
         <div className="mb-12">
            <div className="skeleton h-3 w-24 rounded mb-3" />
            <div className="skeleton h-12 w-64 rounded mb-4" />
            <div className="skeleton h-4 w-80 rounded" />
         </div>
         <ProductGridSkeleton />
      </main>
   );
}
