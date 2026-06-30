import React from 'react';
import { NavLink, Outlet, Link } from 'react-router-dom';
import { ShoppingCart, Store, User } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

export const CustomerLayout: React.FC = () => {
  const { cart } = useAppContext();
  const cartItemCount = cart.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <header className="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4 md:px-8">
          <Link to="/customer" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">C</div>
            <span className="font-bold text-xl tracking-tight">MarketFlow</span>
          </Link>

          <nav className="flex items-center gap-4 md:gap-6">
            <Link to="/merchant" className="hidden md:flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
              <Store className="w-4 h-4" />
              Merchant Portal
            </Link>
            
            <Link to="/customer/checkout" className="relative">
              <Button variant="ghost" size="icon" className="relative">
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 flex items-center justify-center p-0 text-[10px]" variant="destructive">
                    {cartItemCount}
                  </Badge>
                )}
              </Button>
            </Link>

            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </nav>
        </div>
      </header>

      <main className="flex-1 container mx-auto px-4 md:px-8 py-8">
        <Outlet />
      </main>

      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-4 md:px-8 py-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-bold text-lg mb-4">MarketFlow</h3>
              <p className="text-sm text-muted-foreground">The premier destination for high-quality electronics and luxury goods in Nigeria.</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Links</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="/customer" className="hover:text-primary">Shop All</Link></li>
                <li><Link to="/merchant" className="hover:text-primary">Become a Merchant</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link to="#" className="hover:text-primary">Shipping Policy</Link></li>
                <li><Link to="#" className="hover:text-primary">Returns & Exchanges</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t text-center text-xs text-muted-foreground">
            © {new Date().getFullYear()} MarketFlow Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};
