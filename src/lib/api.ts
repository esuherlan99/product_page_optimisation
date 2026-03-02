import { Product, ProductsResponse, Category } from '@/types/product';

const BASE_URL = 'https://dummyjson.com';

const REVALIDATE = 60;

export async function getAllProducts(): Promise<ProductsResponse> {
   const res = await fetch(`${BASE_URL}/products?limit=100`, {
      next: { revalidate: REVALIDATE },
   });
   if (!res.ok) throw new Error('Failed to fetch products');
   return res.json();
}

export async function getProductById(id: string): Promise<Product> {
   const res = await fetch(`${BASE_URL}/products/${id}`, {
      next: { revalidate: REVALIDATE },
   });
   if (!res.ok) throw new Error('Failed to fetch product');
   return res.json();
}

export async function getCategories(): Promise<Category[]> {
   const res = await fetch(`${BASE_URL}/products/categories`, {
      next: { revalidate: 3600 },
   });
   if (!res.ok) throw new Error('Failed to fetch categories');
   return res.json();
}

export async function getAllProductIds(): Promise<string[]> {
   const data = await getAllProducts();
   return data.products.map((p) => String(p.id));
}

export function formatPrice(price: number): string {
   return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
   }).format(price);
}

export function getAvailabilityColor(status: string): string {
   const map: Record<string, string> = {
      'In Stock': 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
      'Low Stock': 'bg-amber-500/15 text-amber-400 border-amber-500/30',
      'Out of Stock': 'bg-red-500/15 text-red-400 border-red-500/30',
   };
   return map[status] ?? 'bg-zinc-500/15 text-zinc-400 border-zinc-500/30';
}
