import { useEffect } from "react";
import {
  BrowserRouter,
  HashRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { POSProvider } from "./contexts/POSContext";
import { ToastProvider } from "./components/ui/Toast";
import Layout from "./components/layout/Layout";
import { ThemeProvider } from "./contexts/ThemeContext";
import { LanguageProvider, useLanguage } from "./contexts/LanguageContext";
import { useToast } from "./components/ui/Toast";
import logo from "@/assets/favicon.ico";

// Auth Components & Route Guards
import {
  ProtectedMerchantRoute,
  ProtectedOutletRoute,
  ProtectedAdminRoute,
} from "./pages/auth/ProtectedRoute";
import MerchantLogin from "./pages/auth/MerchantLogin";
import MerchantRegister from "./pages/auth/MerchantRegister";
import OutletLogin from "./pages/auth/OutletLogin";
import AdminLogin from "./pages/auth/AdminLogin";
import MerchantManagement from "./pages/admin/MerchantManagement";
import BillingDashboard from "./pages/admin/BillingDashboard";

// Merchant Pages
import MerchantDashboard from "./pages/merchant/Dashboard";
import OutletsPage from "./pages/merchant/Outlets";
import MerchantStaff from "./pages/merchant/staffPage";
import BillingPage from "./pages/merchant/Billing";
import MerchantSettings from "./pages/merchant/Settings";
import MerchantReports from "./pages/merchant/Reports";
import MerchantActivityLog from "./pages/merchant/ActivityLog";

// Outlet / POS Pages
import OutletDashboard from "./pages/outlet/Dashboard";
import POSTerminal from "./pages/outlet/POSTerminal";
import InventoryPage from "./pages/outlet/Inventory";
import SalesHistory from "./pages/outlet/Sales";
import CustomersPage from "./pages/outlet/Customers";
import ExpensesPage from "./pages/outlet/Expenses";
import OutletReports from "./pages/outlet/Reports";
import OutletSettings from "./pages/outlet/OutletSettings";

function MerchantRoutes() {
  const {
    merchantSession,
    logoutMerchant,
    refreshMerchantSubscription,
  } = useAuth();
  const { error: showError } = useToast();
  const merchant = merchantSession?.merchant;

  useEffect(() => {
    if (!merchant) return;
    const expiresAt = new Date(merchant.subscriptionExpiry).getTime();
    if (
      !Number.isFinite(expiresAt) ||
      (merchant.subscriptionStatus === "expired" && expiresAt <= Date.now())
    ) {
      return;
    }

    const timeout = window.setTimeout(() => {
      void refreshMerchantSubscription().catch((error) => {
        console.error("Unable to refresh subscription at term boundary", error);
        showError("Unable to verify your renewed plan. Please refresh or contact support.");
      });
    }, Math.max(0, expiresAt - Date.now() + 500));

    return () => window.clearTimeout(timeout);
  }, [
    merchant?.id,
    merchant?.subscriptionExpiry,
    merchant?.subscriptionStatus,
    refreshMerchantSubscription,
    showError,
  ]);

  // Guarantees merchantSession exists before proceeding
  if (!merchantSession) {
    return <Navigate to="/login" replace />;
  }

  const tier = merchantSession.merchant.tier;
  const isSuspended = Boolean(merchantSession.merchant.suspendedAt);
  const isSubscriptionExpired =
    merchantSession.merchant.subscriptionStatus === "expired" ||
    new Date(merchantSession.merchant.subscriptionExpiry).getTime() <=
      Date.now();
  const billingOnly = isSuspended || isSubscriptionExpired;

  return (
    <Layout
      type="merchant"
      businessName={merchantSession.merchant.businessName}
      subtitle={`${tier.charAt(0).toUpperCase() + tier.slice(1)} Plan`}
      onLogout={logoutMerchant}
    >
      <Routes>
        <Route path="billing" element={<BillingPage />} />
        {billingOnly ? (
          <Route path="*" element={<Navigate to="billing" replace />} />
        ) : (
          <>
            <Route path="dashboard" element={<MerchantDashboard />} />
            <Route path="outlets" element={<OutletsPage />} />
            <Route path="staff" element={<MerchantStaff />} />
            <Route path="reports" element={<MerchantReports />} />
            <Route path="activity" element={<MerchantActivityLog />} />
            <Route path="settings" element={<MerchantSettings />} />
            <Route path="*" element={<Navigate to="dashboard" replace />} />
          </>
        )}
      </Routes>
    </Layout>
  );
}

function OutletRoutes() {
  const { outletSession, logoutOutlet } = useAuth();

  // Guarantees outletSession exists before proceeding
  if (!outletSession) {
    return <Navigate to="/outlet-login" replace />;
  }

  return (
    <POSProvider>
      <Layout
        type="outlet"
        businessName={outletSession.outlet.name}
        subtitle={
          outletSession.staff
            ? `${outletSession.staff.name} (${outletSession.staff.role})`
            : "Outlet Portal"
        }
        onLogout={logoutOutlet}
      >
        <Routes>
          <Route path="dashboard" element={<OutletDashboard />} />
          <Route path="pos" element={<POSTerminal />} />
          <Route path="inventory" element={<InventoryPage />} />
          <Route path="sales" element={<SalesHistory />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="expenses" element={<ExpensesPage />} />
          <Route path="reports" element={<OutletReports />} />
          <Route path="settings" element={<OutletSettings />} />
          <Route path="*" element={<Navigate to="dashboard" replace />} />
        </Routes>
      </Layout>
    </POSProvider>
  );
}

function RootRedirect() {
  const { merchantSession, outletSession, adminSession, isLoading } = useAuth();

  if (isLoading) return null;
  if (merchantSession) return <Navigate to="/merchant/dashboard" replace />;
  if (outletSession) return <Navigate to="/outlet/dashboard" replace />;
  if (adminSession) return <Navigate to="/admin/dashboard" replace />;
  return <Navigate to="/login" replace />;
}

function AppInner() {
  const { isLoading } = useAuth();
  const { t } = useLanguage();

  if (isLoading) {
    return (
      <div className="fixed inset-0 bg-pos-bg flex items-center justify-center z-50">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-blue-600 flex items-center justify-center mx-auto mb-4">
            <img src={logo} alt="Logo" className="h-50 w-50" />
          </div>
          <p className="text-pos-muted text-xs mt-1">{t("loading")}</p>
        </div>
      </div>
    );
  }

  return (
    <Routes>
      {/* Root handling */}
      <Route path="/" element={<RootRedirect />} />

      {/* Public Auth Routes (Supports both /login and /merchant-login) */}
      <Route path="/login" element={<MerchantLogin />} />
      <Route path="/merchant-login" element={<MerchantLogin />} />
      <Route path="/register" element={<MerchantRegister />} />
      <Route path="/outlet-login" element={<OutletLogin />} />
      <Route path="/admin/login" element={<AdminLogin />} />

      {/* Protected Portal Routes */}
      <Route
        path="/merchant/*"
        element={
          <ProtectedMerchantRoute>
            <MerchantRoutes />
          </ProtectedMerchantRoute>
        }
      />
      <Route
        path="/outlet/*"
        element={
          <ProtectedOutletRoute>
            <OutletRoutes />
          </ProtectedOutletRoute>
        }
      />
      <Route
        path="/admin/dashboard"
        element={
          <ProtectedAdminRoute>
            <BillingDashboard />
          </ProtectedAdminRoute>
        }
      />
      <Route
        path="/admin/merchants"
        element={
          <ProtectedAdminRoute>
            <MerchantManagement />
          </ProtectedAdminRoute>
        }
      />

      {/* Fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default function App() {
  const Router = window.location.protocol === "file:" ? HashRouter : BrowserRouter;

  return (
    <ThemeProvider>
      <LanguageProvider>
        <Router>
          <ToastProvider>
            <AuthProvider>
              <AppInner />
            </AuthProvider>
          </ToastProvider>
        </Router>
      </LanguageProvider>
    </ThemeProvider>
  );
}
