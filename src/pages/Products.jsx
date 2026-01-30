import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { deleteProduct, getProducts } from "../services/productApi";

export default function Products() {
  const [products, setProducts] = useState([]); // always an array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const handleDelete = async (id) => {  
    try {
      await deleteProduct(id);
      setProducts(products.filter((product) => product.id !== id));
    } catch (err) {
      console.log("Error deleting product:", err);
      alert("Failed to delete product. Please try again.");
    }
  }

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data = await getProducts(); // fetch from API
        setProducts(data);
      } catch (err) {
        setError("Failed to load products.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  useEffect(() => {
    products.forEach((product) => {
      console.log(getImageSrc(product.image));
    });
  }, [products]);

 // Returns full URL for local image or uses external URL as-is
  const getImageSrc = (image) => {
  if (!image) return "";

  return image.startsWith("http")
    ? image
    : `http://127.0.0.1:8000/storage/${image}`;
};

  // if (loading) return <p className="p-6 text-gray-600">Loading products...</p>;
  if (loading)
    return (
      <div className="flex items-center justify-center min-h-screen ">
        <div className="flex flex-col items-center p-8 ">
          {/* 1. The Spinner */}
          <div className="w-10 h-10 border-4 border-t-4 border-t-indigo-500 border-gray-200 rounded-full animate-spin"></div>

          {/* 2. The Text */}
          <p className="mt-4 text-lg font-medium text-indigo-700">
            Loading Products...
          </p>

          {/* Optional: Subtext for a better user experience */}
          <p className="mt-1 text-sm text-gray-500">
            This might take a moment.
          </p>
        </div>
      </div>
    );

  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (products.length === 0)
    return <p className="p-6 text-gray-600">No products found.</p>;

  return (
    <div className="p-8 bg-white shadow-2xl rounded-xl max-w-4xl mx-auto">
      <h1 className="text-3xl font-extrabold text-gray-800 mb-6 border-b pb-3 flex justify-between items-center">
        📦 Product Catalog
        <Link
          to={"/Createproduct"}
          className="px-4 py-2 text-sm font-semibold text-white bg-indigo-600 rounded-lg shadow-md hover:bg-indigo-700 transition duration-150 ease-in-out"
        >
          + Add Product
        </Link>
      </h1>

      {/* Header Row for Context */}
      <div className="hidden md:grid grid-cols-5 gap-4 py-3 px-4 text-xs font-semibold uppercase text-gray-500 border-b border-gray-200">
        <div className="col-span-2">Product Name</div>
        <div>ID</div>
        <div>Price</div>
        <div className="text-right">Actions</div>
      </div>

      <ul className="space-y-3 mt-4">
        {products.map((product) => (
          <li
            key={product.id}
            className="grid grid-cols-5 items-center gap-4 p-4 border border-gray-100 rounded-lg shadow-sm hover:shadow-lg hover:border-indigo-400 transition duration-200 ease-in-out bg-white"
          >
            {/* Product Name (Col 1 & 2) - NOW WITH IMAGE */}
            <div className="col-span-2 flex items-center space-x-3">
              {/* Circular Image Placeholder */}
              <div className="w-8 h-8 rounded-full bg-indigo-100 flex items-center justify-center text-indigo-600 font-bold text-sm">
                
                 {/* Display product image: handles both local and external URLs  */}
                <img src={getImageSrc(product.image)} alt="product" />
              </div>

              <span className="font-semibold text-gray-800 truncate">
                {product.name}
              </span>
            </div>

            {/* ID (Col 3) */}
            <div className="text-sm text-gray-500 font-mono">#{product.id}</div>

            {/* Price (Col 4) */}
            <div className="text-lg font-bold text-green-600">
              ${product.price}
            </div>

            {/* Actions (Col 5) */}
            <div className="text-right space-x-2">
              <Link to={`/EditProduct/${product.id}`} className="text-indigo-500 hover:text-indigo-700 text-sm font-medium">
                Edit
              </Link>
              <button onClick={() => handleDelete(product.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
