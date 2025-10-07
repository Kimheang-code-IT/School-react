import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const bookStats = [
  { metric: "Borrowed", value: 740 },
  { metric: "Returned", value: 712 },
  { metric: "Overdue", value: 12 },
  { metric: "Lost", value: 3 },
];

function BookReport() {
  const handleToolbarAction = (action, payload) => {
    console.log("BookReport action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="book reports"
        filterOptions={[
          { value: "all", label: "All status" },
          { value: "borrowed", label: "Borrowed" },
          { value: "overdue", label: "Overdue" },
          { value: "lost", label: "Lost" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Book Report</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Borrowed, returned, and lost items for library oversight.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Export Excel
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-4">
          {bookStats.map((stat) => (
            <div key={stat.metric} className="rounded-xl border border-slate-200 p-4 text-center dark:border-slate-700">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{stat.metric}</p>
              <p className="mt-2 text-2xl font-semibold text-slate-700 dark:text-slate-200">{stat.value}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BookReport;
