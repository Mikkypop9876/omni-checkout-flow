import { useEffect, useState } from 'react';
import { Order } from '../context/AppContext';
import * as Sonner from 'sonner';

export const usePaymentListener = () => {
  const [lastPayment, setLastPayment] = useState<Order | null>(null);
  const [showReceipt, setShowReceipt] = useState(false);

  useEffect(() => {
    const handlePaymentSuccess = (event: Event) => {
      const customEvent = event as CustomEvent<Order>;
      const order = customEvent.detail;
      
      setLastPayment(order);
      setShowReceipt(true);
      Sonner.toast.success(`Payment confirmed for Order ${order.id}`);
    };

    window.addEventListener('payment_success', handlePaymentSuccess);
    return () => window.removeEventListener('payment_success', handlePaymentSuccess);
  }, []);

  return { lastPayment, showReceipt, setShowReceipt };
};
