import React from "react";

const graduates = [
  { name: "Rachel Flores", program: "Business Analytics", completed: "May 2025", honors: "Magna Cum Laude" },
  { name: "Victor Tran", program: "Computer Science", completed: "May 2025", honors: "Cum Laude" },
  { name: "Lena Schmidt", program: "Design", completed: "May 2025", honors: "Distinction" },
];

function StudentGraduated() {
  return (
    <div className="space-y-6 text-sm">
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Graduation Tracker</h3>
            <p className="text-slate-500 dark:text-slate-400">Confirm completion, update transcripts, and export records.</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
              Generate list
            </button>
            <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
              Export PDF
            </button>
          </div>
        </div>
        <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Graduated</p>
            <p className="mt-1 text-xl font-semibold text-slate-700 dark:text-slate-200">412</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Pending clearance</p>
            <p className="mt-1 text-xl font-semibold text-amber-600 dark:text-amber-300">18</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-700 dark:bg-slate-900/50">
            <p className="text-xs uppercase text-slate-500 dark:text-slate-400">Diplomas printed</p>
            <p className="mt-1 text-xl font-semibold text-emerald-600 dark:text-emerald-300">390</p>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Graduation List</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Name</th>
                <th className="px-5 py-3 text-left font-semibold">Program</th>
                <th className="px-5 py-3 text-left font-semibold">Completed</th>
                <th className="px-5 py-3 text-left font-semibold">Honors</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {graduates.map((grad) => (
                <tr key={grad.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{grad.name}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{grad.program}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{grad.completed}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{grad.honors}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

export default StudentGraduated;
