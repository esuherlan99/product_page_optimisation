import type { Metadata } from 'next';
import { Roboto } from 'next/font/google';
import './globals.css';

const roboto = Roboto({
   subsets: ['latin'],
   weight: ['400', '700', '900'],
   variable: '--font-roboto',
   display: 'swap',
});

export const metadata: Metadata = {
   title: 'ELSU — Product Store',
   description: 'Discover curated products across every category.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
   return (
      <html lang="en" className={`${roboto.variable}`}>
         <body className="bg-[#f0f0ef] text-[#1a1a1a] antialiased font-roboto min-h-screen">
            <header className="sticky top-0 z-50 border-b border-black/5 backdrop-blur-xl bg-[#f0f0ef]/80">
               <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                  <a href="/" className="font-roboto font-black text-xl tracking-tight text-[#1a1a1a]">
                     ELSU<span className="text-[#2563eb]">.</span>
                  </a>
                  <span className="text-xs text-stone-400 tracking-widest uppercase">Store</span>
               </div>
            </header>
            {children}
         </body>
      </html>
   );
}