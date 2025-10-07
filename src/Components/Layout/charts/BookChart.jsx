import React from "react";
import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis, CartesianGrid, Legend } from "recharts";

const data = [
  { month: "Jan", borrowed: 210, returned: 180 },
  { month: "Feb", borrowed: 240, returned: 220 },
  { month: "Mar", borrowed: 300, returned: 260 },
  { month: "Apr", borrowed: 280, returned: 250 },
  { month: "May", borrowed: 340, returned: 310 },
  { month: "Jun", borrowed: 360, returned: 330 },
];

function BookChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
      <h2 className="text-lg font-semibold text-slate-900 dark:text-white">Book Borrow Trend</h2>
      <p className="text-sm text-slate-500 dark:text-slate-400">
        Track borrowed versus returned books to optimise library stock
      </p>
      <ResponsiveContainer width="100%" height={250} className="mt-6">
        <LineChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" strokeOpacity={0.5} />
          <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} axisLine={false} tickLine={false} />
          <Tooltip
            cursor={{ strokeDasharray: "3 3" }}
            contentStyle={{ backgroundColor: "#0f172a", borderRadius: 12, border: 0, color: "white" }}
          />
          <Legend wrapperStyle={{ paddingTop: 8 }} />
          <Line type="monotone" dataKey="borrowed" stroke="#1d4ed8" strokeWidth={2.4} dot={{ r: 3 }} />
          <Line type="monotone" dataKey="returned" stroke="#10b981" strokeWidth={2.4} dot={{ r: 3 }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BookChart;
