import { useState } from "react";
import { createCategory } from "../services/categoriesApi";
import { useNavigate } from "react-router-dom";

export default function CreateCategory() {
  const [categoryName, setCategoryName] = useState("");
  const navigate = useNavigate();

  const handleChange = (e) => {
    setCategoryName(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // API call to create category would go here
      await createCategory({ category_name: categoryName });
      alert("Category created successfully!");
      setCategoryName("");
      navigate("/categories");
    } catch (error) {
      console.error(error);
      alert("Failed to create category");
    }
  };

  // always an array
  return (
   <div className="flex items-center justify-center min-h-screen bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-slate-100 via-white to-slate-200 p-4">
  <form
    onSubmit={handleSubmit}
    className="w-full max-w-md p-10 bg-white/80 backdrop-blur-xl rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-white/20 relative overflow-hidden"
  >
    {/* Decorative background element */}
    <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-50 rounded-full blur-3xl" />

    <div className="relative mb-10 text-center">
      <div className="inline-flex items-center justify-center w-12 h-12 mb-4 bg-indigo-600 rounded-2xl shadow-lg shadow-indigo-200">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
        </svg>
      </div>
      <h2 className="text-3xl font-extrabold text-slate-900 tracking-tight">New Category</h2>
      <p className="mt-2 text-slate-700 font-medium">
        Structure your collection with a name.
      </p>
    </div>

    <div className="space-y-6 relative">
      <div>
        <label className="block mb-2 text-xs font-bold uppercase tracking-widest text-slate-700 ml-1">
          Category Identity
        </label>
        <input
          type="text"
          value={categoryName}
          onChange={handleChange}
          className="w-full px-5 py-4 text-slate-700 bg-slate-50/50 border-2 border-slate-300 rounded-2xl focus:outline-none focus:ring-4 focus:ring-indigo-500/10 focus:border-indigo-500 focus:bg-white transition-all duration-300 placeholder:text-slate-600"
          placeholder="fill here..."
          required
        />
      </div>

      <div className="pt-2 space-y-4">
        <button
          type="submit"
          className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-4 px-4 rounded-2xl transition-all duration-300 transform active:scale-[0.97] shadow-xl shadow-slate-200 flex items-center justify-center gap-2 group"
        >
          Create Category
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 opacity-50 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </button>
        
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="w-full py-2 text-sm text-slate-700 hover:text-slate-600 font-semibold transition-colors flex items-center justify-center gap-1"
        >
          Nevermind, go back
        </button>
      </div>
    </div>
  </form>
</div>
  );
}
