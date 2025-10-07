import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const categories = [
  { type: "Utilities", january: 2400, february: 2380, march: 2420 },
  { type: "Internet", january: 650, february: 650, march: 680 },
  { type: "Security", january: 1080, february: 1080, march: 1150 },
  { type: "Maintenance", january: 820, february: 950, march: 780 },
];

function PayingTable() {
  const handleToolbarAction = (action, payload) => {
    console.log("PayingTable action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="expense tables"
        filterOptions={[
          { value: "all", label: "All categories" },
          { value: "utilities", label: "Utilities" },
          { value: "internet", label: "Internet" },
          { value: "security", label: "Security" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Expense Table</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Filter by month, year, and category. Export ready.</p>
          </div>
          <div className="flex gap-2 text-xs">
            <select className="rounded-full border border-slate-200 bg-white px-3 py-2 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900">
              <option>2025</option>
              <option>2024</option>
            </select>
            <select className="rounded-full border border-slate-200 bg-white px-3 py-2 outline-none transition focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900">
              <option>Q1</option>
              <option>Q2</option>
              <option>Q3</option>
              <option>Q4</option>
            </select>
            <button className="rounded-full bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500">
              Export PDF
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Category</th>
                <th className="px-5 py-3 text-left font-semibold">January</th>
                <th className="px-5 py-3 text-left font-semibold">February</th>
                <th className="px-5 py-3 text-left font-semibold">March</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {categories.map((row) => (
                <tr key={row.type} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{row.type}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">${row.january.toLocaleString()}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">${row.february.toLocaleString()}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">${row.march.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default PayingTable;
