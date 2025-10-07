import React from "react";

const accentStyles = {
  blue: "from-blue-500/10 via-blue-500/5 to-blue-500/0 text-blue-600 dark:text-blue-300",
  emerald: "from-emerald-500/10 via-emerald-500/5 to-emerald-500/0 text-emerald-600 dark:text-emerald-300",
  amber: "from-amber-500/10 via-amber-500/5 to-amber-500/0 text-amber-600 dark:text-amber-300",
  rose: "from-rose-500/10 via-rose-500/5 to-rose-500/0 text-rose-600 dark:text-rose-300",
  indigo: "from-indigo-500/10 via-indigo-500/5 to-indigo-500/0 text-indigo-600 dark:text-indigo-300",
};

function SummaryCard({
  title,
  value,
  icon = null,
  change = null,
  changeLabel = "vs last month",
  accent = "blue",
}) {
  const accentClass = accentStyles[accent] || accentStyles.blue;

  return (
    <article className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
      <div className={`absolute inset-0 -z-10 bg-gradient-to-br ${accentClass}`} aria-hidden />
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{title}</p>
          <p className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 dark:text-white">
            {value}
          </p>
        </div>
        {icon ? (
          <div className="rounded-xl bg-white/70 p-3 text-slate-600 shadow ring-1 ring-white/50 dark:bg-slate-900/60 dark:text-slate-200 dark:ring-slate-800/60">
            {icon}
          </div>
        ) : null}
      </div>
      {change !== null ? (
        <p className="mt-4 flex items-center gap-2 text-xs font-medium text-slate-500 dark:text-slate-400">
          <span
            className={`inline-flex items-center rounded-full px-2 py-0.5 text-xs font-semibold ${
              change.startsWith("-")
                ? "bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300"
                : "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300"
            }`}
          >
            {change}
          </span>
          {changeLabel}
        </p>
      ) : null}
    </article>
  );
}

export default SummaryCard;
