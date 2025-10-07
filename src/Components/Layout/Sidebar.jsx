import React from "react";
import { flattenSidebarItems } from "../utils/navigationConfig";

const shortcuts = flattenSidebarItems().slice(0, 6);

function Sidebar({ isOpen, onClose, items, activePath, onSelect, activeMenuLabel }) {
  return (
    <>
      {/* Background overlay (for mobile) */}
      <div
        className={`fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-sm transition-opacity duration-200 sm:hidden ${
          isOpen ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
        onClick={onClose}
      ></div>

      {/* Sidebar panel */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 transform border-r border-slate-200 bg-white transition-transform duration-300 ease-in-out dark:border-slate-800 dark:bg-slate-900 sm:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full sm:translate-x-0"
        }`}
        aria-label="Sidebar navigation"
      >
        <div className="flex h-full flex-col overflow-y-auto px-4 py-6">
          {/* 🔹 LOGO SECTION */}
          <div className="flex items-center justify-center mb-6">
            <img
              src="/logo.png"
              alt="App Logo"
              className="w-12 h-12 rounded-full border border-slate-200 dark:border-slate-700"
            />
          </div>

          {/* 🔹 MODULE HEADER */}
          <div className="mb-6 text-center">
            <p className="text-xs uppercase tracking-wide text-slate-400 dark:text-slate-500">
              Module
            </p>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
              {activeMenuLabel}
            </h2>
          </div>

          {/* 🔹 NAVIGATION ITEMS */}
          <nav className="space-y-1" aria-label="Module sections">
            {items.map((item) => {
              const isActive = activePath === item.path;
              return (
                <button
                  key={item.id}
                  onClick={() => onSelect(item.path)}
                  className={`w-full rounded-lg px-3 py-2 text-left transition focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isActive
                      ? "bg-blue-500/10 text-blue-600 dark:bg-blue-400/10 dark:text-blue-300"
                      : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
                  }`}
                >
                  <p className="text-sm font-medium">{item.label}</p>
                  <p className="text-xs text-slate-400 dark:text-slate-500">{item.description}</p>
                </button>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
