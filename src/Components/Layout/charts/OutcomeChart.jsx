import React from "react";
import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { name: "Utilities", amount: 4200, budget: 4000 },
  { name: "Salaries", amount: 21500, budget: 21000 },
  { name: "Supplies", amount: 3200, budget: 3500 },
  { name: "Maintenance", amount: 1800, budget: 2000 },
  { name: "Marketing", amount: 2400, budget: 2200 },
];

function OutcomeChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Outcome Breakdown</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">Actual expenses compared to monthly budget</p>
        </div>
        <span className="rounded-full bg-rose-100 px-2 py-1 text-xs font-semibold text-rose-600 dark:bg-rose-500/10 dark:text-rose-300">
          -3.1% variance
        </span>
      </div>
      <ResponsiveContainer width="100%" height={280} className="mt-6">
        <BarChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
          <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" strokeOpacity={0.5} />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#94a3b8"
            fontSize={12}
            tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: "rgba(148, 163, 184, 0.1)" }}
            contentStyle={{ backgroundColor: "#0f172a", borderRadius: 12, border: 0, color: "white" }}
            formatter={(value) => `$${value.toLocaleString()}`}
          />
          <Legend wrapperStyle={{ paddingTop: 8 }} />
          <Bar dataKey="amount" fill="#f97316" radius={[6, 6, 0, 0]} name="Actual" />
          <Bar dataKey="budget" fill="#6366f1" radius={[6, 6, 0, 0]} name="Budget" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export default OutcomeChart;
