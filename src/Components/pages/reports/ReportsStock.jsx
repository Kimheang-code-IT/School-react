import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const stockSummary = [
  { metric: "Inventory value", value: "$482,000" },
  { metric: "Suppliers", value: "46" },
  { metric: "Low stock", value: "28" },
  { metric: "Turnover", value: "2.4x" },
];

function ReportsStock() {
  const handleToolbarAction = (action, payload) => {
    console.log("ReportsStock action", action, payload);
  };

  return (
    <div className="space-y-6 text-sm">
      <FormToolbar
        entityName="stock reports"
        filterOptions={[
          { value: "all", label: "All suppliers" },
          { value: "books", label: "Books" },
          { value: "equipment", label: "Equipment" },
          { value: "digital", label: "Digital" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="grid grid-cols-1 gap-4 md:grid-cols-4">
        {stockSummary.map((item) => (
          <div key={item.metric} className="rounded-xl border border-slate-200 bg-white p-5 text-center shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{item.metric}</p>
            <p className="mt-2 text-2xl font-semibold text-slate-700 dark:text-slate-200">{item.value}</p>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Supplier Summary</h3>
        <ul className="mt-4 space-y-3">
          {["EduPress", "LabPro", "Campus Mart", "IT Hub"].map((supplier) => (
            <li key={supplier} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
              <span className="font-medium text-slate-700 dark:text-slate-200">{supplier}</span>
              <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-300">
                View report
              </button>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export default ReportsStock;
