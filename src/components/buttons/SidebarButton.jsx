import { NavLink } from "react-router";

export default function SidebarButton({ to, icon, children }) {
  return (
    <NavLink
      to={to}
      end={to === "/admin"}
      className={({ isActive }) =>
        `flex items-center gap-4 rounded-lg px-4 py-3 text-sm transition ${
          isActive
            ? "border border-[#EFBB6F]/40 bg-[#EFBB6F]/15 text-[#EFBB6F]"
            : "text-white/80 hover:bg-white/5 hover:text-[#EFBB6F]"
        }`
      }
    >
      <span className="w-5 text-lg">{icon}</span>
      <span>{children}</span>
    </NavLink>
  );
}
