import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './hooks/useAuth';
import { ThemeProvider } from './hooks/useTheme';
import ProtectedRoute from './components/ProtectedRoute';
import MainLayout from './layouts/MainLayout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import CategoriesPage from './pages/CategoriesPage';
import ProductsPage from './pages/ProductsPage';
import InventoryPage from './pages/InventoryPage';
import SuppliersPage from './pages/SuppliersPage';
import PurchaseOrdersPage from './pages/PurchaseOrdersPage';
import SalesPage from './pages/SalesPage';
import ExpiryPage from './pages/ExpiryPage';
import PredictionPage from './pages/PredictionPage';
import UsersPage from './pages/UsersPage';
import ProfilePage from './pages/ProfilePage';
import ReportsPage from './pages/ReportsPage';
import ActivityPage from './pages/ActivityPage';

function RootRoute() {
    const { user, loading } = useAuth();
    if (loading)
        return <div className="flex h-screen items-center justify-center gradient-mesh text-slate-300">Loading...</div>;
    if (!user)
        return <LandingPage />;
    return <MainLayout />;
}

export default function App() {
    return (<ThemeProvider>
      <AuthProvider>
        <BrowserRouter>
          <Routes>
            <Route path="/login" element={<LoginPage />}/>
            <Route path="/register" element={<RegisterPage />}/>
            <Route path="/" element={<RootRoute />}>
              <Route index element={<DashboardPage />}/>
            </Route>
            <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
              <Route path="/inventory" element={<InventoryPage />}/>
              <Route path="/purchases" element={<PurchaseOrdersPage />}/>
              <Route path="/sales" element={<SalesPage />}/>
              <Route path="/expiry" element={<ExpiryPage />}/>
              <Route path="/prediction" element={<PredictionPage />}/>
              <Route path="/suppliers" element={<SuppliersPage />}/>
              <Route path="/categories" element={<CategoriesPage />}/>
              <Route path="/activity" element={<ActivityPage />}/>
              <Route path="/reports" element={<ReportsPage />}/>
              <Route path="/users" element={<UsersPage />}/>
              <Route path="/profile" element={<ProfilePage />}/>
              <Route path="/products" element={<ProductsPage />}/>
            </Route>
            <Route path="*" element={<Navigate to="/" replace/>}/>
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ThemeProvider>);
}
