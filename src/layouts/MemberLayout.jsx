import { Outlet } from "react-router";

import Navbar from "../components/navbar/Navbar";
import SidebarMembre from "../components/pages/membre/SidebarMembre";
import MemberMobileFooter from "../components/pages/membre/MemberMobileFooter";

export default function MemberLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070F24]">
      <Navbar />

      <main id="contenu-principal" tabIndex="-1" className="flex min-w-0 flex-1 pt-16 pb-20 text-white lg:pb-0">
        <SidebarMembre />

        <section className="min-w-0 flex-1 px-6 py-8 lg:px-10">
          <Outlet />
        </section>
      </main>

      <MemberMobileFooter />
    </div>
  );
}
