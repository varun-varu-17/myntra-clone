import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "./ProtectedRoute";

import Register from "../pages/auth/Register";


// AUTH
import Login from "../pages/auth/Login";

// USER
import Home from "../pages/user/Home";
import Products from "../pages/user/Products";
import ProductDetails from "../pages/user/ProductDetails";
import Cart from "../pages/user/Cart";
import Orders from "../pages/user/Orders";
import DummyRazorpay from "../pages/user/DummyRazorpay";

// SELLER
import SellerDashboard from "../pages/seller/SellerDashboard";
import SellerProducts from "../pages/seller/SellerProducts";
import SellerOrders from "../pages/seller/SellerOrders";

// ADMIN
import AdminDashboard from "../pages/admin/AdminDashboard";
import AdminSellers from "../pages/admin/AdminSellers";
import AdminProducts from "../pages/admin/AdminProducts";
import Wishlist from "../pages/user/Wishlist";
import CheckoutAddress from "../pages/user/CheckoutAddress";
import CheckoutPayment from "../pages/user/CheckoutPayment";
import OrderSuccess from "../pages/user/OrderSuccess";
import MyOrders from "../pages/user/MyOrders";
import AdminOrders from "../pages/admin/AdminOrders";
import Profile from "../pages/user/Profile";


// import SellerDashboard from "../pages/seller/SellerDashboard";
// import SellerProducts from "../pages/seller/SellerProducts";
import AddEditProduct from "../pages/seller/AddEditProduct";


export default function AppRoutes() {
    return (
        <Routes>
            {/* PUBLIC */}
            <Route path="/" element={<Home />} />
            <Route path="/register" element={<Register />} />
            <Route path="/login" element={<Login />} />
            <Route path="/products" element={<Products />} />
            <Route path="/product/:id" element={<ProductDetails />} />

            {/* USER */}
            <Route
                path="/cart"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <Cart />
                    </ProtectedRoute>
                }
            />

            {/* SELLER */}
            <Route
                path="/seller/dashboard"
                element={
                    <ProtectedRoute roles={["SELLER"]}>
                        <SellerDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/seller/products"
                element={
                    <ProtectedRoute roles={["SELLER"]}>
                        <SellerProducts />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/seller/orders"
                element={
                    <ProtectedRoute roles={["SELLER"]}>
                        <SellerOrders />
                    </ProtectedRoute>
                }
            />

            {/* ADMIN */}
            <Route
                path="/admin/dashboard"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <AdminDashboard />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/sellers"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <AdminSellers />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/admin/products"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <AdminProducts />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/orders"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <Orders />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/wishlist"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <Wishlist />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/checkout/address"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <CheckoutAddress />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/checkout/payment"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <CheckoutPayment />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/checkout/razorpay"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <DummyRazorpay />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/order-success"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <OrderSuccess />
                    </ProtectedRoute>
                }
            />
            <Route
                path="/orders"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <MyOrders />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/admin/orders"
                element={
                    <ProtectedRoute roles={["ADMIN"]}>
                        <AdminOrders />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/profile"
                element={
                    <ProtectedRoute roles={["USER", "ADMIN", "SELLER"]}>
                        <Profile />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/seller/dashboard"
                element={
                    <ProtectedRoute roles={["SELLER"]}>
                        <SellerDashboard />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/seller/products"
                element={
                    <ProtectedRoute roles={["SELLER"]}>
                        <SellerProducts />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/seller/products/new"
                element={
                    <ProtectedRoute roles={["SELLER"]}>
                        <AddEditProduct />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/seller/products/:id"
                element={
                    <ProtectedRoute roles={["SELLER"]}>
                        <AddEditProduct />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/checkout/address"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <CheckoutAddress />
                    </ProtectedRoute>
                }
            />

            <Route
                path="/checkout/payment"
                element={
                    <ProtectedRoute roles={["USER"]}>
                        <CheckoutPayment />
                    </ProtectedRoute>
                }
            />

        </Routes>
    );
}
