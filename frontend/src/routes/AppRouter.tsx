import { Routes, Route } from "react-router-dom";
import Login from '@/pages/Auth/Login';
import DashboardLayout from "@/components/layout/DashboardLayout";
import Overview from "@/pages/Dashboard/Overview";
import Products from "@/pages/Dashboard/Products";
import Orders from "@/pages/Dashboard/Orders";
import Inventory from "@/pages/Dashboard/Inventory";
import Suppliers from "@/pages/Dashboard/Suppliers";
import NotFound from "@/pages/NotFound";
import Signup from "@/pages/Auth/Signup";
import ProtectedRoute from "./ProtectedRoute";

function AppRouter() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/Signup" element={<Signup />} />

      {/* Protected Dashboard Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/" element={<DashboardLayout />}>
          <Route index element={<Overview />} />
          <Route path="products" element={<Products />} />
          <Route path="orders" element={<Orders />} />
          <Route path="inventory" element={<Inventory />} />
          <Route path="suppliers" element={<Suppliers />} />
        </Route>
      </Route>

      {/* Catch-all */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRouter;
