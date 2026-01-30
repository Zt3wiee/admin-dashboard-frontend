import { useEffect, useState } from "react";
import { deleteCetegory, getCategories } from "../services/categoriesApi";
import { Link } from "react-router-dom";

export default function Categories() {
  const [categories, setCategories] = useState([]); // always an array
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
    
   //for deleting category
    const handleDelete = async (id) =>{
       try {
        await deleteCetegory(id);
        setCategories(categories.filter((category) => category.id !== id));

        console.log("Category deleted successfully!");
       }catch (error){
        console.error("Failed to delete category", error);
        alert("Failed to delete category");
       }
    }



  useEffect(() => {
    // fetch categories from API
    const fetchData = async () => {
      try {
        const data = await getCategories();
        setCategories(data);
      } catch (err) {
        setError("Failed to load categories.");
      } finally {
        setLoading(false);
      }    
    };
    fetchData();
  }, []);

  

  // if (loading) return (
  //   <div className="flex items-center justify-center min-h-screen">
  //     <p className=" text-gray-600 text-center">Loading Categories...</p>
  //   </div>
  // )
  if (loading) return (
  <div className="flex items-center justify-center min-h-screen ">
    <div className="flex flex-col items-center p-8 ">
      {/* 1. The Spinner */}
      <div className="w-10 h-10 border-4 border-t-4 border-t-indigo-500 border-gray-200 rounded-full animate-spin"></div>
      
      {/* 2. The Text */}
      <p className="mt-4 text-lg font-medium text-indigo-700">
        Loading Categories...
      </p>
      
      {/* Optional: Subtext for a better user experience */}
      <p className="mt-1 text-sm text-gray-500">
        This might take a moment.
      </p>
    </div>
  </div>
);
   
  if (error) return <p className="p-6 text-red-600">{error}</p>;
  if (categories.length === 0) return <p className="p-6 text-gray-600">No categories found.</p>;
  return (
    <div className="p-8 bg-white shadow-2xl rounded-xl max-w-3xl mx-auto">
  <h1 className="text-3xl font-extrabold text-gray-800 mb-6 border-b pb-3 flex justify-between items-center">
    📚 Product Categories
    {/* Placeholder for an 'Add New' button */}
    <Link to="/createcategory" className="px-4 py-2 text-sm font-semibold text-white bg-green-600 rounded-lg shadow-md hover:bg-green-700 transition duration-150 ease-in-out">
      + Add Category
    </Link>
  </h1>
  
  {/* Header Row for Context */}
  <div className="hidden md:grid grid-cols-5 gap-4 py-3 px-4 text-xs font-semibold uppercase text-gray-500 border-b border-gray-200">
    <div className="col-span-2">Category Name</div>
    <div>Products</div>
    <div className="text-right col-span-2">Actions</div>
  </div>

  <ul className="space-y-3 mt-4">
    {categories.map(category => (
      <li 
        key={category.id} 
        className="grid grid-cols-5 items-center gap-4 p-4 border border-gray-100 rounded-lg shadow-sm hover:shadow-lg hover:border-green-400 transition duration-200 ease-in-out bg-white"
      >
        
        {/* Category Name (Col 1 & 2) - WITH ICON */}
        <div className="col-span-2 flex items-center space-x-3">
          {/* Icon Placeholder (e.g., a Tag or Folder icon) */}
          <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600 ">
            {/* Replace this with an actual Icon component, e.g., <svg>...</svg> */}
            <span className="font-bold text-lg">#</span> 
          </div>
          <span className="font-semibold text-gray-800 truncate">
            {category.category_name}
          </span>
        </div>
        
        {/* Product Count (Col 3) */}
        <div className="text-sm text-gray-600 font-medium">
          {/* Assumes category object has a product_count property */}
          <span className="font-bold text-gray-800">{category.product_count || 0}</span> items
        </div>
        
        {/* Actions (Col 4 & 5) */}
        <div className="text-right space-x-3 col-span-2">
          <Link to={`/editcategory/${category.id}`} className="text-green-500 hover:text-green-700 text-sm font-medium">
            Edit Details
          </Link>
          <button onClick={() => handleDelete(category.id)} className="text-red-500 hover:text-red-700 text-sm font-medium">
            Delete
          </button>
        </div>
      </li>
    ))}
  </ul>
</div>
  );
}
