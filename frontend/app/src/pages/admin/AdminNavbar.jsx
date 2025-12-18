import { Link, useLocation } from "react-router-dom";

const AdminNavbar = () => {
  const location = useLocation();

  const linkClass = (path) =>
    `px-4 py-2 rounded-md text-sm font-medium ${
      location.pathname === path
        ? "bg-blue-600 text-white"
        : "text-gray-700 hover:bg-gray-100"
    }`;

  return (
    <nav className="bg-white shadow-sm px-6 py-3 flex items-center justify-between">
      <h1 className="text-lg font-bold text-gray-800">Admin Panel</h1>

      <div className="flex gap-3">
        <Link to="/admin/dashboard" className={linkClass("/admin/dashboard")}>
          Dashboard
        </Link>

        <Link
          to="/admin/create-issue"
          className={linkClass("/admin/create-issue")}
        >
          Create Issue
        </Link>

        <Link to="/admin/issues" className={linkClass("/admin/create-issue")}>
          Change status/severity
        </Link>
      </div>
    </nav>
  );
};

export default AdminNavbar;
