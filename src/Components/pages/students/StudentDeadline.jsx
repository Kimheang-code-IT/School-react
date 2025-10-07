import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const deadlineColumns = [
  {
    title: "Due this week",
    color: "border-amber-400",
    items: [
      { name: "CS201 Midterm", type: "Exam", due: "Jun 05", owner: "Dept. of Computing" },
      { name: "Library return: UX Toolkit", type: "Library", due: "Jun 06", owner: "Library" },
    ],
  },
  {
    title: "Upcoming",
    color: "border-blue-400",
    items: [
      { name: "Scholarship essays", type: "Assignment", due: "Jun 10", owner: "Student Affairs" },
      { name: "Finance audit", type: "Finance", due: "Jun 12", owner: "Finance" },
    ],
  },
  {
    title: "Completed",
    color: "border-emerald-400",
    items: [
      { name: "Orientation webinar", type: "Event", due: "Jun 01", owner: "Admissions" },
      { name: "Project charters", type: "Assignment", due: "May 30", owner: "Faculty" },
    ],
  },
];

function StudentDeadline() {
  const handleToolbarAction = (action, payload) => {
    console.log("StudentDeadline action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="deadlines"
        filterOptions={[
          { value: "all", label: "All departments" },
          { value: "academic", label: "Academic" },
          { value: "library", label: "Library" },
          { value: "finance", label: "Finance" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {deadlineColumns.map((column) => (
          <div key={column.title} className={`flex h-full flex-col rounded-2xl border-2 bg-white p-4 shadow-sm dark:bg-slate-900 ${column.color}`}>
            <div className="mb-3">
              <h3 className="text-sm font-semibold text-slate-700 dark:text-slate-200">{column.title}</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">{column.items.length} items</p>
            </div>
            <div className="flex flex-1 flex-col gap-3">
              {column.items.map((deadline) => (
                <div key={deadline.name} className="rounded-xl border border-slate-200 px-4 py-3 text-sm transition hover:border-blue-400 dark:border-slate-700 dark:hover:border-blue-400">
                  <p className="font-medium text-slate-700 dark:text-slate-200">{deadline.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{deadline.type}</p>
                  <div className="mt-2 flex items-center justify-between text-xs text-slate-400 dark:text-slate-500">
                    <span>{deadline.owner}</span>
                    <span>{deadline.due}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Reminder Automation</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Configure notifications to guardians and staff.</p>
          </div>
          <button className="rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600">
            Manage templates
          </button>
        </div>
        <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-dashed border-slate-300 p-4 dark:border-slate-600">
            <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Channels</h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>- Email digest (daily 07:00)</li>
              <li>- SMS escalation for overdue exams</li>
              <li>- Push notification to mobile app</li>
            </ul>
          </div>
          <div className="rounded-xl border border-dashed border-slate-300 p-4 dark:border-slate-600">
            <h4 className="text-sm font-semibold text-slate-700 dark:text-slate-200">Automation rules</h4>
            <ul className="mt-3 space-y-2 text-xs text-slate-500 dark:text-slate-400">
              <li>- 3 day reminder -&gt; Guardian + Student</li>
              <li>- Overdue -&gt; Department head escalation</li>
              <li>- Completed -&gt; Auto archive after 14 days</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}

export default StudentDeadline;
