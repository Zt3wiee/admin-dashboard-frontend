// import { StrictMode } from "react";
// import { createRoot } from "react-dom/client";
// import App from "./App.jsx";
// import "./index.css";
// import {BrowserRouter,createBrowserRouter,Route,RouterProvider, Routes,} from "react-router-dom";
// import AdminLayout from "./components/AdminLayout.jsx";
// import Mainlayout from "./layout/MainLayout.jsx";
// import Products from "./pages/Products.jsx";
// import Users from "./pages/Users.jsx";
// import Dashboard from "./pages/Dashboard.jsx";

// import Categories from "./pages/Categories.jsx";
// import CreateProduct from "./pages/CreateProduct.jsx";

// const router = createBrowserRouter([
//   {
//     path: "/",
//     element: <Mainlayout />,
//     children: [
//       {
//         path: "/",
//         element: <Dashboard />,
//       },
//       {
//         path: "/Products",
//         element: <Products />,
//       },
//       {
//         path: "/createproduct",
//         element: <CreateProduct/>,
//       },
//       {
//         path: "/users",
//         element: <Users />,
//       },

//       {
//         path: "/categories",
//         element: <Categories/>,
//       },
//     ],
//   },
// ]);

// createRoot(document.getElementById("root")).render(
//   <StrictMode>
//     <RouterProvider router={router} />
//   </StrictMode>
// );





import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter,RouterProvider} from "react-router-dom";
import Mainlayout from "./layout/MainLayout.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import Products from "./pages/Products.jsx";
import Users from "./pages/Users.jsx";
import Categories from "./pages/Categories.jsx";
import CreateProduct from "./pages/CreateProduct.jsx";
import Login from "./pages/Login.jsx";
import "./index.css";
import ProtectedRoute from "./routes/protectedRoute.jsx";
import EditProduct from "./pages/EditProduct.jsx";
import CreateCategory from "./pages/CreateCategory.jsx";
import EditCategory from "./pages/EditCategory.jsx";
import CreateUser from "./pages/CreateUser.jsx";
import DetailUser from "./pages/DetailUser.jsx";


const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/",
        element: <Mainlayout />,
        children: [
          { index: true, element: <Dashboard /> },
          { path: "products", element: <Products /> },
          { path: "createproduct", element: <CreateProduct /> },
          { path: "users", element: <Users /> },
          { path: "categories", element: <Categories /> },
          { path: "editproduct/:id", element: <EditProduct /> },
          { path: "createcategory", element: <CreateCategory /> },
          { path: "editcategory/:id", element: <EditCategory /> },
          { path: "createuser", element: <CreateUser /> },
          { path: "detailuser/:id", element: <DetailUser/>},
        ],
      },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>
);
