import { Outlet, Link } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div className="flex min-h-screen">

      <aside className="w-64 bg-gray-900 text-white p-5 space-y-3">
        <h1 className="text-xl font-bold">Admin</h1>

        <Link to="/admin">Dashboard</Link>
        <Link to="/admin/gallery">Gallery</Link>
        <Link to="/admin/products">Products</Link>
      </aside>

      <main className="flex-1 p-6 bg-gray-100">
        <Outlet />
      </main>

    </div>
  );
}