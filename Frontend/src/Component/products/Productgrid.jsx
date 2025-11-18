import React from 'react'
import { Link } from 'react-router-dom'

const Productgrid = ({ products = [], loading, error }) => {
  if (loading) {
    return <p className="text-center">Loading...</p>
  }

  if (error) {
    return <p className="text-center text-red-500">
      Error: {error.message || error}
    </p>
  }

  if (!products.length) {
    return <p className="text-center">No products available</p>
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {products.map((product, index) => (
        <Link key={product._id || index} to={`/product/${product._id}`} className="block">
          <div className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition">
            <div className="w-full h-96 mb-4">
              <img
                src={product.images?.[0]?.url || "/placeholder.jpg"}
                alt={product.images?.[0]?.altText || product.name || "Product"}
                className="w-full h-full object-cover rounded-lg"
              />
            </div>
            <h3 className="text-sm font-semibold truncate">{product.name}</h3>
            <p className="text-gray-600">₹{product.price || product.Price}</p>
          </div>
        </Link>
      ))}
    </div>
  )
}

export default Productgrid
