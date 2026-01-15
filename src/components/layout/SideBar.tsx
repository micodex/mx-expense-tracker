import { useApp } from "@/context/AppContext";

// icons
import {
  LayoutDashboard,
  ArrowRightLeft,
  ChartPie,
  Settings,
  SwatchBook,
  X,
  Menu,
} from "lucide-react";

import Logo from "@/assets/logo.png";

export default function SideBar() {
  const menuItems = [
    {
      name: "Dashboard",
      icon: LayoutDashboard,
      label: "داشبورد",
    },
    {
      name: "Transactions",
      icon: ArrowRightLeft,
      label: "تراکنش‌ها",
    },
    {
      name: "Categories",
      icon: SwatchBook,
      label: "دسته‌بندی‌ها",
    },
    {
      name: "Analysis",
      icon: ChartPie,
      label: "آنالیز",
    },
    {
      name: "Settings",
      icon: Settings,
      label: "تنظیمات",
    },
  ];
  const {
    activePage,
    setActivePage,
    sidebarOpen,
    toggleSidebar,
    sidebarCollapsed,
    toggleCollapsed,
  } = useApp();
  return (
    <aside
      className={`fixed z-3 top-0 right-0 w-64 h-screen transform md:translate-x-0 transition-all shadow-md bg-white/70 dark:bg-stone-950/70 backdrop-blur-lg
        ${sidebarOpen ? "translate-x-0" : "translate-x-full"} 
        ${sidebarCollapsed ? "md:w-16" : "md:w-64"} `}
    >
      <div
        className={`h-18 px-6 flex items-center justify-between border-gray-200 dark:border-gray-700 border-b ${
          sidebarCollapsed ? "md:justify-center" : ""
        }`}
      >
        <div
          className={`relative ${
            sidebarCollapsed ? "md:hidden" : "md:visible"
          }`}
        >
          <img className="block w-22" src={Logo} alt="logo" />
        </div>
        <button
          className="p-2 rounded-sm md:hidden hover:bg-gray-100 active:bg-gray-200"
          onClick={() => toggleSidebar()}
        >
          <X />
        </button>
        <button
          className="p-2 rounded-sm hidden md:block hover:bg-gray-100 dark:hover:bg-blue-900 active:bg-gray-200"
          onClick={() => toggleCollapsed()}
        >
          {sidebarCollapsed ? <Menu /> : <X />}
        </button>
      </div>

      <nav className="px-2 py-6">
        <ul>
          {menuItems.map(({ name, label, icon: Icon }) => (
            <li key={name}>
              <button
                onClick={() => setActivePage(name)}
                className={`
                  w-full px-4 py-2 rounded-md flex items-center gap-4
                  transition duration-60 text-gray-800 dark:text-gray-200 cursor-pointer
                  ${
                    activePage === name
                      ? "bg-blue-500 dark:bg-blue-800 text-white  dark:text-white"
                      : ""
                  }
                  hover:bg-gray-200 dark:hover:bg-indigo-950 hover:text-gray-800
                `}
              >
                <Icon size={22} />
                <span
                  className={`${sidebarCollapsed ? "md:hidden" : "md:visible"}`}
                >
                  {label}
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
