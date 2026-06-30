import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { MerchantLayout } from './components/merchant/MerchantLayout';
import { CustomerLayout } from './components/customer/CustomerLayout';
import { MerchantDashboard } from './pages/MerchantDashboard';
import { BranchManagement } from './pages/BranchManagement';
import { Storefront } from './pages/Storefront';
import { Checkout } from './pages/Checkout';

function App() {
  return (
    <Router>
      <Routes>
        {/* Merchant Routes */}
        <Route path="/merchant" element={<MerchantLayout />}>
          <Route index element={<MerchantDashboard />} />
          <Route path="branches" element={<BranchManagement />} />
        </Route>

        {/* Customer Routes */}
        <Route path="/customer" element={<CustomerLayout />}>
          <Route index element={<Storefront />} />
          <Route path="checkout" element={<Checkout />} />
        </Route>

        {/* Redirects */}
        <Route path="/" element={<Navigate to="/customer" replace />} />
        <Route path="*" element={<Navigate to="/customer" replace />} />
      </Routes>
    </Router>
  );
}

export default App;
