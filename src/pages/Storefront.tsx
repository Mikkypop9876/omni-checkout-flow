import React from 'react';
import { useAppContext, Product } from '../context/AppContext';
import { ShoppingCart, Star, Heart } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '../components/ui/card';
import { formatNGN } from '../lib/formatters';

const FEATURED_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Zenith Studio Pro Headphones',
    priceNGN: 185000,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    description: 'Professional grade studio headphones with active noise cancellation and 40-hour battery life.'
  },
  {
    id: 'p2',
    name: 'Vantage Chrono Leather Watch',
    priceNGN: 68000,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    description: 'Elegant timepiece featuring Japanese quartz movement and premium Italian leather strap.'
  },
  {
    id: 'p3',
    name: 'Aura Home Smart Hub',
    priceNGN: 112000,
    image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800&q=80',
    description: 'The center of your smart home. Controls lights, music, and security with high-fidelity audio.'
  },
  {
    id: 'p4',
    name: 'Apex Mechanical Keyboard',
    priceNGN: 45000,
    image: 'https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?w=800&q=80',
    description: 'RGB mechanical keyboard with red switches and ultra-fast response time.'
  },
  {
    id: 'p5',
    name: 'Lumina Portable SSD 2TB',
    priceNGN: 95000,
    image: 'https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?w=800&q=80',
    description: 'Blazing fast storage for creators. Shock resistant and compact enough for any pocket.'
  },
  {
    id: 'p6',
    name: 'Orbit Wireless Mouse',
    priceNGN: 22000,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800&q=80',
    description: 'Ergonomic wireless mouse with multi-device pairing and infinite scroll wheel.'
  }
];

export const Storefront: React.FC = () => {
  const { addToCart } = useAppContext();

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative rounded-3xl overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://storage.googleapis.com/dala-prod-public-storage/generated-images/abcc80cc-94f5-477d-8d5d-baf5306593a8/electronics-store-9d8eb033-1782839101288.webp" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10 p-8 md:p-16 lg:p-24 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">Elevate Your Tech Lifestyle</h1>
          <p className="text-lg md:text-xl opacity-90 mb-8 leading-relaxed">
            Discover the finest selection of premium electronics and luxury accessories. 
            Curated for those who demand excellence in every detail.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button size="lg" variant="secondary" className="font-bold">Shop Collection</Button>
            <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white/10">Learn More</Button>
          </div>
        </div>
      </section>

      {/* Categories / Filters Placeholder */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold tracking-tight">New Arrivals</h2>
        <div className="flex gap-2">
          {['All', 'Audio', 'Watches', 'Computing'].map(cat => (
            <Button key={cat} variant="ghost" size="sm" className="rounded-full">{cat}</Button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {FEATURED_PRODUCTS.map((product) => (
          <Card key={product.id} className="group overflow-hidden border-none shadow-none hover:shadow-xl transition-all duration-300">
            <div className="relative aspect-square overflow-hidden rounded-2xl bg-muted">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute top-4 right-4 flex flex-col gap-2">
                <Button size="icon" variant="secondary" className="rounded-full shadow-md opacity-0 group-hover:opacity-100 transition-opacity">
                  <Heart className="w-4 h-4" />
                </Button>
              </div>
            </div>
            <CardHeader className="px-0 pt-6">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs font-semibold uppercase tracking-widest text-muted-foreground">Premium Collection</span>
                <div className="flex items-center gap-1">
                  <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  <span className="text-xs font-medium">4.9</span>
                </div>
              </div>
              <CardTitle className="text-lg group-hover:text-primary transition-colors">{product.name}</CardTitle>
              <p className="text-sm text-muted-foreground line-clamp-2 mt-2">{product.description}</p>
            </CardHeader>
            <CardContent className="px-0 pt-0 pb-4">
              <div className="text-xl font-bold text-foreground">{formatNGN(product.priceNGN)}</div>
            </CardContent>
            <CardFooter className="px-0 pb-0">
              <Button onClick={() => addToCart(product)} className="w-full gap-2 py-6 text-base font-bold rounded-xl shadow-lg shadow-primary/20">
                <ShoppingCart className="w-5 h-5" /> Add to Cart
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>

      {/* Newsletter / Promo */}
      <section className="bg-muted rounded-3xl p-8 md:p-16 text-center">
        <h2 className="text-3xl font-bold mb-4">Stay in the Loop</h2>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Join our newsletter to get exclusive access to new drops and flash sales.
        </p>
        <div className="flex max-w-md mx-auto gap-2">
          <input 
            type="email" 
            placeholder="your@email.com" 
            className="flex-1 rounded-xl border bg-background px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <Button className="rounded-xl font-bold px-8">Subscribe</Button>
        </div>
      </section>
    </div>
  );
};
