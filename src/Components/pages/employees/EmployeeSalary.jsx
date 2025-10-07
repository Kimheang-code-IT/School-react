import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const payroll = [
  { id: "EMP-1201", name: "Linda Parsons", base: 2850, bonus: 240, deductions: 120 },
  { id: "EMP-1344", name: "Dylan Carter", base: 2350, bonus: 180, deductions: 95 },
  { id: "EMP-1508", name: "Irene Chen", base: 2600, bonus: 210, deductions: 80 },
];

function EmployeeSalary() {
  const handleToolbarAction = (action, payload) => {
    console.log("EmployeeSalary action", action, payload);
  };

  return (
    <div className="space-y-6 text-sm">
      <FormToolbar
        entityName="payroll"
        filterOptions={[
          { value: "current", label: "Current period" },
          { value: "previous", label: "Previous period" },
          { value: "year", label: "Year to date" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Payroll Summary</h3>
            <p className="text-slate-500 dark:text-slate-400">Auto-calculate salaries with allowances and deductions.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Process payroll
          </button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Net payable</p>
            <p className="mt-1 text-xl font-semibold text-slate-700 dark:text-slate-200">$142,800</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Bonuses</p>
            <p className="mt-1 text-xl font-semibold text-emerald-600 dark:text-emerald-300">$12,450</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Deductions</p>
            <p className="mt-1 text-xl font-semibold text-rose-600 dark:text-rose-300">$3,980</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Payslips</p>
            <p className="mt-1 text-xl font-semibold text-slate-700 dark:text-slate-200">186 generated</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Payroll Preview</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Staff ID</th>
                <th className="px-5 py-3 text-left font-semibold">Name</th>
                <th className="px-5 py-3 text-left font-semibold">Base</th>
                <th className="px-5 py-3 text-left font-semibold">Bonus</th>
                <th className="px-5 py-3 text-left font-semibold">Deductions</th>
                <th className="px-5 py-3 text-left font-semibold">Net</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {payroll.map((row) => {
                const net = row.base + row.bonus - row.deductions;
                return (
                  <tr key={row.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                    <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{row.id}</td>
                    <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{row.name}</td>
                    <td className="px-5 py-3 text-slate-600 dark:text-slate-300">${row.base.toLocaleString()}</td>
                    <td className="px-5 py-3 text-emerald-600 dark:text-emerald-300">${row.bonus.toLocaleString()}</td>
                    <td className="px-5 py-3 text-rose-600 dark:text-rose-300">-${row.deductions.toLocaleString()}</td>
                    <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">${net.toLocaleString()}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default EmployeeSalary;
