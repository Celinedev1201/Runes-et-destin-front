import { Outlet } from "react-router";
import Navbar from "../components/navbar/Navbar";  



export default function PublicLayout() {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main>
        <Outlet />
      </main>
    </div>
  );
}
