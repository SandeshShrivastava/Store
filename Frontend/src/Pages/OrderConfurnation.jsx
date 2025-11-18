import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { clearCart } from "../redux/Slice/cartSlice"; // ✅ make sure you have this action

const OrderConfirmation = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { checkout } = useSelector((state) => state.checkout);

  // clear cart when order confirmed
  useEffect(() => {
    if (checkout && order._id) {
      dispatch(clearCart());
      localStorage.removeItem("cart");

    }else{
      navigate("/my-order")
    }
  }, [checkout, dispatch , navigate]);

  const order = checkout?.order;

  if (!order) {
    return (
      <div className="max-w-2xl mx-auto p-6 text-center">
        <h2 className="text-xl font-semibold text-red-500">
          ⚠️ No order found.
        </h2>
        <button
          onClick={() => navigate("/")}
          className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-red-700 transition"
        >
          Back to Shop
        </button>
      </div>
    );
  }

  const totalAmount = order.CheckoutItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const estimatedDeliveryDate = new Date(
    Date.now() + 5 * 24 * 60 * 60 * 1000
  ).toLocaleDateString();

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gradient-to-br from-blue-50 to-purple-50 shadow-lg rounded-xl mt-10">
      {/* ✅ Order Confirmed Header */}
      <div className="text-center mb-8">
        <div className="w-24 h-24 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-12 w-12 text-emerald-600"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <h1 className="text-4xl font-bold text-emerald-700 mb-2">
          Order Confirmed!
        </h1>
        <p className="text-lg text-gray-600">Your items will be with you soon</p>
      </div>

      {/* ✅ Order Summary */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
          <div>
            <h2 className="text-xl font-semibold">Order #{order._id}</h2>
            <p className="text-gray-500">
              Placed on {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>
          <div className="mt-4 md:mt-0 bg-emerald-50 px-4 py-2 rounded-lg">
            <p className="text-emerald-700 font-medium">
              Arriving{" "}
              <span className="font-bold">{estimatedDeliveryDate}</span>
            </p>
          </div>
        </div>

        {/* ✅ Shipping Address */}
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-2">Shipping To</h3>
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-gray-700">
              {order.shippingAddress.Address},<br />
              {order.shippingAddress.city},<br />
              {order.shippingAddress.Country}
            </p>
          </div>
        </div>

        {/* ✅ Ordered Items */}
        <h3 className="text-lg font-semibold mb-4">Your Order</h3>
        <div className="space-y-4 mb-6">
          {order.CheckoutItems.map((item) => (
            <div
              key={item.productid}
              className="flex items-center justify-between p-4 rounded-lg border border-gray-100 hover:bg-gray-50 transition"
            >
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-16 h-16 rounded-lg object-cover border"
                />
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <p className="text-sm text-gray-500">
                    {item.size} | {item.Color}
                  </p>
                  <p className="text-sm text-gray-600">
                    Qty: {item.quantity}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-medium text-gray-800">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ✅ Totals */}
        <div className="border-t pt-4">
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Subtotal</span>
            <span className="text-gray-800">₹{totalAmount}</span>
          </div>
          <div className="flex justify-between items-center my-2">
            <span className="text-gray-600">Shipping</span>
            <span className="text-green-600 font-semibold">FREE</span>
          </div>
          <div className="flex justify-between items-center mt-4 pt-4 border-t">
            <span className="text-lg font-bold">Total Paid</span>
            <span className="text-xl font-bold text-emerald-700">
              ₹{totalAmount}
            </span>
          </div>
        </div>
      </div>

      {/* ✅ Support */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-semibold mb-4">Need Help?</h3>
        <p className="text-gray-600 mb-4">
          If you have any questions about your order, our customer service team
          is happy to help.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
          Contact Support
        </button>
      </div>
    </div>
  );
};

export default OrderConfirmation;
