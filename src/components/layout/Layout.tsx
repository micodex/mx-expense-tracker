// fixed side bar and nav bar components layout

import { useApp } from "@/context/AppContext";
import SideBar from "./SideBar";
import TopBar from "./TopBar";
import Footer from "./Footer";

export default function Layout({ children }: { children: React.ReactNode }) {
  const { sidebarOpen, toggleSidebar, sidebarCollapsed } = useApp();
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950">
      {/* fixed sidenav */}
      <SideBar />

      {/* overlay */}
      {sidebarOpen && (
        <div
          onClick={() => toggleSidebar()}
          className="z-1 fixed inset-0 bg-gray-900/10  dark:bg-gray-100/10 md:hidden"
        ></div>
      )}

      {/* fixed topbar */}
      <TopBar />

      {/* main content */}
      <div
        className={`p-2 pt-24 pb-24 md:px-6 ransition-all duration-300 overflow-hidden
        ${sidebarCollapsed ? "md:mr-16" : " md:mr-64"}
        `}
      >
        <main className="max-w-7xl mx-auto z-0">{children}</main>
      </div>
      <Footer />
    </div>
  );
}
