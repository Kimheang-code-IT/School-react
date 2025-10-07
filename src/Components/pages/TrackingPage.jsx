import React from "react";
import SmallStatCard from "../Layout/cards/SmallStatCard";
import BookChart from "../Layout/charts/BookChart";
import StudentChart from "../Layout/charts/StudentChart";
import FormToolbar from "../Layout/forms/FormToolbar";

const trackerStats = [
  {
    title: "Total Books",
    value: "Borrowed 1,230 / Available 11,330",
    trend: "12 titles flagged as overdue",
  },
  {
    title: "Total Students",
    value: "Active 3,280 / Inactive 145",
    trend: "42 students on observation list",
  },
  {
    title: "Income",
    value: "$6,420 today / $187k month",
    trend: "Auto settlements enabled for 64% guardians",
  },
  {
    title: "Outcome",
    value: "$2,180 today / $92k month",
    trend: "Utilities spike due to new lab wing",
  },
];

const deadlines = [
  {
    title: "Assignment: Data Structures",
    date: "Jun 04, 2025",
    type: "Academic",
    status: "Due soon",
  },
  {
    title: "Library: UX Design Toolkit",
    date: "Jun 05, 2025",
    type: "Library",
    status: "Overdue",
  },
  {
    title: "Tuition: Semester II",
    date: "Jun 07, 2025",
    type: "Finance",
    status: "Reminder sent",
  },
  {
    title: "Exam: Quantitative Methods",
    date: "Jun 09, 2025",
    type: "Academic",
    status: "Scheduled",
  },
];

const calendarDays = Array.from({ length: 30 }, (_, index) => index + 1);

function TrackingPage() {
  const handleToolbarAction = (action, payload) => {
    console.log("TrackingPage action", action, payload);
  };

  return (
    <>
      <FormToolbar
        entityName="tracking analytics"
        filterOptions={[
          { value: "all", label: "All data" },
          { value: "students", label: "Students" },
          { value: "books", label: "Books" },
          { value: "finance", label: "Finance" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {trackerStats.map((stat) => (
          <SmallStatCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Calendar</h3>
            <span className="rounded-full bg-blue-100 px-2 py-1 text-xs font-semibold text-blue-600 dark:bg-blue-500/10 dark:text-blue-300">
              June 2025
            </span>
          </div>
          <div className="mt-4 grid grid-cols-7 gap-2 text-center text-sm">
            {calendarDays.map((day) => (
              <div
                key={day}
                className={`rounded-lg border py-3 font-medium transition ${
                  [5, 7, 9].includes(day)
                    ? "border-blue-500 bg-blue-500/10 text-blue-600 dark:border-blue-400 dark:bg-blue-400/10 dark:text-blue-200"
                    : "border-slate-200 text-slate-500 dark:border-slate-800 dark:text-slate-400"
                }`}
              >
                {day}
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <BookChart />
            <StudentChart />
          </div>
        </div>
      </div>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Upcoming & Overdue</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Automatically generated reminders for critical actions
            </p>
          </div>
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {deadlines.map((item) => (
              <li key={item.title} className="flex items-start justify-between gap-4 px-5 py-4">
                <div>
                  <p className="font-medium text-slate-700 dark:text-slate-200">{item.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">{item.type}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-slate-500 dark:text-slate-400">{item.date}</p>
                  <span
                    className={`mt-1 inline-flex rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "Overdue"
                        ? "bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300"
                        : item.status === "Due soon"
                        ? "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300"
                        : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <div className="border-b border-slate-100 px-5 py-4 dark:border-slate-800">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Tracking Notes</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Quick trigger log</p>
          </div>
          <div className="space-y-4 px-5 py-4 text-sm text-slate-600 dark:text-slate-300">
            <p>
              - AI assistant flagged 9 students with consecutive absences. Teachers notified via mobile app.
            </p>
            <p>- Inventory sync completed; two projectors require maintenance tickets before Friday.</p>
            <p>- Finance: auto-debit run scheduled for 7:00 AM tomorrow covering 63 family accounts.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default TrackingPage;
