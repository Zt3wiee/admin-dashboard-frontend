import { Outlet } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";

export default function Mainlayout() {
  return (
    <div className="grid grid-cols-[16rem_1fr] min-h-screen">
      {/* Sidebar */}
      <AdminLayout />

      {/* Main content */}
      <main className="bg-gray-50 p-6">
        <Outlet /> {/* THIS is required to render /products */}
      </main>
    </div>
  );
}
