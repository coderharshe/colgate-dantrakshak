import type { Metadata } from 'next';
import './globals.css';
import { CartProvider } from '@/context/CartContext';
import { Navbar } from '@/components/ui/Navbar';
import { CartDrawer } from '@/components/ui/CartDrawer';
import { Footer } from '@/components/ui/Footer';

export const metadata: Metadata = {
  title: 'Colgate Super Rakshak Toothpowder | Traditional Strength. Everyday Confidence.',
  description:
    'An immersive, scroll-driven 3D journey through an Indian neighbourhood kirana shop to discover Colgate Super Rakshak Toothpowder.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col bg-white font-sans text-zinc-900 selection:bg-[#E11D2E] selection:text-white">
        <CartProvider>
          <Navbar />
          <CartDrawer />
          <main className="flex-1">{children}</main>
          <Footer />
        </CartProvider>
      </body>
    </html>
  );
}
