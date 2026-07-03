import { Outlet } from "react-router";
import Navbar from "../components/navbar/Navbar";
import Sidebar from "../components/pages/admin/Sidebar";
import AdminMobileFooter from "../components/pages/admin/AdminMobileFooter";

export default function AdminLayout() {
  return (
    <main className="min-h-screen bg-[#070F24] text-white">
      <Navbar />

      <div id="contenu-principal" tabIndex="-1" className="flex min-h-screen pt-16">
        <Sidebar />

        <section className="flex-1 overflow-x-hidden px-4 py-8 pb-28 md:px-8 lg:px-12 lg:pb-8">
          <Outlet />
        </section>
      </div>

      <AdminMobileFooter />
    </main>
  );
}
