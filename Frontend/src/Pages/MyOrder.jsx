import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { fetchUserOrder } from "../redux/Slice/orderSlice"; // correct import

const MyOrder = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  // ✅ match slice: orders (plural)
  const { orders, loading, error } = useSelector((state) => state.order);

  useEffect(() => {
    dispatch(fetchUserOrder());
  }, [dispatch]);

  const handleRowClick = (orderId) => {
    navigate(`/order/${orderId}`);
  };

  if (loading) return <p className="text-center">Loading:{loading}</p>;
  if (error) return <p className="text-center text-red-500">Error: {error}</p>;

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6">
      <h2 className="text-xl sm:text-2xl font-bold mb-6">My Orders</h2>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm text-gray-600 border rounded-lg shadow-sm">
          <thead className="bg-gray-100 text-xs uppercase text-gray-700">
            <tr>
              <th className="py-2 px-4">Image</th>
              <th className="py-2 px-4">Order ID</th>
              <th className="py-2 px-4">Created</th>
              <th className="py-2 px-4">Shipping Address</th>
              <th className="py-2 px-4">Item</th>
              <th className="py-2 px-4">Total Price</th>
              <th className="py-2 px-4">Status</th>
            </tr>
          </thead>
          <tbody>
            {Array.isArray(orders) && orders.length > 0 ? (
              orders.map((ord) => (
                <tr
                  key={ord._id}
                  onClick={() => handleRowClick(ord._id)}
                  className="border-b hover:bg-gray-50 transition cursor-pointer"
                >
                  <td className="py-2 px-4">
                    <img
                      src={ord.orderItems[0]?.image}
                      alt={ord.orderItems[0]?.name}
                      className="w-10 h-10 object-cover rounded-lg"
                    />
                  </td>
                  <td className="py-2 px-4 font-medium text-gray-900">{ord._id}</td>
                  <td className="py-2 px-4">
                    {new Date(ord.createdAt).toLocaleDateString()}
                    <br />
                    <span className="text-xs text-gray-400">
                      {new Date(ord.createdAt).toLocaleTimeString()}
                    </span>
                  </td>
                  <td className="py-2 px-4">
                    {ord.shippingAddress?.city}, {ord.shippingAddress?.country}
                  </td>
                  <td className="py-2 px-4">
                    {ord.orderItems[0]?.name} ({ord.orderItems.length})
                  </td>
                  <td className="py-2 px-4">₹{ord.totalPrice}</td>
                  <td className="py-2 px-4">
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-medium ${
                        ord.isPaid
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-600"
                      }`}
                    >
                      {ord.isPaid ? "Paid" : "Pending"}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="7" className="text-center py-6 text-gray-400">
                  You have no orders.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyOrder;
