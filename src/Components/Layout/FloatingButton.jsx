import React, { useState } from "react";
import { flattenSidebarItems } from "../utils/navigationConfig";

const quickLinks = flattenSidebarItems().filter((item) =>
  ["student-register", "stock-product", "employee-register", "reports-finance"].includes(item.id)
);

function FloatingButton({ onNavigate }) {
  const [isOpen, setIsOpen] = useState(false);

  const toggle = () => setIsOpen((prev) => !prev);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div
        className={`flex flex-col items-end gap-2 transition-all ${
          isOpen ? "opacity-100 scale-100" : "pointer-events-none opacity-0 scale-95"
        }`}
      >
        {quickLinks.map((link) => (
          <button
            key={link.id}
            onClick={() => {
              onNavigate(link.path);
              setIsOpen(false);
            }}
            className="whitespace-nowrap rounded-full bg-slate-900/90 px-4 py-2 text-sm font-medium text-white shadow-lg transition hover:bg-slate-800 dark:bg-slate-700/90 dark:hover:bg-slate-600"
          >
            {link.label}
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={toggle}
        className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg transition hover:bg-blue-500 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:focus:ring-blue-900"
        aria-label="Quick actions"
      >
        <svg
          className={`h-5 w-5 transition-transform ${isOpen ? "rotate-45" : ""}`}
          viewBox="0 0 18 18"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 1v16M1 9h16" />
        </svg>
      </button>
    </div>
  );
}

export default FloatingButton;
