import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const invoices = [
  { id: "INV-8743", student: "Maya Johnson", due: "Jun 07", amount: 1450, status: "Paid" },
  { id: "INV-8742", student: "Aaron Lee", due: "Jun 09", amount: 1320, status: "Partial" },
  { id: "INV-8741", student: "Samuel Osei", due: "Jun 09", amount: 1450, status: "Pending" },
  { id: "INV-8740", student: "Sofia Chen", due: "Jun 12", amount: 980, status: "Paid" },
];

function StudentPayment() {
  const handleToolbarAction = (action, payload) => {
    console.log("StudentPayment action", action, payload);
  };

  return (
    <div className="space-y-6 text-sm">
      <FormToolbar
        entityName="invoices"
        filterOptions={[
          { value: "all", label: "All statuses" },
          { value: "paid", label: "Paid" },
          { value: "partial", label: "Partial" },
          { value: "pending", label: "Pending" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Tuition Tracking</h3>
            <p className="text-slate-500 dark:text-slate-400">
              Reconcile student invoices, record payments, and generate receipts.
            </p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
              Generate invoice
            </button>
            <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
              Record payment
            </button>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Collected</p>
            <p className="mt-1 text-xl font-semibold text-emerald-600 dark:text-emerald-300">$187,450</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Outstanding</p>
            <p className="mt-1 text-xl font-semibold text-amber-600 dark:text-amber-300">$12,450</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Scholarships</p>
            <p className="mt-1 text-xl font-semibold text-blue-600 dark:text-blue-300">$6,200</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Auto debit</p>
            <p className="mt-1 text-xl font-semibold text-slate-700 dark:text-slate-200">63 active</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Invoices</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Invoice</th>
                <th className="px-5 py-3 text-left font-semibold">Student</th>
                <th className="px-5 py-3 text-left font-semibold">Due date</th>
                <th className="px-5 py-3 text-left font-semibold">Amount</th>
                <th className="px-5 py-3 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {invoices.map((invoice) => (
                <tr key={invoice.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{invoice.id}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{invoice.student}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{invoice.due}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">${invoice.amount.toLocaleString()}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        invoice.status === "Paid"
                          ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300"
                          : invoice.status === "Partial"
                          ? "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300"
                          : "bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300"
                      }`}
                    >
                      {invoice.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default StudentPayment;
