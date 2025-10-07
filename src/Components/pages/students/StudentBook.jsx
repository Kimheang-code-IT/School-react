import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const borrowLogs = [
  { title: "Designing Data-Intensive Applications", student: "Aaron Lee", borrowed: "May 28", due: "Jun 04", status: "On time" },
  { title: "Marketing Essentials", student: "Sofia Chen", borrowed: "May 30", due: "Jun 07", status: "Due soon" },
  { title: "Python for Finance", student: "Samuel Osei", borrowed: "May 24", due: "May 31", status: "Overdue" },
];

function StudentBook() {
  const handleToolbarAction = (action, payload) => {
    console.log("StudentBook action", action, payload);
  };

  return (
    <div className="space-y-6 text-sm">
      <FormToolbar
        entityName="borrowed materials"
        filterOptions={[
          { value: "all", label: "All statuses" },
          { value: "ontime", label: "On time" },
          { value: "due", label: "Due soon" },
          { value: "overdue", label: "Overdue" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Borrowed Materials</h3>
            <p className="text-slate-500 dark:text-slate-400">Monitor library items linked to student accounts.</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
              Scan barcode
            </button>
            <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
              Record return
            </button>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Borrowed</p>
            <p className="mt-1 text-xl font-semibold text-slate-700 dark:text-slate-200">740</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Overdue</p>
            <p className="mt-1 text-xl font-semibold text-rose-600 dark:text-rose-300">12</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Average days</p>
            <p className="mt-1 text-xl font-semibold text-slate-700 dark:text-slate-200">5.2</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Borrow Log</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Title</th>
                <th className="px-5 py-3 text-left font-semibold">Student</th>
                <th className="px-5 py-3 text-left font-semibold">Borrowed</th>
                <th className="px-5 py-3 text-left font-semibold">Due</th>
                <th className="px-5 py-3 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {borrowLogs.map((log) => (
                <tr key={log.title} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{log.title}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{log.student}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{log.borrowed}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{log.due}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        log.status === "Overdue"
                          ? "bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300"
                          : log.status === "Due soon"
                          ? "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300"
                          : "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300"
                      }`}
                    >
                      {log.status}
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

export default StudentBook;
