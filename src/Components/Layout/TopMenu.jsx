import React from "react";

function TopMenu({ menus, activeMenuId, onSelect, condensed = false }) {
  return (
    <nav aria-label="Top level modules">
      <ul
        className={`flex flex-wrap justify-center gap-1 text-sm font-medium text-slate-500 dark:text-slate-400 ${
          condensed ? "text-xs" : "text-sm"
        }`}
      >
        {menus.map((item) => {
          const isActive = item.id === activeMenuId;
          return (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                className={`inline-flex items-center gap-10 rounded-2xl border px-2 py-2 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 w-full ${
                  isActive
                    ? "border-blue-500 bg-blue-50 text-blue-600 shadow-sm dark:border-blue-400 dark:bg-blue-500/10 dark:text-blue-300"
                    : "border-transparent hover:border-slate-200 hover:bg-slate-100 hover:text-slate-700 dark:hover:border-slate-700 dark:hover:bg-slate-800 dark:hover:text-slate-200"
                } ${condensed ? "px-3 py-1.5" : ""}`}
              >
                <span>{item.label}</span>
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export default TopMenu;
