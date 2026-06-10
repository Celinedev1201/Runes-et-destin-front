import { Outlet } from "react-router";
import Navbar from "../components/navbar/Navbar";
import HomeFooter from "../components/pages/home/HomeFooter";

export default function PublicLayout() {
  return (
    <div className="flex min-h-screen flex-col bg-[#070F24]">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <HomeFooter />
    </div>
  );
}
