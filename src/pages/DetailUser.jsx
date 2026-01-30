import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById } from "../services/users";

export default function DetailUser() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchUserDetails = async () => {
      try {
        const res = await getUserById(id);
        setUser(res); //matches the returned shape in users.js
      } catch (error) {
        console.error("Failed to fetch user details", error);
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    fetchUserDetails();
  }, [id]);

  if (loading) {
    return <p className="flex items-center justify-center h-screen">Loading...</p>;
  }

  if (!user) {
    return <p className="text-center mt-10 text-red-500">User not found</p>;
  }

  return (
   <div className="max-w-xl mx-auto mt-16 bg-white border border-gray-100 rounded-2xl shadow-2xl overflow-hidden">
  {/* Header with an accent bar */}
  <div className="h-2  from-indigo-500 via-purple-500 to-pink-500" />
  
  <div className="p-8">
    <div className="flex justify-between items-center mb-8">
      <h2 className="text-3xl font-bold text-gray-800 tracking-tight">User Details</h2>
      <span className="text-xs font-mono text-gray-400 bg-gray-50 px-2 py-1 rounded">
        REF: {user.id}
      </span>
    </div>

    <div className="grid grid-cols-1 gap-6">
      {/* Name and Email Section */}
      <div className="flex flex-col space-y-1">
        <label className="text-xs font-uppercase tracking-wider text-gray-500 font-bold uppercase">Full Name</label>
        <p className="text-lg font-semibold text-gray-900">{user.name}</p>
      </div>

      <div className="flex flex-col space-y-1">
        <label className="text-xs font-uppercase tracking-wider text-gray-500 font-bold uppercase">Email Address</label>
        <p className="text-lg text-indigo-600 font-medium">{user.email}</p>
      </div>

      <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
        <div>
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Access Level</label>
          <span className="mt-1 inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-indigo-100 text-indigo-700">
            {user.role}
          </span>
        </div>
        <div className="text-right">
          <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider">Member Since</label>
          <p className="text-sm font-medium text-gray-700">
            {new Date(user.created_at).toLocaleDateString(undefined, { year: 'numeric', month: 'long', day: 'numeric' })}
          </p>
        </div>
      </div>
    </div>

    {/* Action Footer */}
    <div className="flex justify-end mt-10">
      <button
        onClick={() => navigate(-1)}
        className="group flex items-center gap-2 px-6 py-2.5 bg-gray-900 text-white rounded-lg transition-all hover:bg-black hover:shadow-lg active:scale-95"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 transition-transform group-hover:-translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        Go Back
      </button>
    </div>
  </div>
</div>
  );
}
