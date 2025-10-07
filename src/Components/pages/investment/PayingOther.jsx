import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const expenses = [
  { category: "Utilities", amount: "$2,480", date: "Jun 01", note: "Electricity and water" },
  { category: "Internet", amount: "$680", date: "May 30", note: "Campus Wi-Fi" },
  { category: "Security", amount: "$1,150", date: "May 28", note: "Night shift coverage" },
];

function PayingOther() {
  const handleToolbarAction = (action, payload) => {
    console.log("PayingOther action", action, payload);
  };

  return (
    <div className="space-y-6 text-sm">
      <FormToolbar
        entityName="operational expenses"
        filterOptions={[
          { value: "all", label: "All categories" },
          { value: "utilities", label: "Utilities" },
          { value: "internet", label: "Internet" },
          { value: "security", label: "Security" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Operational Expenses</h3>
            <p className="text-slate-500 dark:text-slate-400">Track recurring costs like utilities and services.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Record expense
          </button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">This month</p>
            <p className="mt-1 text-xl font-semibold text-slate-700 dark:text-slate-200">$8,450</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Average</p>
            <p className="mt-1 text-xl font-semibold text-slate-700 dark:text-slate-200">$7,980</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Variance</p>
            <p className="mt-1 text-xl font-semibold text-rose-600 dark:text-rose-300">+5.9%</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Expense Log</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Category</th>
                <th className="px-5 py-3 text-left font-semibold">Amount</th>
                <th className="px-5 py-3 text-left font-semibold">Date</th>
                <th className="px-5 py-3 text-left font-semibold">Note</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {expenses.map((expense) => (
                <tr key={expense.category + expense.date} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{expense.category}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{expense.amount}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{expense.date}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{expense.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default PayingOther;
