import React from "react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { month: "Jan", income: 32000, projection: 30000 },
  { month: "Feb", income: 36000, projection: 34000 },
  { month: "Mar", income: 41000, projection: 39000 },
  { month: "Apr", income: 38000, projection: 37000 },
  { month: "May", income: 45000, projection: 43000 },
  { month: "Jun", income: 47000, projection: 45000 },
];

function IncomeChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Income Overview</h2>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Monthly tuition and service revenue compared with projection
          </p>
        </div>
        <span className="rounded-full bg-emerald-100 px-2 py-1 text-xs font-semibold text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300">
          +12.4%
        </span>
      </div>
      <ResponsiveContainer width="100%" height={280} className="mt-6">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="incomeGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#0ea5e9" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="projectionGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="10%" stopColor="#22c55e" stopOpacity={0.25} />
              <stop offset="95%" stopColor="#22c55e" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="4 4" stroke="#e2e8f0" strokeOpacity={0.5} />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickFormatter={(value) => `$${value / 1000}k`} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{ backgroundColor: "#0f172a", borderRadius: 12, border: 0, color: "white" }}
            labelStyle={{ color: "#cbd5f5" }}
            formatter={(value) => `$${value.toLocaleString()}`}
          />
          <Area type="monotone" dataKey="income" stroke="#0ea5e9" strokeWidth={2.4} fill="url(#incomeGradient)" />
          <Area type="monotone" dataKey="projection" stroke="#22c55e" strokeWidth={2.4} fill="url(#projectionGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default IncomeChart;
