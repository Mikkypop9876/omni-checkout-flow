import React from 'react';
import { useAppContext } from '../context/AppContext';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '../components/ui/card';
import { Store, ShoppingBag, TrendingUp, Users } from 'lucide-react';
import { formatNGN } from '../lib/formatters';

export const MerchantDashboard: React.FC = () => {
  const { branches, orders, exchangeRate } = useAppContext();

  const totalRevenue = orders.filter(o => o.status === 'completed').reduce((acc, o) => acc + o.totalNGN, 0);
  const recentOrders = orders.slice(0, 5);

  const stats = [
    { title: 'Total Branches', value: branches.length, icon: Store, color: 'text-blue-600', bg: 'bg-blue-100' },
    { title: 'Total Orders', value: orders.length, icon: ShoppingBag, color: 'text-green-600', bg: 'bg-green-100' },
    { title: 'Revenue', value: formatNGN(totalRevenue), icon: TrendingUp, color: 'text-purple-600', bg: 'bg-purple-100' },
    { title: 'Avg. Order', value: formatNGN(orders.length ? totalRevenue / orders.length : 0), icon: Users, color: 'text-orange-600', bg: 'bg-orange-100' },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Merchant Overview</h1>
        <p className="text-muted-foreground">Welcome back! Here's how your business is performing today.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bg}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Recent Orders</CardTitle>
            <CardDescription>A list of the latest transactions across all your branches.</CardDescription>
          </CardHeader>
          <CardContent>
            {recentOrders.length > 0 ? (
              <div className="space-y-4">
                {recentOrders.map((order) => (
                  <div key={order.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-muted flex items-center justify-center font-bold text-sm">
                        {order.customerInfo.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-medium">{order.customerInfo.name}</div>
                        <div className="text-xs text-muted-foreground">{order.id} • {new Date(order.createdAt).toLocaleDateString()}</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="font-bold">{formatNGN(order.totalNGN)}</div>
                      <div className={`text-xs px-2 py-0.5 rounded-full inline-block ${
                        order.status === 'completed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                      }`}>
                        {order.status}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">No orders yet.</div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Market Insights</CardTitle>
            <CardDescription>ETH/NGN Performance</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center p-6 bg-muted/50 rounded-xl border border-dashed">
              <div className="text-sm text-muted-foreground mb-1 font-medium">Current Exchange Rate</div>
              <div className="text-3xl font-mono font-bold text-primary">
                {exchangeRate ? formatNGN(exchangeRate) : '---'}
              </div>
              <div className="text-xs text-muted-foreground mt-2">Source: CryptoCompare Real-time API</div>
            </div>
            
            <div className="space-y-3">
              <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground">Quick Tips</h4>
              <ul className="text-sm space-y-2">
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span>Branch expansion in Lagos showed 20% growth last quarter.</span>
                </li>
                <li className="flex gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  <span>ETH volatility is currently high. Consider daily settlements.</span>
                </li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
