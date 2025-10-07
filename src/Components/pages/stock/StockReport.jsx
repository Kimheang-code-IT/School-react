import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const alerts = [
  { sku: "BK-0012", product: "Data Structures Textbook", stock: 12, min: 30 },
  { sku: "EQ-2003", product: "Chemistry Lab Kit", stock: 6, min: 15 },
  { sku: "SW-6001", product: "Adobe CC License", stock: 20, min: 40 },
];

const history = [
  { date: "Jun 02", type: "Purchase", supplier: "EduPress", amount: "$5,400" },
  { date: "Jun 01", type: "Sale", supplier: "Campus Store", amount: "$1,280" },
  { date: "May 30", type: "Purchase", supplier: "LabPro", amount: "$3,250" },
];

function StockReport() {
  const handleToolbarAction = (action, payload) => {
    console.log("StockReport action", action, payload);
  };

  return (
    <div className="space-y-6 text-sm">
      <FormToolbar
        entityName="stock reports"
        filterOptions={[
          { value: "all", label: "All suppliers" },
          { value: "purchase", label: "Purchases" },
          { value: "sales", label: "Sales" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Low Stock Alerts</h3>
        <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-3">
          {alerts.map((alert) => (
            <div key={alert.sku} className="rounded-xl border border-rose-200 px-4 py-3 dark:border-rose-500/40">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{alert.product}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400">SKU {alert.sku}</p>
              <p className="mt-2 text-xs text-rose-500 dark:text-rose-300">Stock {alert.stock} / Minimum {alert.min}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Purchase & Sales History</h3>
            <p className="text-slate-500 dark:text-slate-400">Maintain audit-ready inventory transactions.</p>
          </div>
          <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
            Download report
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {history.map((entry) => (
            <div key={entry.date + entry.type} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">{entry.type}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{entry.date} · {entry.supplier}</p>
              </div>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{entry.amount}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default StockReport;
