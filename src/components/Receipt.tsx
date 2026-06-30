import React from 'react';
import { Order } from '../context/AppContext';
import { formatNGN, formatETH } from '../lib/formatters';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from './ui/card';
import { Separator } from './ui/separator';

interface ReceiptProps {
  order: Order;
  exchangeRate: number | null;
}

export const Receipt: React.FC<ReceiptProps> = ({ order, exchangeRate }) => {
  return (
    <Card className="shadow-xl border-t-8 border-t-primary overflow-hidden print:shadow-none print:border-none print:border-0 print:rounded-none">
      <CardHeader className="text-center pb-8 border-b">
        <div className="text-2xl font-black tracking-tighter mb-1">MARKETFLOW</div>
        <CardTitle className="text-xl">Transaction Receipt</CardTitle>
        <CardDescription>Order ID: {order.id}</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6 pt-8">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-muted-foreground block">Customer</span>
            <span className="font-bold">{order.customerInfo.name}</span>
          </div>
          <div className="text-right">
            <span className="text-muted-foreground block">Date</span>
            <span className="font-bold">{new Date(order.createdAt).toLocaleString()}</span>
          </div>
          <div className="col-span-2">
            <span className="text-muted-foreground block">Shipping Address</span>
            <span className="font-bold">{order.customerInfo.address}</span>
          </div>
        </div>

        <Separator className="print:border-border" />

        <div className="space-y-3">
          <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground">Order Items</span>
          {order.items.map((item) => (
            <div key={item.id} className="flex justify-between text-sm">
              <span>{item.name} x{item.quantity}</span>
              <span className="font-medium">{formatNGN(item.priceNGN * item.quantity)}</span>
            </div>
          ))}
        </div>

        <Separator className="print:border-border" />

        <div className="flex justify-between items-center py-2">
          <span className="text-lg font-bold">Total Amount</span>
          <div className="text-right">
            <div className="text-2xl font-black text-primary">{formatNGN(order.totalNGN)}</div>
            {exchangeRate && (
              <div className="text-xs text-muted-foreground">
                Approx: {formatETH(order.totalNGN / exchangeRate)}
              </div>
            )}
          </div>
        </div>

        <div className="bg-muted/50 p-4 rounded-lg text-center text-xs text-muted-foreground print:bg-gray-50 print:border print:border-gray-200">
          Payment confirmed via Local Transfer/Mock WebSocket.
          This is a digital receipt for your records.
        </div>

        <div className="text-center text-[10px] text-muted-foreground pt-4 border-t print:text-gray-500">
          Thank you for shopping with MarketFlow • {new Date().getFullYear()}
        </div>
      </CardContent>
    </Card>
  );
};
