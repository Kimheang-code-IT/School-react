import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const schedule = [
  { team: "Admissions", monday: "08:00-16:00", tuesday: "08:00-16:00", wednesday: "Remote", thursday: "08:00-16:00", friday: "08:00-15:00" },
  { team: "Finance", monday: "08:30-16:30", tuesday: "08:30-16:30", wednesday: "08:30-16:30", thursday: "Remote", friday: "08:30-15:00" },
  { team: "Library", monday: "07:30-15:30", tuesday: "07:30-15:30", wednesday: "07:30-15:30", thursday: "07:30-15:30", friday: "07:30-14:00" },
];

function EmployeeSchedule() {
  const handleToolbarAction = (action, payload) => {
    console.log("EmployeeSchedule action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="schedules"
        filterOptions={[
          { value: "all", label: "All teams" },
          { value: "remote", label: "Remote" },
          { value: "onsite", label: "On site" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Weekly Schedule</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Drag and drop shifts or publish updated rosters.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Publish schedule
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Team</th>
                <th className="px-5 py-3 text-left font-semibold">Monday</th>
                <th className="px-5 py-3 text-left font-semibold">Tuesday</th>
                <th className="px-5 py-3 text-left font-semibold">Wednesday</th>
                <th className="px-5 py-3 text-left font-semibold">Thursday</th>
                <th className="px-5 py-3 text-left font-semibold">Friday</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {schedule.map((row) => (
                <tr key={row.team} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{row.team}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{row.monday}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{row.tuesday}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{row.wednesday}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{row.thursday}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{row.friday}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default EmployeeSchedule;
