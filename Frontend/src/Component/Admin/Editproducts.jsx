import React, { useState } from 'react';

const Editproducts = () => {
  const [productData, setProductData] = useState({
    name: "",
    description: "",
    price: 0,
    countInStock: 0,
    sku: "",
    categry: "",
    brand: "",
    size: [],
    color: [],
    collection: "",
    material: "",
    gender: "",
    images: [
      { url: "http://picsum.photos/500/500?random=1" },
      { url: "http://picsum.photos/500/500?random=2" },
    ],
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const handleArrayChange = (name, value) => {
    setProductData((prevData) => ({
      ...prevData,
      [name]: value.split(',').map((item) => item.trim()),
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Submitted:", productData);
    // Add your backend logic here
  };
 const handleImage = async (e) => {
  const file = e.target.files[0];
  if (!file) return;

  const imageUrl = URL.createObjectURL(file); // preview URL

  console.log("📸 File Uploaded:", file);
  console.log("🔗 Preview URL:", imageUrl);

  setProductData((prevData) => {
    const updatedImages = [...prevData.images, { url: imageUrl }];
    console.log("🖼️ Updated Images Array:", updatedImages);

    return {
      ...prevData,
      images: updatedImages,
    };
  });
};


  return (
    <div className='w-full px-4 sm:px-6 md:px-10 py-6 max-w-6xl mx-auto'>
      <div className='bg-white shadow-md rounded-xl p-6 md:p-10'>
        <h2 className='text-2xl md:text-3xl font-bold mb-8 text-gray-800 text-center'>Edit Product</h2>

        <form onSubmit={handleSubmit} className='grid grid-cols-1 md:grid-cols-2 gap-6'>

          {/* Product Name */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Product Name</label>
            <input
              type='text'
              name='name'
              value={productData.name}
              onChange={handleChange}
              placeholder='e.g., Stylish Jacket'
              className='w-full border border-gray-300 rounded-md p-3 focus:ring-2 focus:ring-blue-500 outline-none'
              required
            />
          </div>

          {/* Price */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Price (₹)</label>
            <input
              type='number'
              name='price'
              value={productData.price}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3'
              min={0}
              required
            />
          </div>

          {/* Stock Quantity */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Stock Quantity</label>
            <input
              type='number'
              name='countInStock'
              value={productData.countInStock}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3'
              min={0}
            />
          </div>

          {/* SKU */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>SKU</label>
            <input
              type='text'
              name='sku'
              value={productData.sku}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3'
            />
          </div>

          {/* Category */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Category</label>
            <input
              type='text'
              name='categry'
              value={productData.categry}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3'
            />
          </div>

          {/* Brand */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Brand</label>
            <input
              type='text'
              name='brand'
              value={productData.brand}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3'
            />
          </div>

          {/* Sizes */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Sizes (comma separated)</label>
            <input
              type='text'
              name='size'
              value={productData.size.join(', ')}
              onChange={(e) => handleArrayChange('size', e.target.value)}
              className='w-full border border-gray-300 rounded-md p-3'
              placeholder='e.g., S, M, L'
            />
          </div>

          {/* Colors */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Colors (comma separated)</label>
            <input
              type='text'
              name='color'
              value={productData.color.join(', ')}
              onChange={(e) => handleArrayChange('color', e.target.value)}
              className='w-full border border-gray-300 rounded-md p-3'
              placeholder='e.g., Red, Blue'
            />
          </div>

          {/* Material */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Material</label>
            <input
              type='text'
              name='material'
              value={productData.material}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3'
            />
          </div>

          {/* Collection */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Collection</label>
            <input
              type='text'
              name='collection'
              value={productData.collection}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3'
            />
          </div>

          {/* Gender */}
          <div className='w-full'>
            <label className='block mb-2 font-medium text-gray-700'>Gender</label>
            <select
              name='gender'
              value={productData.gender}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3'
            >
              <option value=''>Select</option>
              <option value='unisex'>Unisex</option>
              <option value='male'>Male</option>
              <option value='female'>Female</option>
            </select>
          </div>

          {/* Description */}
          <div className='md:col-span-2'>
            <label className='block mb-2 font-medium text-gray-700'>Description</label>
            <textarea
              name='description'
              value={productData.description}
              onChange={handleChange}
              className='w-full border border-gray-300 rounded-md p-3 h-32 resize-none'
              placeholder='Detailed product description...'
              required
            />
          </div>

          {/* Image Uplode */}
          <div className='md:col-span-2 mb-6'>
            <label className='block mb-2 font-medium text-gray-700'>Upload Images</label>
            <input type="file" onChange={handleImage} />
            <div className=' flex gap-4 mt-4'>
                {productData.images.map((image,index)=>(    <div key={index}>
                    <img src={image.url} alt={image.altText || "Product Image" } className=' w-20  h-20  object-cover rounded-md shadow-md' />
                </div> ))}
            </div>
        
          </div>

          {/* Submit Button */}
          <div className='md:col-span-2 text-right'>
            <button
              type='submit'
              className='mt-4 w-full  bg-green-600 hover:bg-blue-500 text-white font-medium py-2 px-6 rounded-md transition hover:bg-green-600'
            >
              Update Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Editproducts;
