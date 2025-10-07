import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const attendance = [
  { name: "Faculty of Computing", present: "36 / 38", rate: "94%", trend: "+3%" },
  { name: "Student Affairs", present: "24 / 25", rate: "96%", trend: "+1%" },
  { name: "Finance", present: "18 / 20", rate: "90%", trend: "-2%" },
];

function EmployeeAttendance() {
  const handleToolbarAction = (action, payload) => {
    console.log("EmployeeAttendance action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="attendance records"
        filterOptions={[
          { value: "today", label: "Today" },
          { value: "week", label: "This week" },
          { value: "month", label: "This month" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Attendance Overview</h3>
            <p className="text-slate-500 dark:text-slate-400">Monitor daily presence and follow up on exceptions.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Download report
          </button>
        </div>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {attendance.map((team) => (
            <div key={team.name} className="rounded-xl border border-slate-200 p-4 text-sm dark:border-slate-700">
              <p className="font-semibold text-slate-700 dark:text-slate-200">{team.name}</p>
              <p className="mt-2 text-slate-500 dark:text-slate-400">Present {team.present}</p>
              <p className="mt-1 text-xs text-slate-400 dark:text-slate-500">Rate {team.rate} ({team.trend})</p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Exception Log</h3>
        <div className="mt-4 space-y-3 text-sm text-slate-600 dark:text-slate-300">
          <div className="rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
            <p className="font-medium text-slate-700 dark:text-slate-200">Dara Kim</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Late 12 minutes · Finance · Jun 03</p>
          </div>
          <div className="rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
            <p className="font-medium text-slate-700 dark:text-slate-200">Vicheth Sao</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Absent · Support · Jun 03</p>
          </div>
          <div className="rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
            <p className="font-medium text-slate-700 dark:text-slate-200">Lisa Martin</p>
            <p className="text-xs text-slate-500 dark:text-slate-400">Remote (approved) · Marketing · Jun 03</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default EmployeeAttendance;
