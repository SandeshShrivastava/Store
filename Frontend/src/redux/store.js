import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./Slice/authSlice"; // adjust path as needed
import productreducer from "./Slice/productSlice"
import checkoutReducer from "./Slice/CheckoutSlice";
import OrderSlice from './Slice/orderSlice';
import cartReducer from "./Slice/cartSlice";
import adminReducer from "./Slice/adminSlice";
import adminProducts from "./Slice/adminProductSlice"
import adminOrderSlice from "./Slice/adminOrderSlice"
const store = configureStore({
  reducer: {
    auth: authReducer,  
    products : productreducer, 
    cart : cartReducer,
    checkout : checkoutReducer,
    order : OrderSlice, 
    admin : adminReducer,
    adminProducts : adminProducts,
    adminOrder : adminOrderSlice,


  },
});

export default store;
