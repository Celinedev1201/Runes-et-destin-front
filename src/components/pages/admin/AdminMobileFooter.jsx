import { NavLink } from "react-router";

export default function AdminMobileFooter() {
  return (
    <footer className="fixed bottom-0 left-0 right-0 z-50 border-t border-[#EFBB6F]/20 bg-[#050B18] p-3 lg:hidden">
      <nav className="flex justify-around">
        <NavLink
          to="/admin"
          end
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm transition ${
              isActive
                ? "border border-[#EFBB6F]/40 bg-[#EFBB6F]/15 text-[#EFBB6F]"
                : "text-white/80 hover:text-[#EFBB6F]"
            }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/admin/users"
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm transition ${
              isActive
                ? "border border-[#EFBB6F]/40 bg-[#EFBB6F]/15 text-[#EFBB6F]"
                : "text-white/80 hover:text-[#EFBB6F]"
            }`
          }
        >
          Utilisateurs
        </NavLink>

        <NavLink
          to="/admin/runes"
          className={({ isActive }) =>
            `rounded-lg px-3 py-2 text-sm transition ${
              isActive
                ? "border border-[#EFBB6F]/40 bg-[#EFBB6F]/15 text-[#EFBB6F]"
                : "text-white/80 hover:text-[#EFBB6F]"
            }`
          }
        >
          Runes
        </NavLink>
      </nav>
    </footer>
  );
}
