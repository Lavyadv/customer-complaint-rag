import { NavLink } from "react-router-dom";
import Logo from "@/components/common/Logo";
import {
  LayoutDashboard,
  FileText,
  History,
  BarChart3,
  BookOpen,
  User,
  Settings,
} from "lucide-react";

const menu = [
  {
    title: "Dashboard",
    icon: LayoutDashboard,
    path: "/",
  },
  {
    title: "Complaint",
    icon: FileText,
    path: "/complaint",
  },
  {
    title: "History",
    icon: History,
    path: "/history",
  },
  {
    title: "Analytics",
    icon: BarChart3,
    path: "/analytics",
  },
  {
    title: "Knowledge Base",
    icon: BookOpen,
    path: "/knowledge-base",
  },
];

const bottomMenu = [
  {
    title: "Profile",
    icon: User,
    path: "/profile",
  },
  {
    title: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden w-72 border-r border-slate-200 bg-white lg:flex lg:flex-col">
      <div className="border-b border-slate-200 p-6">
        <Logo />
      </div>

      <nav className="flex-1 space-y-2 p-4">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-indigo-50 text-indigo-600"
                    : "text-slate-600 hover:bg-slate-100"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              {item.title}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-200 p-4">
        {bottomMenu.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100"
            >
              <Icon className="h-5 w-5" />
              {item.title}
            </NavLink>
          );
        })}

        <div className="mt-6 rounded-xl bg-slate-100 p-4">
          <p className="font-semibold text-slate-800">
            Lav Yadav
          </p>

          <p className="text-sm text-slate-500">
            Administrator
          </p>
        </div>
      </div>
    </aside>
  );
}