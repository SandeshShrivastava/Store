import React from 'react';
import { Link } from 'react-router-dom';


const Productmanagment = () => {
  const products = [
    {
      _id: 1234,
      name: 'Shirt',
      price: 110,
      sku: 123123123,
    },
  ];
 const handeleDelet = (id)=>{
if(window.confirm("Are you sure Delet the Products"));
console.log("Delet Product with ID",id)
 }
  return (
    <div className='max-w-7xl mx-auto p-6'>
      <h2 className='text-2xl font-bold mb-6'>Product Management</h2>
      <div className='overflow-auto shadow-md sm:rounded-lg'>
        <table className='min-w-full text-left text-gray-600'>
          <thead className='bg-gray-100 text-xs uppercase text-gray-700'>
            <tr>
              <th className='py-3 px-4'>Name</th>
              <th className='py-3 px-4'>Price</th>
              <th className='py-3 px-4'>SKU</th>
              <th className='py-3 px-4'>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.length > 0 ? (
              products.map((product) => (
                <tr
                  key={product._id}
                  className='border-b hover:bg-gray-50 cursor-pointer'
                >
                  <td className='p-4 font-medium text-gray-900 whitespace-nowrap'>
                    {product.name}
                  </td>
                  <td className='p-4'>{product.price}</td>
                  <td className='p-4'>{product.sku}</td>
                  <td className='p-4'>
                    <Link
                      to={`/admin/products/${product._id}/edit`}
                      className='bg-yellow-500 text-white px-2 py-1 rounded mr-2 hover:bg-yellow-400'
                    >
                      Edit
                    </Link>
                    <button onClick={()=> handeleDelet(product._id)} className=' bg-red-500 text-white  px-2 py-1 rounded hover:bg-red-600'>Delet</button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td className='p-4 text-center text-gray-500' colSpan='4'>
                  No products available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Productmanagment;
