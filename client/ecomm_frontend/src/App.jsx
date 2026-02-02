import { Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import ProductPage from "./pages/ProductPage";
import ProductDescription from "./pages/ProductDescription";

import LoginPage from "./pages/auth/loginPage";
import RegisterPage from "./pages/auth/RegisterPage";

import Dashboard from "./pages/admin/Dashboard";
import CreateProduct from "./pages/admin/CreateProduct";
import OrderTracking from "./pages/admin/OrderTracking";
import UserListing from "./pages/admin/UserListing";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/register" element={<RegisterPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/product" element={<ProductPage />} />
      <Route path="/product/:id" element={<ProductDescription />} />

      {/* Admin Nested Routes */}
      <Route path="/admin" element={<Dashboard />}>
        <Route path="create-product" element={<CreateProduct />} />
        <Route path="order-tracking" element={<OrderTracking />} />
        <Route path="user-listing" element={<UserListing />} />
      </Route>
    </Routes>
  );
}

export default App;
