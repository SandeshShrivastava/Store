import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "sonner";

import Userlayout from "./Component/layout/Userlayout";
import AdminLayout from "./Component/Admin/AdminLayout";

import Home from "./Pages/Home";
import Login from "./Pages/Login";
import Register from "./Pages/Register";
import Profile from "./Pages/Profile";
import CollectionPage from "./Pages/CollectionPage";
import ProductDetails from "./Component/products/ProductDetails";
import Checkout from "./Component/Cart/Checkout";
import OrderConfurnation from "./Pages/OrderConfurnation";
import OrderDetailsPage from "./Pages/OrderDetailsPage";
import MyOrder from "./Pages/MyOrder";

import Adminhomepage from "./Pages/Adminhomepage";
import UserManagment from "./Component/Admin/UserManagment";
import Productmanagment from "./Component/Admin/Productmanagment";
import Editproducts from "./Component/Admin/Editproducts";
import OrderManagment from "./Component/Admin/OrderManagment";

import { Provider } from "react-redux";
// ✅ FIX: import store from your own file (not react-redux)
import store from "./redux/store"; // <-- make sure you have a store.js or store/index.js
import { ProtectRouts } from "./Component/Comman/ProtectRouts";

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <Toaster position="top-right" />
        <Routes>
          {/* User routes */}
          <Route path="/" element={<Userlayout />}>
            <Route index element={<Home />} />
            <Route path="login" element={<Login />} />
            <Route path="register" element={<Register />} />
            <Route path="profile" element={<Profile />} />
            <Route path="collaction/:collaction" element={<CollectionPage />} />
            <Route path="product/:id" element={<ProductDetails />} />
            <Route path="checkout" element={<Checkout />} />
            <Route path="order-conformation" element={<OrderConfurnation />} />
            <Route path="order/:id" element={<OrderDetailsPage />} />
            <Route path="my-orders" element={<MyOrder />} />
          </Route>

          {/* Admin routes */}
          <Route path="/admin" element={<ProtectRouts role="admin"><AdminLayout /></ProtectRouts>}>
            <Route index element={<Adminhomepage />} />
            <Route path="users" element={<UserManagment />} />
            <Route path="products" element={<Productmanagment />} />
            <Route path="products/:id/edit" element={<Editproducts />} />
            <Route path="orders" element={<OrderManagment />} />
          </Route>

          {/* Optional: 404 route */}
          {/* <Route path="*" element={<NotFound />} /> */}
        </Routes>
      </BrowserRouter>
    </Provider>
  );
}
