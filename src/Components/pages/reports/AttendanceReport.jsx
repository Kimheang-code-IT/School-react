import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const attendanceMetrics = [
  { group: "Students", present: "3,060", absent: "220", rate: "93%" },
  { group: "Employees", present: "174", absent: "12", rate: "94%" },
];

function AttendanceReport() {
  const handleToolbarAction = (action, payload) => {
    console.log("AttendanceReport action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="attendance reports"
        filterOptions={[
          { value: "students", label: "Students" },
          { value: "employees", label: "Employees" },
          { value: "combined", label: "Combined" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Attendance Report</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Presence analytics covering students and employees.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Export PDF
          </button>
        </div>
        <div className="grid grid-cols-1 gap-4 p-5 md:grid-cols-2">
          {attendanceMetrics.map((metric) => (
            <div key={metric.group} className="rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-700">
              <p className="text-xs uppercase tracking-wide text-slate-500 dark:text-slate-400">{metric.group}</p>
              <p className="mt-2 text-slate-600 dark:text-slate-300">Present: {metric.present}</p>
              <p className="text-slate-600 dark:text-slate-300">Absent: {metric.absent}</p>
              <p className="mt-2 text-sm font-semibold text-emerald-600 dark:text-emerald-300">Rate {metric.rate}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default AttendanceReport;
