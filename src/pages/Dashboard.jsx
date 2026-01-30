import { useEffect, useState } from "react";
import { getCategories } from "../services/categoriesApi";
import { getUsers } from "../services/users";
import { getProducts } from "../services/productApi";

export default function Dashboard() {

 const [products, setProducts] = useState([]); 
 const [categories, setCategories] = useState([]);
 const [users, setUsers] = useState([]);
 const [loading, setLoading] = useState(true);

 

  useEffect(() => {
     const fetchData = async () => {
       try {
         const data = await getProducts(); // fetch from API
         const categories = await getCategories(); // fetch categories
         const users = await getUsers();
         setProducts(data);
         setCategories(categories);
         setUsers(users);
       } catch (err) {
         setError("Failed to load products.");
       }finally {
          setLoading(false);
       }
     };
 
     fetchData();
   }, []);


    if (loading) return (
  <div className="flex items-center justify-center min-h-screen ">
    <div className="flex flex-col items-center p-8 ">
      {/* 1. The Spinner */}
      <div className="w-10 h-10 border-4 border-t-4 border-t-indigo-500 border-gray-200 rounded-full animate-spin"></div>
      
      {/* 2. The Text */}
      <p className="mt-4 text-lg font-medium text-indigo-700">
        Loading Dashboard...
      </p>
      
      {/* Optional: Subtext for a better user experience */}
      <p className="mt-1 text-sm text-gray-500">
        This might take a moment.
      </p>
    </div>
  </div>
);


  return (
    
    <div className="p-6">
      <h1 className="text-3xl font-bold text-gray-800">
        Dashboard
      </h1>

      <p className="text-gray-600 mt-2">
        Welcome back! You are logged in.
      </p>

      {/* Simple cards */}
      
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">
            Products
          </h2>
          <p className="text-2xl font-bold mt-2">{products.length}</p>
        </div>

        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">
            Categories
          </h2>
          <p className="text-2xl font-bold mt-2">{categories.length}</p>
        </div>

        <div className="bg-white shadow rounded-lg p-5">
          <h2 className="text-lg font-semibold text-gray-700">
            Users
          </h2>
          <p className="text-2xl font-bold mt-2">{users.length}</p>
        </div>
      </div>
    </div>
  );
}
