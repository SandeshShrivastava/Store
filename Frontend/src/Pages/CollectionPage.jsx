import React, { useEffect, useRef, useState } from "react";
import { FaFilter } from "react-icons/fa";
import { Filtersidebar } from "../Component/products/Filtersidebar";
import SortOptions from "../Component/products/SortOptions";
import Productgrid from "../Component/products/Productgrid";
import { useParams, useSearchParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters } from "../redux/Slice/productSlice";

const CollectionPage = () => {
  const { collection } = useParams();   // ✅ correct spelling
  const [searchParams] = useSearchParams();
  const dispatch = useDispatch();

  // ✅ Use Redux state only
  const { products, loading, error } = useSelector((state) => state.products);

  const queryParams = Object.fromEntries([...searchParams]);
  const sidebarRef = useRef(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    if (collection) {
      dispatch(fetchProductsByFilters({ collection, ...queryParams }));
    }
  }, [dispatch, collection, searchParams]);

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  const handleClickOutside = (e) => {
    if (
      window.innerWidth < 1024 &&
      sidebarRef.current &&
      !sidebarRef.current.contains(e.target)
    ) {
      setIsSidebarOpen(false);
    }
  };

  useEffect(() => {
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div className="flex flex-col lg:flex-row min-h-screen">
      {/* Mobile Filter Toggle Button */}
      <button
        onClick={toggleSidebar}
        className="lg:hidden border p-2 flex items-center m-2 w-fit"
      >
        <FaFilter className="mr-2" /> Filters
      </button>

      {/* Sidebar */}
      <div
        ref={sidebarRef}
        className={`fixed top-0 left-0 h-full w-64 bg-white shadow-lg z-50 transform transition-transform duration-300
          ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}
          lg:translate-x-0 lg:static lg:shadow-none`}
      >
        <Filtersidebar />
      </div>

      {/* Main Content */}
      <div className="flex-grow p-4">
        <h2 className="text-2xl uppercase mb-4">All Collections</h2>

        {/* Sorting Options */}
        <SortOptions />

        {/* Product Grid */}
        <Productgrid products={products} loading={loading} error={error} />
      </div>
    </div>
  );
};

export default CollectionPage;
