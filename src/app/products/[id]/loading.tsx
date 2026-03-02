export default function Loading() {
   return (
      <main className="max-w-7xl mx-auto px-6 py-12">
         <div className="skeleton h-4 w-48 rounded mb-10" />
         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="aspect-square skeleton rounded-2xl" />
            <div className="space-y-4">
               <div className="skeleton h-4 w-32 rounded" />
               <div className="skeleton h-10 w-3/4 rounded" />
               <div className="skeleton h-4 w-24 rounded" />
               <div className="skeleton h-24 w-full rounded" />
               <div className="skeleton h-12 w-48 rounded mt-6" />
               <div className="skeleton h-14 w-full rounded" />
            </div>
         </div>
      </main>
   );
}
