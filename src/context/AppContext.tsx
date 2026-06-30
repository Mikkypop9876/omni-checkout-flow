import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import * as Sonner from 'sonner';

export interface Branch {
  id: string;
  name: string;
  location: string;
  contact: string;
}

export interface Product {
  id: string;
  name: string;
  priceNGN: number;
  image: string;
  description: string;
}

export interface CartItem extends Product {
  quantity: number;
}

export interface Order {
  id: string;
  items: CartItem[];
  totalNGN: number;
  customerInfo: {
    name: string;
    email: string;
    address: string;
  };
  status: 'pending' | 'completed';
  createdAt: string;
}

interface AppContextType {
  branches: Branch[];
  cart: CartItem[];
  exchangeRate: number | null;
  rateLoading: boolean;
  rateError: string | null;
  orders: Order[];
  addBranch: (branch: Omit<Branch, 'id'>) => void;
  updateBranch: (branch: Branch) => void;
  deleteBranch: (id: string) => void;
  addToCart: (product: Product) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  completeOrder: (order: Omit<Order, 'id' | 'status' | 'createdAt'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_BRANCHES: Branch[] = [
  { id: '1', name: 'Lagos Island Branch', location: '123 Marina St, Lagos', contact: '+234 801 234 5678' },
  { id: '2', name: 'Abuja Central', location: '45 Garki Mall, Abuja', contact: '+234 802 345 6789' },
];

const INITIAL_PRODUCTS: Product[] = [
  {
    id: 'p1',
    name: 'Premium Headphones',
    priceNGN: 125000,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=80',
    description: 'High-fidelity audio with noise cancellation.'
  },
  {
    id: 'p2',
    name: 'Leather Watch',
    priceNGN: 45000,
    image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&q=80',
    description: 'Classic analog watch with genuine leather strap.'
  },
  {
    id: 'p3',
    name: 'Smart Speaker',
    priceNGN: 85000,
    image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?w=800&q=80',
    description: 'Voice-controlled assistant for your modern home.'
  }
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [branches, setBranches] = useState<Branch[]>(() => {
    const saved = localStorage.getItem('merchant_branches');
    return saved ? JSON.parse(saved) : INITIAL_BRANCHES;
  });

  const [cart, setCart] = useState<CartItem[]>([]);
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [rateLoading, setRateLoading] = useState(true);
  const [rateError, setRateError] = useState<string | null>(null);
  const [orders, setOrders] = useState<Order[]>(() => {
    const saved = localStorage.getItem('merchant_orders');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('merchant_branches', JSON.stringify(branches));
  }, [branches]);

  useEffect(() => {
    localStorage.setItem('merchant_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    const fetchRate = async () => {
      try {
        setRateLoading(true);
        const response = await fetch('https://min-api.cryptocompare.com/data/price?fsym=ETH&tsyms=NGN');
        const data = await response.json();
        if (data.NGN) {
          setExchangeRate(data.NGN);
        } else {
          throw new Error('Could not fetch NGN rate');
        }
      } catch (err) {
        setRateError('Failed to load exchange rate');
        Sonner.toast.error('Could not fetch real-time exchange rates');
      } finally {
        setRateLoading(false);
      }
    };

    fetchRate();
    const interval = setInterval(fetchRate, 60000); // Update every minute
    return () => clearInterval(interval);
  }, []);

  const addBranch = (newBranch: Omit<Branch, 'id'>) => {
    const branch = { ...newBranch, id: Math.random().toString(36).substr(2, 9) };
    setBranches(prev => [...prev, branch]);
    Sonner.toast.success('Branch added successfully');
  };

  const updateBranch = (updatedBranch: Branch) => {
    setBranches(prev => prev.map(b => b.id === updatedBranch.id ? updatedBranch : b));
    Sonner.toast.success('Branch updated');
  };

  const deleteBranch = (id: string) => {
    setBranches(prev => prev.filter(b => b.id !== id));
    Sonner.toast.success('Branch removed');
  };

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    Sonner.toast.success(`${product.name} added to cart`);
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const clearCart = () => setCart([]);

  const completeOrder = (orderData: Omit<Order, 'id' | 'status' | 'createdAt'>) => {
    const newOrder: Order = {
      ...orderData,
      id: `ORD-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      status: 'pending',
      createdAt: new Date().toISOString()
    };
    
    setOrders(prev => [newOrder, ...prev]);
    
    // Simulate Payment Success via WebSocket event
    setTimeout(() => {
      const event = new CustomEvent('payment_success', { detail: newOrder });
      window.dispatchEvent(event);
      
      setOrders(prev => prev.map(o => o.id === newOrder.id ? { ...o, status: 'completed' } : o));
      clearCart();
    }, 2000);
  };

  return (
    <AppContext.Provider value={{
      branches, cart, exchangeRate, rateLoading, rateError, orders,
      addBranch, updateBranch, deleteBranch,
      addToCart, removeFromCart, clearCart, completeOrder
    }}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) throw new Error('useAppContext must be used within AppProvider');
  return context;
};
