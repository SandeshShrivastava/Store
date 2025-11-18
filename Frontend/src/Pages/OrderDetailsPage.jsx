import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { FaCheckCircle, FaTimesCircle, FaShippingFast } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';

const OrderDetailsPage = () => {
  const { id } = useParams();
  const dispatch = useDispatch();
  const {orderDetails , loading ,error} = useSelector((state)=> state.order);
  useEffect(()=>{
    dispatch(fetchOrderDeatils(id))
  },[dispatch ,id]);

  if(loading) return <p>Loading...</p>
  if(error) return <p>Error:{error}...</p>

 

  const calculateTotalPrice = () => {
    return orderDetails.orderItems.reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
  };

  return (
    <div className='max-w-7xl mx-auto p-4 sm:p-6'>
      <div className='bg-white rounded-xl shadow-md p-6'>
        <div className='flex items-center gap-3 mb-6'>
          <FaShippingFast className='text-blue-600 text-3xl' />
          <h2 className='text-2xl md:text-3xl font-bold text-gray-800'>Order Details</h2>
        </div>

        {!orderDetails ? (
          <p className='text-gray-500'>No Order Details found</p>
        ) : (
          <>
            {/* Order Summary */}
            <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6'>
              <div>
                <h3 className='text-lg font-semibold text-gray-700'>Order ID: #{orderDetails._id}</h3>
                <p className='text-sm text-gray-500'>Placed on: {new Date(orderDetails.createdAt).toLocaleDateString()}</p>
              </div>
              <div className='flex gap-3 mt-3 sm:mt-0'>
                <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                  orderDetails.ispaid ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-600'
                }`}>
                  {orderDetails.ispaid ? <FaCheckCircle /> : <FaTimesCircle />}
                  {orderDetails.ispaid ? 'Paid' : 'Not Paid'}
                </span>
                <span className={`flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium ${
                  orderDetails.isDeliverd ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                }`}>
                  {orderDetails.isDeliverd ? <FaCheckCircle /> : <FaShippingFast />}
                  {orderDetails.isDeliverd ? 'Delivered' : 'Not Delivered'}
                </span>
              </div>
            </div>

            {/* Shipping and Payment */}
            <div className='grid sm:grid-cols-2 gap-6 mb-6'>
              <div className='bg-gray-50 p-4 rounded-lg shadow-inner'>
                <h4 className='font-semibold text-gray-800 mb-2'>Shipping Address</h4>
                <p className='text-gray-600'>{orderDetails.shippigAddress.city}, {orderDetails.shippigAddress.country}</p>
              </div>
              <div className='bg-gray-50 p-4 rounded-lg shadow-inner'>
                <h4 className='font-semibold text-gray-800 mb-2'>Payment & Shipping</h4>
                <p className='text-gray-600'>Method: {orderDetails.paymentMethod}</p>
                <p className='text-gray-600'>Shipping: {orderDetails.ShippingMathod}</p>
              </div>
            </div>

            {/* Items Table */}
            <div className='overflow-x-auto mb-6'>
              <table className='min-w-full table-auto border-collapse border text-sm shadow-sm'>
                <thead className='bg-gray-100'>
                  <tr>
                    <th className='px-4 py-2 border'>Image</th>
                    <th className='px-4 py-2 border'>Name</th>
                    <th className='px-4 py-2 border'>Size</th>
                    <th className='px-4 py-2 border'>Color</th>
                    <th className='px-4 py-2 border'>Quantity</th>
                    <th className='px-4 py-2 border'>Price</th>
                    <th className='px-4 py-2 border'>Subtotal</th>
                  </tr>
                </thead>
                <tbody className='bg-white'>
                  {orderDetails.orderItems.map((item, index) => (
                    <tr key={item.productid} className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50 border-b'}>
                      <td className='px-4 py-2 border'>
                        <img src={item.image} alt={item.name} className='w-12 h-12 object-cover rounded-lg ' />
                      </td>
                      <td className='px-4 py-2 border'>{item.name}</td>
                      <td className='px-4 py-2 border'>{item.size}</td>
                      <td className='px-4 py-2 border'>{item.Color}</td>
                      <td className='px-4 py-2 border'>{item.quantity}</td>
                      <td className='px-4 py-2 border'>₹{item.price}</td>
                      <td className='px-4 py-2 border'>₹{item.price * item.quantity}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Summary */}
            <div className='flex justify-end'>
              <div className='w-full sm:w-1/2 md:w-1/3 bg-gradient-to-tr from-gray-50 to-white border rounded-xl shadow p-5 space-y-3'>
                <div className='flex justify-between text-gray-700'>
                  <span className='font-medium'>Items Total:</span>
                  <span>₹{calculateTotalPrice()}</span>
                </div>
                <div className='flex justify-between text-gray-700'>
                  <span className='font-medium'>Shipping:</span>
                  <span>₹{orderDetails.shippingPrice}</span>
                </div>
                <div className='flex justify-between border-t pt-3 font-semibold text-lg text-gray-800'>
                  <span>Total Amount:</span>
                  <span>₹{calculateTotalPrice() + orderDetails.shippingPrice}</span>
                </div>
              </div>
            </div>
          </>
        )}
        <Link to = "/my-orders"  className=' text-blue-800 hover:underline'> Back To MyOrder</Link>
      </div>
    </div>
  );
};

export default OrderDetailsPage;
