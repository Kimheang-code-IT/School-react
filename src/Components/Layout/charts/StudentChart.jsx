import React from "react";
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { month: "Jan", online: 60, onsite: 45 },
  { month: "Feb", online: 72, onsite: 58 },
  { month: "Mar", online: 95, onsite: 70 },
  { month: "Apr", online: 88, onsite: 65 },
  { month: "May", online: 110, onsite: 80 },
  { month: "Jun", online: 120, onsite: 92 },
];

function StudentChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Student Join Trend</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Online versus onsite registrations for the current academic year
      </p>
      <ResponsiveContainer width="100%" height={250} className="mt-6">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="onlineGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="onsiteGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.35} />
              <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            contentStyle={{ backgroundColor: "#0f172a", borderRadius: 12, border: 0, color: "white" }}
          />
          <Area type="monotone" dataKey="online" stroke="#6366f1" strokeWidth={2} fill="url(#onlineGradient)" />
          <Area type="monotone" dataKey="onsite" stroke="#f59e0b" strokeWidth={2} fill="url(#onsiteGradient)" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export default StudentChart;
