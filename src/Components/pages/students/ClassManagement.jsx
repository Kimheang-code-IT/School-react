import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const classes = [
  {
    name: "CS-2025-A",
    advisor: "Linda Parsons",
    students: 32,
    room: "Lab 4A",
    schedule: "Mon/Wed/Fri 09:00",
  },
  {
    name: "BA-2025-B",
    advisor: "Dylan Carter",
    students: 28,
    room: "Room 12",
    schedule: "Tue/Thu 13:30",
  },
  {
    name: "MK-2025-C",
    advisor: "Irene Chen",
    students: 25,
    room: "Studio 3",
    schedule: "Mon/Wed 15:00",
  },
];

const timetable = [
  { day: "Monday", sessions: ["09:00 Algorithms", "11:00 Business Ethics", "15:00 Marketing Lab"] },
  { day: "Tuesday", sessions: ["08:30 Accounting", "10:30 POS Workshop", "13:30 Business Analytics"] },
  { day: "Wednesday", sessions: ["09:00 Algorithms", "14:00 UX Research"] },
  { day: "Thursday", sessions: ["08:30 Accounting", "11:30 Investment Strategies"] },
  { day: "Friday", sessions: ["10:00 Product Demo", "13:00 Graduation Clinics"] },
];

function ClassManagement() {
  const handleToolbarAction = (action, payload) => {
    console.log("ClassManagement action", action, payload);
  };

  return (
    <div className="space-y-6 text-sm">
      <FormToolbar
        entityName="classes"
        filterOptions={[
          { value: "all", label: "All programmes" },
          { value: "cs", label: "Computer Science" },
          { value: "ba", label: "Business Analytics" },
          { value: "marketing", label: "Marketing" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Class Overview</h3>
            <p className="text-slate-500 dark:text-slate-400">Assign advisors, manage seats, and view schedules.</p>
          </div>
          <div className="flex gap-2">
            <button className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
              Import timetable
            </button>
            <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
              Create class
            </button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Class</th>
                <th className="px-5 py-3 text-left font-semibold">Advisor</th>
                <th className="px-5 py-3 text-left font-semibold">Students</th>
                <th className="px-5 py-3 text-left font-semibold">Room</th>
                <th className="px-5 py-3 text-left font-semibold">Schedule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {classes.map((cls) => (
                <tr key={cls.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{cls.name}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{cls.advisor}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{cls.students}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{cls.room}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{cls.schedule}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Class Timetable</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {timetable.map((row) => (
            <div key={row.day} className="rounded-xl border border-slate-200 p-4 dark:border-slate-700">
              <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{row.day}</h4>
              <ul className="mt-3 space-y-2 text-xs text-slate-500 dark:text-slate-400">
                {row.sessions.map((session) => (
                  <li key={session} className="rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-800">
                    {session}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ClassManagement;
