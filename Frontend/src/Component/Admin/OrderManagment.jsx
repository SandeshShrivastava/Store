import React from 'react';

const OrderManagment = () => {
  const orders = [
    {
      _id: 123123,
      user: {
        name: 'Jhon',
      },
      totalPrice: 110,
      status: 'Processing',
    },
  ];
  const handleStatusChange = (orderId, status) => {
    console.log({ id: orderId, status })

  }

  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h2 className='text-2xl font-bold mb-6'>Order Management</h2>
      <div className='overflow-auto shadow-md sm:rounded-lg'>
        <table className='min-w-full text-left text-gray-600'>
          <thead className='bg-gray-200 text-xs uppercase text-gray-700'>
            <tr>
              <th className='py-3 px-4'>Order ID</th>
              <th className='py-3 px-4'>Customer</th>
              <th className='py-3 px-4'>Total Price</th>
              <th className='py-3 px-4'>Status</th>
              <th className='py-3 px-4'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.length > 0 ? (
              orders.map((order) => (
                <tr key={order._id} className='border-b hover:bg-gray-50 cursor-pointer'>
                  <td className='p-4 font-medium whitespace-nowrap text-gray-900'>{order._id}</td>
                  <td className='p-4'>{order.user.name}</td>
                  <td className='p-4'>₹{order.totalPrice}</td>
                  <td className='p-4'>
                    <select value={order.status} onChange={(e) => handleStatusChange(order._id, e.target.value)} className=' bg-gray-50  border-gray-900 text-gray-500  text-sm rounded-lg  focus: ring-blue-500 focus:border-blue-500 block p-2.5'>
                      <option value="Processing">Processing</option>
                      <option value="Shipped" >Shipped</option>
                      <option  value="Deliverd">Deliverd</option>
                      <option  value="Cancelled" >Cancelled</option>
                    </select>
                  </td>
                  <td className='p-4'>
                    <button className='bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-green-500' onClick={() => handleStatusChange(order._id ,"Delivered")}>
                      Mark as Deliverd
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan='5' className='p-4 text-center text-gray-500'>
                  No orders available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default OrderManagment;
