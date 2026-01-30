import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../services/api";
import { updateProduct } from "../services/productApi";

export default function EditProduct() {
  const navigate = useNavigate();
  const { id } = useParams();

  // ✅ ALWAYS initialize with empty strings
  const [product, setProduct] = useState({
    name: "",
    description: "",
    price: "",
    quantity: "",
    category_id: "",
  });

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      // For simplicity, we're sending JSON.
      await updateProduct(id, product);
      alert("Product updated successfully!");
      navigate("/products");
      console.log("Updated product data:", product);
    }catch (err) {
      console.log("Error updating product", err);
      alert("Failed to update product");
    }
  }

   const [categories, setCategories] = useState([]);
  useEffect(() => {
    api.get("/categories").then((res) => {
      setCategories(res.data.data);
    });
  }, []);

 useEffect(() => {
  const fetchProduct = async () => {
    try {
      const res = await api.get(`/products/${id}`);
      // Use the nested data
      const productData = res.data.data;
      setProduct({
        name: productData.name ?? "",
        description: productData.description ?? "",
        price: productData.price ?? "",
        quantity: productData.quantity ?? "",
        category_id: productData.category_id ?? "",
      });
      console.log("Fetched product data:", productData);
    } catch (err) {
      console.log("Error fetching product", err);
    }
  };
  fetchProduct();
}, [id]);


  return (
    <div className="min-h-screen bg-gray-50 px-4">
      <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md border border-gray-200">
        {/* Header */}
     
        <div className="bg-gray-800 p-6 rounded-t-xl">
          <h1 className="text-xl font-semibold text-white">
            Edit Product Details
          </h1>
          <p className="text-gray-400 text-sm mt-1">
            Modify information for your store inventory.
          </p>
        </div>

        {/* Form */}
        <form className="p-8 space-y-6" onSubmit={handleSave} >
          {/* Product Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Name
            </label>
            <input
              type="text"
              value={product.name}
              onChange={(e) =>
                setProduct({ ...product, name: e.target.value })
              }
              className="w-full border border-gray-300 px-4 py-2.5 rounded-lg"
              required
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              rows="4"
              value={product.description}
              onChange={(e) =>
                setProduct({ ...product, description: e.target.value })
              }
              className="w-full border border-gray-300 px-4 py-2.5 rounded-lg"
            />
          </div>

          {/* Price & Quantity */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Price
              </label>
              <input
                type="number"
                value={product.price}
                onChange={(e) =>
                  setProduct({ ...product, price: e.target.value })
                }
                className="w-full border border-gray-300 px-4 py-2.5 rounded-lg"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Quantity
              </label>
              <input
                type="number"
                value={product.quantity}
                onChange={(e) =>
                  setProduct({ ...product, quantity: e.target.value })
                }
                className="w-full border border-gray-300 px-4 py-2.5 rounded-lg"
                required
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <select
              value={product.category_id}
              onChange={(e) =>
                setProduct({ ...product, category_id: e.target.value })
              }
              className="w-full border border-gray-300 px-4 py-2.5 rounded-lg bg-white"
              required
            >
              <option value="">Select Category</option>
              {categories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.category_name}
                </option>
              ))}
            </select>
          </div>

          {/* Image (UNCONTROLLED — correct) */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Product Image
            </label>
            <input
              type="file"
              accept="image/*"
              className="w-full text-sm text-gray-500"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-4 pt-6 border-t">
            <button
              type="button"
              onClick={() => navigate("/products")}
              className="px-6 py-2 text-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-8 py-2 bg-blue-600 text-white rounded-lg"
            >
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
