import React, { useState } from 'react';
import { useAppContext } from '../context/AppContext';
import { formatNGN, formatETH } from '../lib/formatters';
import { Button } from '../components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardFooter, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Separator } from '../components/ui/separator';
import { ShoppingCart, Truck, CreditCard, CheckCircle2, ArrowRight, ArrowLeft, Loader2, Printer } from 'lucide-react';
import { usePaymentListener } from '../hooks/usePaymentListener';
import { cn } from '../lib/utils';
import { Receipt } from '../components/Receipt';

export const Checkout: React.FC = () => {
  const { cart, exchangeRate, completeOrder } = useAppContext();
  const { lastPayment, showReceipt, setShowReceipt } = usePaymentListener();
  
  const [step, setStep] = useState(1);
  const [isProcessing, setIsProcessing] = useState(false);
  
  const [customerInfo, setCustomerInfo] = useState({
    name: '',
    email: '',
    address: '',
    city: ''
  });

  const totalNGN = cart.reduce((acc, item) => acc + (item.priceNGN * item.quantity), 0);
  const totalETH = exchangeRate ? totalNGN / exchangeRate : null;

  const handleNext = () => setStep(prev => prev + 1);
  const handleBack = () => setStep(prev => prev - 1);

  const handleSubmitOrder = () => {
    setIsProcessing(true);
    completeOrder({
      items: cart,
      totalNGN,
      customerInfo: {
        name: customerInfo.name,
        email: customerInfo.email,
        address: `${customerInfo.address}, ${customerInfo.city}`
      }
    });
    // The hook usePaymentListener will catch the event and set showReceipt to true
  };

  const handlePrint = () => {
    window.print();
  };

  if (cart.length === 0 && !showReceipt) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <ShoppingCart className="w-16 h-16 text-muted-foreground opacity-20" />
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <p className="text-muted-foreground">Go back to the shop to find something you love.</p>
        <Button asChild>
          <a href="/customer">Browse Products</a>
        </Button>
      </div>
    );
  }

  if (showReceipt && lastPayment) {
    return (
      <div className="max-w-2xl mx-auto space-y-8 animate-in fade-in zoom-in duration-500">
        <div className="text-center space-y-2 mb-8 no-print">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-100 text-green-600 mb-4">
            <CheckCircle2 className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold">Payment Successful!</h1>
          <p className="text-muted-foreground">Thank you for your purchase. Your order is being processed.</p>
        </div>

        {/* Receipt Component (Printable) */}
        <Receipt order={lastPayment} exchangeRate={exchangeRate} />

        <div className="flex gap-4 no-print">
          <Button variant="outline" className="flex-1 gap-2" onClick={handlePrint}>
            <Printer className="w-4 h-4" /> Print Receipt
          </Button>
          <Button className="flex-1" onClick={() => { setShowReceipt(false); window.location.href = '/customer'; }}>
            Continue Shopping
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold tracking-tight">Checkout</h1>
        <div className="flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div 
              key={s} 
              className={cn(
                "h-2 w-8 rounded-full transition-colors",
                s === step ? "bg-primary" : s < step ? "bg-primary/40" : "bg-muted"
              )} 
            />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          {step === 1 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5" /> Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input 
                    id="name" 
                    placeholder="Enter your full name" 
                    value={customerInfo.name}
                    onChange={(e) => setCustomerInfo({...customerInfo, name: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input 
                    id="email" 
                    type="email" 
                    placeholder="john@example.com" 
                    value={customerInfo.email}
                    onChange={(e) => setCustomerInfo({...customerInfo, email: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="address">Delivery Address</Label>
                  <Input 
                    id="address" 
                    placeholder="Street address" 
                    value={customerInfo.address}
                    onChange={(e) => setCustomerInfo({...customerInfo, address: e.target.value})}
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="city">City / State</Label>
                  <Input 
                    id="city" 
                    placeholder="Lagos, Nigeria" 
                    value={customerInfo.city}
                    onChange={(e) => setCustomerInfo({...customerInfo, city: e.target.value})}
                  />
                </div>
              </CardContent>
              <CardFooter>
                <Button 
                  className="w-full" 
                  onClick={handleNext}
                  disabled={!customerInfo.name || !customerInfo.email || !customerInfo.address}
                >
                  Continue to Summary <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 2 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <ShoppingCart className="w-5 h-5" /> Order Summary
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {cart.map((item) => (
                  <div key={item.id} className="flex gap-4">
                    <img src={item.image} alt={item.name} className="w-16 h-16 rounded-lg object-cover" />
                    <div className="flex-1">
                      <div className="font-medium">{item.name}</div>
                      <div className="text-sm text-muted-foreground">Qty: {item.quantity} × {formatNGN(item.priceNGN)}</div>
                    </div>
                    <div className="font-bold">{formatNGN(item.priceNGN * item.quantity)}</div>
                  </div>
                ))}
                
                <Separator />
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Subtotal</span>
                    <span>{formatNGN(totalNGN)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-muted-foreground">Shipping</span>
                    <span className="text-green-600 font-medium">Free</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>{formatNGN(totalNGN)}</span>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex gap-4">
                <Button variant="outline" className="flex-1" onClick={handleBack}>
                  <ArrowLeft className="mr-2 w-4 h-4" /> Back
                </Button>
                <Button className="flex-1" onClick={handleNext}>
                  Select Payment <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </CardFooter>
            </Card>
          )}

          {step === 3 && (
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" /> Payment Method
                </CardTitle>
                <CardDescription>Select your preferred payment method.</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4">
                  <div className="flex items-center space-x-4 border rounded-lg p-4 cursor-pointer hover:bg-muted/50 transition-colors border-primary bg-primary/5">
                    <div className="w-5 h-5 rounded-full border-4 border-primary" />
                    <div className="flex-1">
                      <div className="font-bold">Local Bank Transfer</div>
                      <div className="text-xs text-muted-foreground">Standard NGN transfer with instant confirmation.</div>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4 border rounded-lg p-4 cursor-not-allowed opacity-50 grayscale">
                    <div className="w-5 h-5 rounded-full border" />
                    <div className="flex-1">
                      <div className="font-bold">Crypto Payment (ETH)</div>
                      <div className="text-xs text-muted-foreground">Coming soon! Pay directly from your wallet.</div>
                    </div>
                  </div>
                </div>

                <div className="bg-muted/50 p-4 rounded-lg space-y-2">
                  <div className="text-sm font-semibold">Payment Details</div>
                  <div className="text-sm flex justify-between">
                    <span className="text-muted-foreground">Amount Due (NGN)</span>
                    <span className="font-bold">{formatNGN(totalNGN)}</span>
                  </div>
                  {totalETH && (
                    <div className="text-sm flex justify-between">
                      <span className="text-muted-foreground">Equivalent (ETH)</span>
                      <span className="font-mono text-xs">{formatETH(totalETH)}</span>
                    </div>
                  )}
                </div>
              </CardContent>
              <CardFooter className="flex gap-4 flex-col">
                <div className="flex w-full gap-4">
                  <Button variant="outline" className="flex-1" onClick={handleBack} disabled={isProcessing}>
                    <ArrowLeft className="mr-2 w-4 h-4" /> Back
                  </Button>
                  <Button 
                    className="flex-1" 
                    onClick={handleSubmitOrder} 
                    disabled={isProcessing}
                  >
                    {isProcessing ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing...
                      </>
                    ) : (
                      <>Complete Payment <CheckCircle2 className="ml-2 w-4 h-4" /></>
                    )}
                  </Button>
                </div>
                <p className="text-[10px] text-center text-muted-foreground">
                  By clicking complete, you agree to our terms of service. 
                  Payment simulation will trigger a mock WebSocket event.
                </p>
              </CardFooter>
            </Card>
          )}
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>In Your Cart</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span>{item.name} x{item.quantity}</span>
                  <span className="font-medium">{formatNGN(item.priceNGN * item.quantity)}</span>
                </div>
              ))}
              <Separator />
              <div className="flex justify-between font-bold">
                <span>Total</span>
                <span className="text-primary">{formatNGN(totalNGN)}</span>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-primary/5 border-primary/20">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="p-2 rounded-full bg-primary/10 text-primary">
                <Truck className="w-5 h-5" />
              </div>
              <div className="text-xs">
                <p className="font-bold">Fast Delivery</p>
                <p className="text-muted-foreground">Estimated delivery: 2-3 business days across Nigeria.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
