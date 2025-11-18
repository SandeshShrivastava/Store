import React from 'react';
import { useSearchParams } from 'react-router-dom';

const SortOptions = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const handleSortChange = (e) => {
    const sortby = e.target.value;

    if (sortby) {
      searchParams.set("sortBy", sortby);
    } else {
      searchParams.delete("sortBy");
    }

    setSearchParams(searchParams);
  };

  return (
    <div className='mb-4 flex items-end justify-end'>
      <select
        id="sort"
        className='border p-2 rounded-md focus:outline-none'
        onChange={handleSortChange}
        value={searchParams.get("sortBy") || ""}
      >
        <option value="">Default</option>
        <option value="PriceAsc">Price : Low to High</option>
        <option value="PriceDesc">Price : High to Low</option>
        <option value="Popularity">Popularity</option>
      </select>
    </div>
  );
};

export default SortOptions;
