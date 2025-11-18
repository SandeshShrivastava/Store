import React, { useEffect } from "react";
import Hero from "../Component/layout/Hero";
import Gendercolaction from "../Component/products/Gendercolaction";
import Newarrivel from "../Component/products/Newarrivel";
import Productgrid from "../Component/products/Productgrid";
import FeatureCollaction from "../Component/products/FeatureCollaction";
import FeaturesSection from "../Component/products/FeaturesSection";
import { useDispatch, useSelector } from "react-redux";
import { fetchProductsByFilters, fetchBestSeller } from "../redux/Slice/productSlice"; 

const Home = () => {
  const dispatch = useDispatch();
  const { products, loading, error, bestSeller } = useSelector(
    (state) => state.products
  );

  useEffect(() => {
    // Fetch women’s top wears
    dispatch(
      fetchProductsByFilters({
        gender: "women",
        category: "Top-wear", // ✅ Fixed from Bottom-wear
        limit: 8,
      })
    );

    // Fetch best sellers
    dispatch(fetchBestSeller());
  }, [dispatch]);

  return (
    <div>
      <Hero />
      <Gendercolaction />
      <Newarrivel />

      {/* Best Seller Section */}
      <div className="max-w-6xl mx-auto px-4 my-8">
        <h2 className="text-3xl text-center font-bold mb-4">Best Sellers</h2>
        {loading ? (
          <p className="text-center">Loading best seller products...</p>
        ) : bestSeller?.length > 0 ? (
          <Productgrid products={bestSeller} loading={false} error={null} />
        ) : (
          <p className="text-center">No best sellers found.</p>
        )}
      </div>

      {/* Women’s Top Wears */}
      <div className="max-w-6xl mx-auto px-4 my-8">
        <h2 className="text-3xl text-center font-bold mb-4">
          Top Wears for Women
        </h2>
        <Productgrid products={products} loading={loading} error={error} />
      </div>

      <FeatureCollaction />
      <FeaturesSection />
    </div>
  );
};

export default Home;
