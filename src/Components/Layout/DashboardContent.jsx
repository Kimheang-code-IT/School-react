import React from "react";

function DashboardContent({ menuLabel, activeItemLabel, description, children }) {
  return (
    <section className="min-h-[calc(100vh-80px)] bg-slate-50/70 pb-10 pt-4 transition-colors duration-300 dark:bg-slate-950/70">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <header className="mb-6">
          <p className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {menuLabel}
          </p>
          <h1 className="mt-1 text-2xl font-semibold text-slate-900 dark:text-white">
            {activeItemLabel}
          </h1>
          {description ? (
            <p className="mt-2 max-w-3xl text-sm text-slate-500 dark:text-slate-400">
              {description}
            </p>
          ) : null}
        </header>
        <div className="space-y-8">{children}</div>
      </div>
    </section>
  );
}

export default DashboardContent;
