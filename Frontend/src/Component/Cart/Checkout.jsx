import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Paypal from './Paypal';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';

// const cart = [
//   {
//     productid: 1,
//     name: "T-shirt",
//     size: "M",
//     Color: "Red",
//     quantity: 1,
//     price: 100,
//     image: "https://picsum.photos/200?random=1"
//   },
//   {
//     productid: 2,
//     name: "Jeans",
//     size: "M",
//     Color: "Blue",
//     quantity: 1,
//     price: 100,
//     image: "https://picsum.photos/200?random=2"
//   },
//   {
//     productid: 3,
//     name: "Chasma",
//     size: "Free",
//     Color: "Black",
//     quantity: 1,
//     price: 100,
//     image: "https://picsum.photos/200?random=3"
//   }
// ];

const Checkout = () => {
  const navigate = useNavigate();

  const dispatch  =useDispatch() ;
  const {cart ,loading, error} = useSelector((state) => state.cart);
  const {user} = useSelector((state) => state.auth);

  const [shippingAddress, setShippingAddress] = useState({
    firstname: "",
    lastname: "",
    address: "",
    city: "",
    postalCode: "",
    country: "",
    phone: ""
  });


  // ensure cart is loded befor prociding
  useEffect(()=>{
    if (!cart || !cart.products || cart.products.length === 0){
     navigate("/");

    }
  },[cart,navigate])

  const [checkoutId, setCheckoutId] = useState(null);

  const handleChange = (e) => {
    setShippingAddress({ ...shippingAddress, [e.target.name]: e.target.value });

  };

  const handleCreateCheckout = async (e) => {
    e.preventDefault();
     if (cart && cart.product.length > 0 ){
      const res = await dispatch(createCheckout({
        checkoutItems : cart.products ,
        shippingAddress,
        paymentMethod : "Paypal",
        totalprice : cart.totalprice
      }));
      if(res.paylod && res.paylod._id){
        setCheckoutId(res.paylod._id);    // set checkout if checkout was succsess full
      }
     }
  };

  const handlePaymentSuccess = async (details) => {
   try {
    const response = await axios.put(`${import.meta.env.VITE_BACKEND_URL}/api/checkout/${checkoutId}/pay`,{paymentStatus : "paid" ,paymentDetails  : details},{
      headers : {
        Authorization : `Bearer${localStorage.getItem("userToken")}`
      }
    });
   
      await hadleFinalzeCheckout(checkoutId)
    
   } catch (error) {
    console.error(error)
   }
  };

const hadleFinalzeCheckout  = async (checkoutId)=>{
try {
const response = await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/checkout/${checkoutId}/finalize`,{ },{
  headers : {
    Authorization :`Bearer${localStorage.getItem("userToken")}`
  }
});

  navigate("/order-confirmation")


} catch (error) {
  console.error(error)
}
};
if(loading)return <p>Loading cart ....</p>;
if(error) return <p>Error: {error}</p>
if(!cart || !cart.products || cart.products.length === 0) return <p>Your Cart Is Empty</p>


  const totalAmount = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-7xl mx-auto py-10 px-6 tracking-tighter">
      {/* Left Section */}
      <div className="bg-white rounded-lg p-6 shadow">
        <h2 className="text-2xl uppercase mb-6 font-bold">Checkout</h2>
        <form onSubmit={handleCreateCheckout}>
          <h3 className="text-lg mb-4 font-semibold">Contact Details</h3>
          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Email</label>
            <input
              type="email"
              value={user? user.email : " "}
              className="w-full p-2 border rounded bg-gray-100"
              disabled
            />
          </div>

          <h3 className="text-lg mb-4 font-semibold">Delivery Address</h3>
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-1">First Name</label>
              <input
                type="text"
                name="firstname"
                value={shippingAddress.firstname}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Last Name</label>
              <input
                type="text"
                name="lastname"
                value={shippingAddress.lastname}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
          </div>

          <div className="mb-4">
            <label className="block text-gray-700 mb-1">Address</label>
            <input
              type="text"
              name="address"
              value={shippingAddress.address}
              onChange={handleChange}
              className="w-full p-2 border rounded"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-1">City</label>
              <input
                type="text"
                name="city"
                value={shippingAddress.city}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Postal Code</label>
              <input
                type="text"
                name="postalCode"
                value={shippingAddress.postalCode}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <label className="block text-gray-700 mb-1">Country</label>
              <input
                type="text"
                name="country"
                value={shippingAddress.country}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-1">Phone</label>
              <input
                type="text"
                name="phone"
                value={shippingAddress.phone}
                onChange={handleChange}
                className="w-full p-2 border rounded"
                required
              />
            </div>
          </div>

          <div className="mt-6">
            {!checkoutId ? (
              <button
                type="submit"
                className="bg-black text-white py-3 px-4 rounded hover:bg-gray-800 transition"
              >
                Continue Payment
              </button>
            ) : (
              <div className="mt-4">
                <h3 className="text-lg font-semibold mb-2">Pay With PayPal</h3>
                <Paypal
                  amount={cart.totalprice}
                  onSuccess={handlePaymentSuccess}
                  onError={() => alert("Payment failed. Try again later.")}
                />
              </div>
            )}
          </div>
        </form>
        
      </div>
      {/* Right Section - Enhanced Cart Summary */}
<div className="bg-white rounded-3xl p-6 border border-gray-200 shadow-[0_10px_30px_rgba(0,0,0,0.1)] transition duration-300 hover:shadow-[0_20px_40px_rgba(0,0,0,0.15)] transform hover:-translate-y-1 backdrop-blur-md">
  <h3 className="text-2xl font-extrabold mb-6 text-gray-800 border-b pb-4 shadow-sm">
    Your Order
  </h3>

  <div className="space-y-4 max-h-[450px] overflow-y-auto pr-2 custom-scrollbar">
    {cart.map((item) => (
      <div
        key={item.productid}
        className="flex gap-4 items-center p-4 rounded-2xl border border-gray-100 shadow-md bg-gradient-to-tr from-white via-gray-50 to-white hover:shadow-lg hover:scale-[1.01] transition-transform duration-300"
      >
        <img
          src={item.image}
          alt={item.name}
          className="w-16 h-16 rounded-xl object-cover border border-gray-300 shadow-sm"
        />
        <div className="flex-1">
          <h4 className="font-semibold text-base text-gray-800">
            {item.name}
          </h4>
          <p className="text-xs text-gray-500">
            Size: {item.size} | Color: {item.Color}
          </p>
          <p className="text-sm mt-1 text-gray-600">
            Qty: {item.quantity} × ₹{item.price}
          </p>
        </div>
        <div className="text-right font-semibold text-sm text-gray-800">
          ₹{item.price * item.quantity}
        </div>
      </div>
    ))}
  </div>

  <div className="mt-6 pt-4 border-t">
    <div className="flex justify-between text-xl font-extrabold text-gray-900">
      <span>Total:</span>
      <span>₹{totalAmount}</span>
    </div>
    <p className="text-sm text-gray-500 mt-1">
      Including all taxes & charges
    </p>
  </div>
</div>

    </div>
  );
};

export default Checkout;
