import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { logout } from "../auth/auth";
import { getUserById } from "../services/users";


// Tailwind CSS is assumed to be configured in your project

const AdminLayout = ({ isMenuOpen, setIsMenuOpen }) => {



  
const [user, setUser] = useState(null);
useEffect(() => {

  const fetchUser = async () => {
    try {
      const data = await getUserById(1); // Fetch user with ID 1
      setUser(data);
      console.log(data);
    } catch (err) {
      console.log(err);
    }
  };

  fetchUser();
}, []);

  



const navigate = useNavigate();
const handleLogout = ()=>{
  logout();
  navigate("/login");
}


  // --- UPDATED NAVIGATION LINKS ---
  const navigation = [
    {
      href: "/",
      name: "Dashboard", // Changed from Overview to Dashboard
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25h-2.25a2.25 2.25 0 01-2.25-2.25v-2.25zM3.75 15.75a2.25 2.25 0 012.25-2.25h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25v-2.25z"
          />
        </svg>
      ),
    },
    {
      href: "/categories",
      name: "Categoties",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 10.5V6a3.75 3.75 0 10-7.5 0v4.5m11.356-1.5zM12 10.5h.008v.008H12z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3.75 10.5h16.5a2.25 2.25 0 012.25 2.25v1.037M19.5 20.25H4.5A2.25 2.25 0 012.25 18V6a2.25 2.25 0 012.25-2.25h15A2.25 2.25 0 0121.75 6v6.75M12 17.25h.008v.008H12v-.008z"
          />
        </svg>
      ),
    },
    {
      href: "/products",
      name: "Products",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M21 7.5l-2.25-1.314M21 7.5v2.25m0-2.25l-2.25-1.314M3 7.5l2.25-1.314M3 7.5v2.25m0-2.25l2.25-1.314M15 14.25v2.25m-4.5-4.5v2.25m-4.5-4.5v2.25"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M4.5 9.75v2.25h2.25M17.25 9.75v2.25h2.25M12 17.25v2.25h2.25M12 17.25v2.25h-2.25M4.5 14.25h2.25M17.25 14.25h2.25M9.75 12.75v2.25M14.25 12.75v2.25M12 12.75h.008v.008H12z"
          />
        </svg>
      ),
    },
    {
      href: "/users",
      name: "Users",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M18 18.72a3.75 3.75 0 00.41-1.88c0-1.83.65-3.375 1.76-4.525a1.125 1.125 0 00-.73-1.89h-1.505a1.125 1.125 0 00-.81.33c-.9.96-2.13 1.5-3.48 1.5-1.35 0-2.58-.54-3.48-1.5a1.125 1.125 0 00-.81-.33H4.55a1.125 1.125 0 00-.73 1.89c1.11 1.15 1.76 2.695 1.76 4.525 0 .69.11 1.35.31 1.95m7.5 1.33a8.963 8.963 0 01-1.31.14c-.65 0-1.28-.06-1.88-.19m0 0a2.25 2.25 0 100-4.5 2.25 2.25 0 000 4.5zm-3.35-.41a4.5 4.5 0 00-6.75 0"
          />
        </svg>
      ),
    },
    // You can add more core links here, e.g., 'Analytics'
  ];

  // Utility/Footer Navigation Links (kept minimal)
  const navsFooter = [
    {
      href: "/settings",
      name: "Settings",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M9.594 3.94c.09-.542.56-.94 1.11-.94h2.593c.55 0 1.02.398 1.11.94l.213 1.281c.063.374.313.686.645.87.074.04.147.083.22.127.324.196.72.257 1.075.124l1.217-.456a1.125 1.125 0 011.37.49l1.296 2.247a1.125 1.125 0 01-.26 1.431l-1.003.827c-.293.24-.438.613-.431.992a6.759 6.759 0 010 .255c-.007.378.138.75.43.99l1.005.828c.424.35.534.954.26 1.43l-1.298 2.247a1.125 1.125 0 01-1.369.491l-1.217-.456c-.355-.133-.75-.072-1.076.124a6.57 6.57 0 01-.22.128c-.331.183-.581.495-.644.869l-.213 1.28c-.09.543-.56.941-1.11.941h-2.594c-.55 0-1.02-.398-1.11-.94l-.213-1.281c-.062-.374-.312-.686-.644-.87a6.52 6.52 0 01-.22-.127c-.325-.196-.72-.257-1.076-.124l-1.217.456a1.125 1.125 0 01-1.369-.49l-1.297-2.247a1.125 1.125 0 01.26-1.431l1.004-.827c.292-.24.437-.613.43-.992a6.932 6.932 0 010-.255c.007-.378-.138-.75-.43-.99l-1.004-.828a1.125 1.125 0 01-.26-1.43l1.297-2.247a1.125 1.125 0 011.37-.491l1.216.456c.356.133.751.072 1.076-.124.072-.044.146-.087.22-.128.332-.183.582-.495.644-.869l.214-1.281z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
          />
        </svg>
      ),
    },
    {
      href: "/logout",
      name: "Logout",
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={1.5}
          stroke="currentColor"
          className="w-5 h-5"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 9V5.25A2.25 2.25 0 0013.5 3h-6a2.25 2.25 0 00-2.25 2.25v13.5A2.25 2.25 0 007.5 21h6a2.25 2.25 0 002.25-2.25V15m3 0l3-3m0 0l-3-3m3 3H9"
          />
        </svg>
      ),
    },
  ];

  // Apply the correct classes based on the menu state
  const sidebarClasses = `w-full h-full border-r bg-white space-y-8 z-20 
        md:w-64 md:translate-x-0 
        transition-transform duration-300 ease-in-out
        ${isMenuOpen ? "translate-x-0" : "-translate-x-full"}`;

  return (
    <>
      {/* Mobile overlay */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-gray-900 bg-opacity-50 z-10 md:hidden"
          onClick={() => setIsMenuOpen(false)}
        ></div>
      )}

      <nav className={sidebarClasses}>
        <div className="flex flex-col h-full">
          {/* Logo/Branding Section */}
          {/* <div className='h-20 flex items-center px-6'>
                        <a href='javascript:void(0)' className='flex-none'>
                            <img src="https://floatui.com/logo.svg" width={140} alt="Logo" className="mx-auto" />
                        </a>
                    </div> */}
          <div className="h-20 flex items-center px-6">
            <Link
              to="/"
              className="flex-none text-xl font-bold text-indigo-600"
            >
              Admin Panel
            </Link>
          </div>



          <div className="flex-1 flex flex-col h-full overflow-y-auto">
            {/* Primary Navigation Links (Orders, Products, Users) */}
            <ul className="px-4 text-sm font-medium flex-1">
              {navigation.map((item, idx) => (
                <li key={idx} className="mt-1">
                  <Link
                    to={item.href}
                    className="flex items-center gap-x-3 text-gray-600 p-3 rounded-lg hover:bg-indigo-50 hover:text-indigo-600 active:bg-indigo-100 duration-150"
                  >
                    <div className="text-gray-500 hover:text-indigo-600 transition-colors duration-150">
                      {item.icon}
                    </div>
                    {item.name}
                  </Link>
                </li>
              ))}
            </ul>

            {/* Footer/Utility Links & User Profile (Settings, Logout) */}
            <div>
             <ul className="px-4 pb-4 text-sm font-medium border-t pt-4">
  {navsFooter.map((item, idx) => (
    <li key={idx} className="mt-1">
      {item.name === "Logout" ? (
        <button
          onClick={handleLogout}
          className="w-full flex items-center gap-x-3 text-gray-600 p-3 rounded-lg duration-150 
                     hover:bg-red-50 hover:text-red-600 active:bg-red-100"
        >
          <div className="text-gray-500 hover:text-red-600">
            {item.icon}
          </div>
          {item.name}
        </button>
      ) : (
        <Link
          to={item.href}
          className="flex items-center gap-x-3 text-gray-600 p-3 rounded-lg duration-150 
                     hover:bg-indigo-50 hover:text-indigo-600 active:bg-indigo-100"
        >
          <div className="text-gray-500 hover:text-indigo-600">
            {item.icon}
          </div>
          {item.name}
        </Link>
      )}
    </li>
  ))}
</ul>
              {/* User Profile Footer */}
              <div className="py-4 px-4 border-t ">
                <div className="flex items-center gap-x-3">
                  <img
                    src="https://i.pinimg.com/736x/70/48/fe/7048fe720623e511ae117c132f205937.jpg"
                    alt="User Avatar"
                    className="w-10 h-10 rounded-full object-cover"
                  />
                  <div>
                    <span className="block text-gray-800 text-sm font-semibold">
                     
                     {user?.name} 

                    </span>
                    <span
                      
                      className="block mt-px text-gray-500 hover:text-indigo-600 text-xs transition-colors"
                    >
                      {user?.email}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default AdminLayout;
