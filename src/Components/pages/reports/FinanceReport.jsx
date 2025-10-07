import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const financeRows = [
  { line: "Tuition", income: 145000, outcome: 0 },
  { line: "Bookstore", income: 28000, outcome: 16500 },
  { line: "Investments", income: 45000, outcome: 0 },
  { line: "Operational", income: 0, outcome: 68400 },
];

function FinanceReport() {
  const handleToolbarAction = (action, payload) => {
    console.log("FinanceReport action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="finance reports"
        filterOptions={[
          { value: "month", label: "This month" },
          { value: "quarter", label: "Quarter" },
          { value: "year", label: "Year" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Finance Report</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Income versus outcome for the selected period.</p>
          </div>
          <div className="flex gap-2 text-xs">
            <select className="rounded-full border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900">
              <option>May 2025</option>
              <option>April 2025</option>
              <option>Q1 2025</option>
            </select>
            <button className="rounded-full border border-slate-200 px-4 py-2 font-semibold text-slate-500 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-300">
              Export Excel
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Line item</th>
                <th className="px-5 py-3 text-left font-semibold">Income</th>
                <th className="px-5 py-3 text-left font-semibold">Outcome</th>
                <th className="px-5 py-3 text-left font-semibold">Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {financeRows.map((row) => {
                const net = row.income - row.outcome;
                return (
                  <tr key={row.line} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                    <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{row.line}</td>
                    <td className="px-5 py-3 text-emerald-600 dark:text-emerald-300">${row.income.toLocaleString()}</td>
                    <td className="px-5 py-3 text-rose-600 dark:text-rose-300">${row.outcome.toLocaleString()}</td>
                    <td className="px-5 py-3 font-semibold text-slate-600 dark:text-slate-300">${net.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default FinanceReport;
