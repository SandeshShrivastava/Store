import React, { useEffect, useState } from "react";
import { toast } from "sonner";
import Productgrid from "./Productgrid";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  fetchProductDetails,
  fetchSimilarProducts,
} from "../../redux/Slice/productSlice";
import { addToCart } from "../../redux/Slice/cartSlice";

const ProductDetails = ({ productId }) => {
  const { id } = useParams();
  const dispatch = useDispatch();

  const { selectedproduct, loading, error, similarProducts } = useSelector(
    (state) => state.products
  );
  const { user, guestId } = useSelector((state) => state.auth);

  const [mainImage, setMainImage] = useState(null);
  const [selectSize, setSelectSize] = useState(null);
  const [selectedColor, setSelectedColor] = useState(null);
  const [quantity, setQuantity] = useState(1);
  const [isButtonDisable, setIsButtonDisable] = useState(false);

  const productFetchId = productId || id;

  // Fetch product + similar products
  useEffect(() => {
    if (productFetchId) {
      dispatch(fetchProductDetails(productFetchId));
      dispatch(fetchSimilarProducts({ id: productFetchId }));
    }
  }, [dispatch, productFetchId]);

  // Reset local state when product changes
  useEffect(() => {
    setMainImage(null);
    setSelectSize(null);
    setSelectedColor(null);
    setQuantity(1);
  }, [productFetchId]);

  // Set default main image
  useEffect(() => {
    if (selectedproduct?.images?.length > 0) {
      setMainImage(selectedproduct.images[0].url);
    }
  }, [selectedproduct]);

  // Quantity handler
  const handleQuantityChange = (action) => {
    if (action === "plus") setQuantity((prev) => prev + 1);
    if (action === "minus" && quantity > 1) setQuantity((prev) => prev - 1);
  };

  // Add to Cart handler
  const handleAddtoCart = () => {
    if (
      (selectedproduct?.sizes?.length > 0 && !selectSize) ||
      (selectedproduct?.colors?.length > 0 && !selectedColor)
    ) {
      toast.error("Please select Size and Color before adding to cart.", {
        duration: 1200,
      });
      return;
    }

    setIsButtonDisable(true);

    dispatch(
      addToCart({
        productId: selectedproduct._id,
        quantity,
        size: selectSize,
        color: selectedColor,
        guestId,
        userId: user?._id,
      })
    )
      .unwrap()
      .then(() => {
        toast.success("✅ Product Added To Cart", { duration: 1200 });
      })
      .catch((err) => {
        toast.error(err || "❌ Something went wrong", { duration: 1200 });
      })
      .finally(() => {
        setIsButtonDisable(false);
      });
  };

  // Loading and error states
  if (loading) {
    return (
      <div className="flex justify-center items-center h-80">
        <p className="text-lg font-medium text-gray-500">Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-80">
        <p className="text-lg font-medium text-red-500">⚠️ Error: {error}</p>
      </div>
    );
  }

  return (
    <div className="p-6">
      {selectedproduct && (
        <div className="max-w-6xl mx-auto bg-white p-8 rounded-lg shadow-md">
          <div className="flex flex-col md:flex-row">
            {/* Left Side: Thumbnails (Desktop) */}
            {selectedproduct.images?.length > 0 && (
              <div className="hidden md:flex flex-col space-y-4 mr-6">
                {selectedproduct.images.map((image, index) => (
                  <img
                    key={index}
                    src={image.url}
                    alt={image.altText || `Thumbnail ${index}`}
                    className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                      mainImage === image.url
                        ? "border-black"
                        : "border-gray-300"
                    }`}
                    onClick={() => setMainImage(image.url)}
                  />
                ))}
              </div>
            )}

            {/* Main Image */}
            <div className="md:w-1/2">
              <img
                src={mainImage || "/placeholder.png"}
                alt="Main Product"
                className="w-full h-auto object-cover rounded-lg mb-4"
              />
            </div>

            {/* Mobile Thumbnails */}
            {selectedproduct.images?.length > 0 && (
              <div className="md:hidden flex overflow-x-scroll space-x-4 mb-4">
                {selectedproduct.images.map((image, index) => (
                  <img
                    key={index}
                    src={image.url}
                    alt={image.altText || `Thumbnail ${index}`}
                    className={`w-20 h-20 object-cover rounded-lg cursor-pointer border ${
                      mainImage === image.url
                        ? "border-black"
                        : "border-gray-300"
                    }`}
                    onClick={() => setMainImage(image.url)}
                  />
                ))}
              </div>
            )}

            {/* Right Side: Product Info */}
            <div className="md:w-1/2 md:ml-10">
              <h1 className="text-2xl md:text-3xl font-semibold mb-2">
                {selectedproduct.name}
              </h1>

              <p className="text-lg text-gray-500 line-through">
                ₹{selectedproduct.orignalprice}
              </p>
              <p className="text-xl font-medium text-gray-800 mb-3">
                ₹{selectedproduct.price}{" "}
                <span className="text-green-600">Now Only</span>
              </p>

              <p className="text-gray-600 mb-4">
                {selectedproduct.description}
              </p>

              {/* Colors */}
              {selectedproduct.colors?.length > 0 && (
                <div className="mb-4">
                  <p className="text-gray-700 font-medium">Colors:</p>
                  <div className="flex gap-2 mt-2">
                    {selectedproduct.colors.map((color) => (
                      <button
                        key={color}
                        aria-label={`Select color ${color}`}
                        onClick={() => setSelectedColor(color)}
                        className={`w-8 h-8 rounded-full border transition ${
                          selectedColor === color
                            ? "border-4 border-black"
                            : "border-gray-400"
                        }`}
                        style={{
                          backgroundColor: color.toLowerCase(),
                          filter: "brightness(0.85)",
                        }}
                      ></button>
                    ))}
                  </div>
                </div>
              )}

              {/* Sizes */}
              {selectedproduct.sizes?.length > 0 && (
                <div className="mb-4">
                  <p className="text-gray-700 font-medium">Size:</p>
                  <div className="flex gap-2 mt-2">
                    {selectedproduct.sizes.map((size) => (
                      <button
                        key={size}
                        aria-label={`Select size ${size}`}
                        onClick={() => setSelectSize(size)}
                        className={`px-4 py-2 rounded border transition ${
                          selectSize === size
                            ? "bg-black text-white border-black"
                            : "bg-white text-black border-gray-400"
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <p className="text-gray-700 font-medium">Quantity:</p>
                <div className="flex items-center space-x-4 mt-2">
                  <button
                    onClick={() => handleQuantityChange("minus")}
                    className="px-3 bg-gray-200 rounded text-lg"
                    disabled={isButtonDisable}
                  >
                    -
                  </button>
                  <span className="text-lg">{quantity}</span>
                  <button
                    onClick={() => handleQuantityChange("plus")}
                    className="px-3 bg-gray-200 rounded text-lg"
                    disabled={isButtonDisable}
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddtoCart}
                className={`bg-black text-white py-2 px-6 rounded w-full mb-4 transition ${
                  isButtonDisable
                    ? "cursor-not-allowed opacity-50"
                    : "hover:bg-gray-900"
                }`}
                disabled={isButtonDisable}
              >
                {isButtonDisable ? "Adding..." : "Add to Cart"}
              </button>

              {/* Characteristics */}
              <div className="mt-10 text-gray-700">
                <h3 className="text-xl font-bold mb-4">Characteristics:</h3>
                <table className="w-full text-left text-gray-700 text-sm">
                  <tbody>
                    <tr>
                      <td className="py-1 font-medium">Brand</td>
                      <td className="py-1">{selectedproduct.brand}</td>
                    </tr>
                    <tr>
                      <td className="py-1 font-medium">Material</td>
                      <td className="py-1">{selectedproduct.material}</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* Similar Products */}
          {similarProducts?.length > 0 && (
            <div className="mt-10">
              <h2 className="text-2xl text-center font-medium mb-6">
                You May Also Like
              </h2>
              <Productgrid products={similarProducts} />
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ProductDetails;
