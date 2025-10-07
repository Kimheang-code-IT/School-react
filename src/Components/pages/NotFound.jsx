import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm dark:border-slate-700 dark:bg-slate-900">
      <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Page not found</h2>
      <p className="mt-2 text-sm text-slate-500 dark:text-slate-400">
        The module or report you are looking for does not exist. Try navigating from the sidebar.
      </p>
      <Link
        to="/"
        className="mt-6 inline-flex items-center rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500"
      >
        Back to dashboard
      </Link>
    </div>
  );
}

export default NotFound;
