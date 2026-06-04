import { useApp } from "@/context/AppContext";

const Footer = () => {
  const { sidebarCollapsed } = useApp();
  return (
    <div
      className={`${sidebarCollapsed ? "md:mr-16" : "md:mr-64"}
    dark:bg-gray-900 bg-gray-200 transition-all font-mono`}
    >
      <div className="py-20 text-center text-gray-800 dark:text-gray-200">
        <h4 className="text-md">Coded with coffie by Milad</h4>
        <p className="text-sm opacity-90">mx expense tracker v1.2.0</p>
      </div>
    </div>
  );
};

export default Footer;
