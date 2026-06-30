import React from 'react';
import { NavLink, Outlet } from 'react-router-dom';
import { LayoutDashboard, Store, LogOut, TrendingUp, Menu, X } from 'lucide-react';
import { useAppContext } from '../../context/AppContext';
import { formatNGN } from '../../lib/formatters';
import { Button } from '../ui/button';
import { cn } from '../../lib/utils';

export const MerchantLayout: React.FC = () => {
  const { exchangeRate, rateLoading } = useAppContext();
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(false);

  const navItems = [
    { to: '/merchant', icon: LayoutDashboard, label: 'Dashboard' },
    { to: '/merchant/branches', icon: Store, label: 'Branches' },
  ];

  return (
    <div className="flex min-h-screen bg-muted/30">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-40 bg-black/50 lg:hidden" 
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={cn(
        "fixed inset-y-0 left-0 z-50 w-64 bg-card border-r transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
        isSidebarOpen ? "translate-x-0" : "-translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="p-6 border-b flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">M</div>
            <span className="font-bold text-xl tracking-tight">MerchantHub</span>
          </div>

          <nav className="flex-1 p-4 space-y-2">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end
                className={({ isActive }) => cn(
                  "flex items-center gap-3 px-3 py-2 rounded-md transition-colors",
                  isActive ? "bg-primary text-primary-foreground shadow-sm" : "hover:bg-muted"
                )}
                onClick={() => setIsSidebarOpen(false)}
              >
                <item.icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            ))}
          </nav>

          <div className="p-4 border-t space-y-4">
            <div className="bg-muted/50 rounded-lg p-3">
              <div className="flex items-center gap-2 mb-1 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
                <TrendingUp className="w-3 h-3" />
                Live Rate (ETH/NGN)
              </div>
              <div className="text-lg font-mono font-bold">
                {rateLoading ? (
                  <div className="h-6 w-32 animate-pulse bg-muted rounded" />
                ) : (
                  exchangeRate ? formatNGN(exchangeRate) : '---'
                )}
              </div>
            </div>

            <NavLink to="/customer">
              <Button variant="outline" className="w-full justify-start gap-3">
                <LogOut className="w-5 h-5 rotate-180" />
                Switch to Customer
              </Button>
            </NavLink>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 border-b bg-card flex items-center justify-between px-4 lg:px-8">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setIsSidebarOpen(true)}>
            <Menu className="w-6 h-6" />
          </Button>
          
          <div className="flex items-center gap-4 ml-auto">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-medium leading-none">John Doe</p>
              <p className="text-xs text-muted-foreground">Premium Merchant</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-muted border" />
          </div>
        </header>

        <main className="flex-1 overflow-y-auto p-4 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};
