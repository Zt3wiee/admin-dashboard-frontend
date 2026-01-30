import { useNavigate, useParams } from "react-router-dom";
import { getCategoryById, updateCategory } from "../services/categoriesApi";
import { useEffect, useState } from "react";

export default function EditCategory() {
    const navigate = useNavigate();
    const {id} = useParams();
    const [categoryName, setCategoryName] = useState("");

     
      useEffect(() => {
    const fetchCategory = async () => {
      try {
        const res = await getCategoryById(id);
        console.log("Fetched category:", res.data);
        setCategoryName(res.data.category_name);
      } catch (error) {
        console.error("Failed to fetch category", error);
        
      } 
    };

    fetchCategory();
  }, [id]);


    const handleChange =(e) => {
        // setCategoryName(e.target.value);
        setCategoryName(e.target.value);
    }

    const handleSubmit = async(e) => {
        e.preventDefault();
        try {
            // API call to update category would go here
            await updateCategory(id, { category_name : categoryName });
            alert("Category updated successfully!");
            setCategoryName("");
            navigate("/categories");
        }catch (error) {
            console.error(error);
            alert("Failed to update category");
        }
    }
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <form onSubmit={handleSubmit}
        
        className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg border border-gray-100"
      >
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Edit Category</h2>
          <p className="text-sm text-gray-500">
            Update your category name.
          </p>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block mb-1.5 text-sm font-semibold text-gray-700">
              Category Name
            </label>
            <input
              type="text"
              value={categoryName}
              onChange={handleChange}
              className="w-full px-4 py-3 text-gray-700 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-3 px-4 rounded-lg transition duration-200 transform active:scale-[0.98] shadow-md shadow-blue-200"
          >
            Update Category
          </button>
        </div>
      </form>
    </div>
    );
}