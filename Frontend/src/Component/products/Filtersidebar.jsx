import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';

export const Filtersidebar = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [filter, setFilter] = useState({
    category: "",
    gender: '',
    color: '',
    size: [],
    material: [],
    brand: [],
    minPrice: 0,
    maxPrice: 10000,
  });

  const [priceRange, setPriceRange] = useState([0, 100]);

  const categories = ["Top Wear", "Bottom Wear"];
  const colors = ["red", 'Blue', 'Black', 'Green', "yellow", "Gray", "White", "Pink", "Beige", "Navy"];
  const Sizes = ["XS", "S", "M", "L", "XL", "XXL"];
  const materials = ["Cotton", "Wool", "Denim", "Ployester", 'Silk', "Linen", "Viscose", "Fleece"];
  const brands = ["Urban Threads", "Modern Fit", "Street Breeze", "Fashionista", "ChicStyle"];
  const genders = ["Men", "Women"];

  useEffect(() => {
    const params = Object.fromEntries([...searchParams]);
    setFilter({
      category: params.category || "",
      gender: params.gender || "",
      color: params.color || "",
      size: params.size ? params.size.split(",") : [],
      material: params.material ? params.material.split(",") : [],
      brand: params.brand ? params.brand.split(",") : [],
      minPrice: params.minPrice || 0,
      maxPrice: params.maxPrice || 10000,
    });
    setPriceRange([Number(params.minPrice) || 0, Number(params.maxPrice) || 10000]);
  }, [searchParams]);

  const updateArrayParam = (name, value, checked) => {
    const current = filter[name] || [];
    const updated = checked
      ? [...new Set([...current, value])]
      : current.filter((item) => item !== value);

    const newParams = new URLSearchParams(searchParams);
    if (updated.length > 0) {
      newParams.set(name, updated.join(","));
    } else {
      newParams.delete(name);
    }
    setSearchParams(newParams);
  };

  const handleFilterChange = (e) => {
    const { name, value, checked } = e.target;
    updateArrayParam(name, value, checked,);
    // let newFilters = { ...filters };
    // if(type === 'checkbox'){
    //   if(checked){
    //     newFilters[name] = [newFilters[name] || [],value];
    //   }else{
    //     newFilters[name] = newFilters[name].filter((item) => item !== value)
    //   }
    // }
  };

  const handleCategoryChange = (category) => {
    const newParams = new URLSearchParams(searchParams);
    category ? newParams.set('category', category) : newParams.delete('category');
    setSearchParams(newParams);
  };

  const handleGenderChange = (gender) => {
    const newParams = new URLSearchParams(searchParams);
    gender ? newParams.set('gender', gender) : newParams.delete('gender');
    setSearchParams(newParams);
  };

  const handleColorChange = (color) => {
    const newParams = new URLSearchParams(searchParams);
    color ? newParams.set('color', color) : newParams.delete('color');
    setSearchParams(newParams);
  };

  const handlePriceChange = (e) => {
    const value = parseInt(e.target.value);
    setPriceRange([0, value]);

    const newParams = new URLSearchParams(searchParams);
    newParams.set("minPrice", 0);
    newParams.set("maxPrice", value);
    setSearchParams(newParams);
  };

  return (
    <div className='p-4 max-h-[calc(100vh-80px)] overflow-y-auto'>
      <h3 className='text-xl font-medium text-gray-800 mb-4'>Filter</h3>

      {/* Category */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Category</label>
        {categories.map((cat) => (
          <div key={cat} className='flex items-center mb-1'>
            <input
              type="radio"
              name="category"
              value={cat}
              checked={filter.category === cat}
              onChange={() => handleCategoryChange(cat)}
              className='mr-2 h-4 w-4'
            />
            <span className='text-gray-700'>{cat}</span>
          </div>
        ))}
      </div>

      {/* Gender */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Gender</label>
        {genders.map((Gen) => (
          <div key={Gen} className='flex items-center mb-1'>
            <input
              type="radio"
              name="gender"
              value={Gen}
              checked={filter.gender === Gen}
              onChange={() => handleGenderChange(Gen)}
              className='mr-2 h-4 w-4'
            />
            <span className='text-gray-700'>{Gen}</span>
          </div>
        ))}
      </div>

      {/* Color */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Color</label>
        <div className='flex flex-wrap gap-2'>
          {colors.map((color) => (
            <button
              key={color}
              type='radio'
              name='color'
              value={color}
              title={color}
              onClick={() => handleColorChange(color)}
              style={{ backgroundColor: color.toLowerCase() }}
              className={`w-8 h-8 rounded-full border-2 ${
                filter.color === color ? 'border-black scale-110' : 'border-gray-300'
              } cursor-pointer transition-transform duration-150`}
            ></button>
          ))}
        </div>
      </div>

      {/* Size */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Size</label>
        {Sizes.map((size) => (
          <div key={size} className='flex items-center mb-1'>
            <input
              type="checkbox"
              name="size"
              value={size}
              checked={filter.size.includes(size)}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4'
            />
            <span className='text-gray-700'>{size}</span>
          </div>
        ))}
      </div>

      {/* Material */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Material</label>
        {materials.map((material) => (
          <div key={material} className='flex items-center mb-1'>
            <input
              type="checkbox"
              name="material"
              value={material}
              checked={filter.material.includes(material)}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4'
            />
            <span className='text-gray-700'>{material}</span>
          </div>
        ))}
      </div>

      {/* Brand */}
      <div className='mb-6'>
        <label className='block text-gray-600 font-medium mb-2'>Brand</label>
        {brands.map((brand) => (
          <div key={brand} className='flex items-center mb-1'>
            <input
              type="checkbox"
              name="brand"
              value={brand}
              checked={filter.brand.includes(brand)}
              onChange={handleFilterChange}
              className='mr-2 h-4 w-4'
            />
            <span className='text-gray-700'>{brand}</span>
          </div>
        ))}
      </div>

      {/* Price Range */}
      <div className='mb-8'>
        <label className='block text-gray-600 font-medium mb-2'>Price Range</label>
        <input
          type="range"
          min={0}
          max={10000}
          value={priceRange[1]}
          onChange={handlePriceChange}
          className='w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer'
        />
        <div className='flex justify-between text-gray-600 mt-2'>
          <span>₹0</span>
          <span>₹{priceRange[1]}</span>
        </div>
      </div>

      {/* Clear Filters */}
      <button
        className="text-sm text-blue-600  rounded border-gray-400"
        onClick={() => setSearchParams({})}
      >
        Clear All Filters
      </button>
    </div>
  );
};
