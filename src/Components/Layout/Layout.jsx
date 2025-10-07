import React, { useEffect, useMemo, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import DashboardContent from "./DashboardContent";
import FloatingButton from "./FloatingButton";
import { topNavigation, findActiveNavigation } from "../utils/navigationConfig";
import { useAuth } from "../utils/authContext.jsx";

const STORAGE_KEY = "learnfast-theme";

function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [{ menu: activeMenu, item: activeItem }, setActiveNav] = useState(() =>
    findActiveNavigation(location.pathname)
  );
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => {
    const stored = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (stored) {
      return stored === "dark";
    }
    if (typeof window !== "undefined") {
      return window.matchMedia("(prefers-color-scheme: dark)").matches;
    }
    return false;
  });

  useEffect(() => {
    setActiveNav(findActiveNavigation(location.pathname));
  }, [location.pathname]);

  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add("dark");
      localStorage.setItem(STORAGE_KEY, "dark");
    } else {
      root.classList.remove("dark");
      localStorage.setItem(STORAGE_KEY, "light");
    }
  }, [darkMode]);

  const sidebarItems = useMemo(() => activeMenu.sidebar, [activeMenu]);

  const handleTopMenuSelect = (menuId) => {
    const menu = topNavigation.find((entry) => entry.id === menuId);
    if (menu) {
      navigate(menu.defaultPath, { replace: false });
    }
  };

  const handleSidebarSelect = (path) => {
    navigate(path, { replace: false });
    setIsSidebarOpen(false);
  };

  const toggleSidebar = () => setIsSidebarOpen((prev) => !prev);

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 transition-colors duration-300 dark:bg-slate-950 dark:text-slate-100">
      <Navbar
        menus={topNavigation}
        activeMenuId={activeMenu.id}
        onMenuSelect={handleTopMenuSelect}
        onToggleSidebar={toggleSidebar}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((previous) => !previous)}
        onLogout={handleLogout}
      />

      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        items={sidebarItems}
        activePath={activeItem.path}
        onSelect={handleSidebarSelect}
        activeMenuLabel={activeMenu.label}
      />

      <main className="pt-20 sm:pl-60 transition-all duration-300">
        <DashboardContent
          menuLabel={activeMenu.label}
          activeItemLabel={activeItem.label}
          description={activeItem.description}
        >
          <Outlet />
        </DashboardContent>
      </main>

      <FloatingButton onNavigate={handleSidebarSelect} />
    </div>
  );
}

export default Layout;
