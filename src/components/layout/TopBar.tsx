import { Menu, Moon, User } from "lucide-react";
import { useApp } from "@/context/AppContext";

export default function TopBar() {
  const { toggleSidebar, toggleTheme, sidebarCollapsed } = useApp();

  return (
    <header
      className={`${
        sidebarCollapsed ? "md:pr-24" : "md:pr-70"
      } z-2 fixed top-0 right-0 left-0 px-2 md:px-6 h-18 border-b border-gray-200 dark:border-gray-700 dark:bg-indigo-950 shadow transition-all flex items-center justify-between bg-white/50 backdrop-blur-lg `}
    >
      <div className="flex items-center gap-2">
        <button
          className="md:hidden p-2 rounded-md hover:bg-gray-100 active:bg-gray-200"
          onClick={() => toggleSidebar()}
        >
          <Menu />
        </button>
        <div className="">
          <h1 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
            مدیریت هزینه‌ها
          </h1>
          <span className="text-xs text-gray-600 dark:text-gray-400">
            هزینه‌ها رو به راحتی مدیریت کن
          </span>
        </div>
      </div>
      <div className="flex gap-4">
        <div className="flex items-center gap-2 text-gray-600">
          <span>ورود</span>
          <div className="w-8 flex justify-center items-center bg-gray-200 dark:bg-gray-800 dark:text-gray-400 aspect-square rounded-full">
            <User size={16} />
          </div>
        </div>
        <button
          className="text-gray-600 dark:text-gray-400"
          onClick={toggleTheme}
        >
          <Moon />
        </button>
      </div>
    </header>
  );
}
