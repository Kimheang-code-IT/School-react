import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const studentReportData = [
  { metric: "New registrations", value: 342, change: "+5.2%" },
  { metric: "Active students", value: 3280, change: "+5.1%" },
  { metric: "Graduated", value: 412, change: "+3.4%" },
  { metric: "Payment compliance", value: "92%", change: "+2.1%" },
];

function StudentReport() {
  const handleToolbarAction = (action, payload) => {
    console.log("StudentReport action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="student reports"
        filterOptions={[
          { value: "monthly", label: "Monthly" },
          { value: "quarterly", label: "Quarterly" },
          { value: "yearly", label: "Yearly" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Student Report</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Registration, fees, class status, and graduation insights.</p>
          </div>
          <div className="flex gap-2 text-xs">
            <select className="rounded-full border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 dark:border-slate-700 dark:bg-slate-900">
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Yearly</option>
            </select>
            <button className="rounded-full bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500">
              Export PDF
            </button>
          </div>
        </div>
        <div className="divide-y divide-slate-100 text-sm dark:divide-slate-800">
          {studentReportData.map((row) => (
            <div key={row.metric} className="flex items-center justify-between px-5 py-4">
              <div>
                <p className="font-semibold text-slate-700 dark:text-slate-200">{row.metric}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">Period: current month</p>
              </div>
              <div className="text-right">
                <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{row.value}</p>
                <p className="text-xs text-emerald-500 dark:text-emerald-300">{row.change}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default StudentReport;
