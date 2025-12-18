import { Outlet } from "react-router-dom";
import AdminNavbar from "../admin/AdminNavbar";

const AdminLayout = () => {
  return (
    <div className="h-screen flex flex-col overflow-hidden">
      <AdminNavbar />

      <main className="flex-1 overflow-hidden bg-gray-100">
        <Outlet />
      </main>
    </div>
  );
};

export default AdminLayout;
