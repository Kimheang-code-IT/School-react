import React, { useMemo, useState } from "react";

const DEFAULT_ACTIONS = [
  { id: "insert", label: "Insert", tone: "primary" },
  { id: "update", label: "Update", tone: "slate" },
  { id: "delete", label: "Delete", tone: "danger" },
  { id: "find", label: "Find", tone: "slate" },
];

const toneClasses = {
  primary: "border-blue-500 text-blue-600 hover:bg-blue-500 hover:text-white dark:border-blue-400 dark:text-blue-300 dark:hover:bg-blue-500/20",
  slate: "border-slate-300 text-slate-600 hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-300",
  danger: "border-rose-400 text-rose-500 hover:bg-rose-500 hover:text-white dark:border-rose-400 dark:text-rose-300 dark:hover:bg-rose-500/20",
};

function FormToolbar({ entityName = "records", filterOptions = [], onAction = () => {} }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeFilter, setActiveFilter] = useState(
    filterOptions[0]?.value ?? "all"
  );

  const actions = useMemo(() => DEFAULT_ACTIONS, []);

  const handleAction = (actionId) => {
    onAction(actionId, { searchTerm, filter: activeFilter });
  };

  const handleFilterChange = (event) => {
    const value = event.target.value;
    setActiveFilter(value);
    onAction("filter", { searchTerm, filter: value });
  };

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex w-full flex-col gap-2 md:max-w-sm">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            Find {entityName}
          </label>
          <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm dark:border-slate-700 dark:bg-slate-800">
            <svg className="h-4 w-4 text-slate-400" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="9" cy="9" r="5" />
              <path strokeLinecap="round" d="M15 15.5L18 18" />
            </svg>
            <input
              type="search"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder={`Search ${entityName}`}
              className="flex-1 bg-transparent outline-none"
            />
          </div>
        </div>

        <div className="flex w-full flex-col gap-2 md:max-w-xs">
          <label className="text-xs font-semibold uppercase tracking-wide text-slate-400 dark:text-slate-500">
            Filter
          </label>
          <select
            value={activeFilter}
            onChange={handleFilterChange}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800"
          >
            {(filterOptions.length ? filterOptions : [{ value: "all", label: "All" }]).map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {actions.map((action) => (
            <button
              key={action.id}
              type="button"
              onClick={() => handleAction(action.id)}
              className={`rounded-full border px-4 py-2 text-xs font-semibold transition ${toneClasses[action.tone]}`}
            >
              {action.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default FormToolbar;
