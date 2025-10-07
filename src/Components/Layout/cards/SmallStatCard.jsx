import React from "react";

function SmallStatCard({
  title,
  value,
  badge = null,
  trend = null,
  progress = null,
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition hover:shadow-md dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">
            {title}
          </p>
          <p className="mt-1 text-xl font-semibold text-slate-900 dark:text-white">{value}</p>
        </div>
        {badge ? (
          <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-medium text-slate-500 dark:bg-slate-800 dark:text-slate-300">
            {badge}
          </span>
        ) : null}
      </div>

      {progress !== null ? (
        <div className="mt-3">
          <div className="h-2 w-full rounded-full bg-slate-100 dark:bg-slate-800">
            <div
              className="h-2 rounded-full bg-blue-500 transition-all dark:bg-blue-400"
              style={{ width: `${Math.min(Math.max(progress, 0), 100)}%` }}
            ></div>
          </div>
        </div>
      ) : null}

      {trend ? (
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">{trend}</p>
      ) : null}
    </div>
  );
}

export default SmallStatCard;
