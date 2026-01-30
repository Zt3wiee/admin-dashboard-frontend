import { useEffect, useState } from "react";
import { deleteUser, getUsers } from "../services/users";
import { Link } from "react-router-dom";

export default function Users() {
  const [users, setusers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const respone = await getUsers();
        setusers(respone);
      } catch (err) {
        setError("Failed to load users.");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  //delete user
  const handleDelete = async (id) => {
    try {
      await deleteUser(id);
      setusers(users.filter((user) => user.id !== id));
    } catch (err) {
      console.log("Error deleting user:", err);
      alert("Failed to delete user. Please try again.");
    }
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

  if (users.length === 0) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">
          User Directory
        </h1>
        <div className="bg-white p-6 rounded-lg shadow-md border border-gray-100">
          <p className="text-gray-500 text-center py-4">
            No users found. Start adding users here!
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-4xl font-extrabold text-gray-900">
          👥 User Directory
        </h1>
        {/* Example: Add a button for actions */}
        <Link
          to="/createuser"
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-4 rounded-lg shadow-md transition duration-150"
        >
          + Add New User
        </Link>
      </div>

      <div className="bg-white shadow-xl rounded-xl overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          {/* Table Header */}
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Name
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Email
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                role
              </th>
              <th className="px-6 py-3">
                {/* Empty column for action buttons */}
              </th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="bg-white divide-y divide-gray-200">
            {users.map((user) => (
              <tr
                key={user.id}
                className="hover:bg-indigo-50 transition duration-100"
              >
                {/* User Name and initial/avatar */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-indigo-100 text-indigo-800 rounded-full flex items-center justify-center font-bold text-lg">
                      {/* Placeholder for Initial, assuming user.name exists */}
                      {user.name ? user.name.charAt(0) : "?"}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {user.name}
                      </div>
                    </div>
                  </div>
                </td>

                {/* User Email */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm text-gray-500">{user.email}</div>
                </td>

                {/* Status Badge (Example: assuming a property like user.isActive exists) */}
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="px-2 inline-flex text-xs leading-5 font-semibold">
                    {user.role}
                  </span>
                </td>

                {/* Actions */}
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <Link
                    to={`/detailuser/${user.id}`}
                    className="text-indigo-600 hover:text-indigo-900 mr-4"
                  >
                    View
                  </Link>
                  <button
                    onClick={() => handleDelete(user.id)}
                    className="text-red-600 hover:text-red-900"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p className="text-sm text-gray-500 mt-6 text-center">
        Displaying {users.length} users in the system.
      </p>
    </div>
  );
}
