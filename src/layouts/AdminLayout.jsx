import { Outlet } from "react-router";
import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/pages/admin/Sidebar";

export default function AdminLayout() {
  return (
    <main className="min-h-screen bg-[#070F24] text-white">
      <Navbar />

      <div className="flex min-h-screen pt-16">
        <Sidebar />

        <section className="flex-1 overflow-x-hidden px-8 py-8 lg:px-12">
          <Outlet />
        </section>
      </div>
    </main>
  );
}
