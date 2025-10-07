import React from "react";
import TopMenu from "./TopMenu";
import logo from "../assets/logo.svg";

function Navbar({
  menus,
  activeMenuId,
  onMenuSelect,
  onToggleSidebar,
  darkMode,
  onToggleDarkMode,
  onLogout,
}) {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur supports-[backdrop-filter]:bg-white/70 dark:border-slate-800 dark:bg-slate-900/85">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="inline-flex items-center justify-center rounded-md p-2 text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:text-slate-300 dark:hover:bg-slate-800 sm:hidden"
            aria-label="Toggle navigation"
          >
            <svg className="h-5 w-5" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path strokeLinecap="round" d="M3 5h14M3 10h14M3 15h14" />
            </svg>
          </button>
          <div className="flex items-center gap-3">
            <img src={logo} alt="LearnFast" className="h-9 w-9 lg:h-10 lg:w-10" />
            <div className="hidden lg:block">
              <p className="text-sm font-semibold text-slate-900 dark:text-white">LearnFast Office</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">Management Dashboard</p>
            </div>
          </div>
        </div>

        <div className="hidden max-w-xl flex-1 items-center justify-center px-8 lg:flex">
          <TopMenu menus={menus} activeMenuId={activeMenuId} onSelect={onMenuSelect} />
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-slate-200 bg-white px-3 py-1 text-sm text-slate-500 shadow-sm dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 md:flex">
            <svg
              className="h-4 w-4 text-slate-400"
              viewBox="0 0 20 20"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
            >
              <circle cx="9" cy="9" r="5" />
              <path strokeLinecap="round" d="M15 15.5L18 18" />
            </svg>
            <input
              type="search"
              placeholder="Search modules..."
              className="w-32 bg-transparent text-xs outline-none placeholder:text-slate-400 md:w-44"
            />
          </div>

          <button
            type="button"
            onClick={onToggleDarkMode}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Toggle dark mode"
          >
            {darkMode ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" d="M12 2v2M12 20v2M20 12h2M2 12h2M18.36 5.64l1.41-1.41M4.23 19.78l1.41-1.41M5.64 5.64 4.23 4.23M19.78 19.78l-1.42-1.42" />
              </svg>
            )}
          </button>

          <button
            type="button"
            className="relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 transition hover:bg-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
            aria-label="Notifications"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M12 22a2 2 0 0 0 2-2H10a2 2 0 0 0 2 2Z" />
              <path
                strokeLinecap="round"
                d="M18 16v-5a6 6 0 1 0-12 0v5l-1.5 1.5a1 1 0 0 0 .7 1.7h15.6a1 1 0 0 0 .7-1.7Z"
              />
            </svg>
            <span className="absolute -top-0.5 -right-0.5 inline-flex h-2 w-2 rounded-full bg-rose-500"></span>
          </button>

          <button
            type="button"
            className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-full border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-slate-700 dark:bg-slate-900"
            aria-label="User profile"
          >
            <img
              className="h-9 w-9 object-cover"
              src="https://i.pravatar.cc/100?img=48"
              alt="Profile"
            />
          </button>

          <button
            type="button"
            onClick={onLogout}
            className="hidden rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 transition hover:border-rose-400 hover:text-rose-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-rose-400 lg:inline-flex"
          >
            Logout
          </button>
        </div>
      </div>
      <div className="block border-t border-slate-100 px-4 pb-2 pt-1 dark:border-slate-800 lg:hidden">
        <div className="flex items-center justify-between">
          <TopMenu menus={menus} activeMenuId={activeMenuId} onSelect={onMenuSelect} condensed />
          <button
            type="button"
            onClick={onLogout}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500 transition hover:border-rose-400 hover:text-rose-500 dark:border-slate-700 dark:text-slate-300"
          >
            Logout
          </button>
        </div>
      </div>
    </header>
  );
}

export default Navbar;
