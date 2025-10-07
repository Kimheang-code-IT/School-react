import React from "react";
import SummaryCard from "../../Layout/cards/SummaryCard";
import SmallStatCard from "../../Layout/cards/SmallStatCard";
import FormToolbar from "../../Layout/forms/FormToolbar";

const summary = [
  {
    title: "Active Students",
    value: "3,280",
    change: "+5.1%",
    accent: "emerald",
  },
  {
    title: "Applications in Review",
    value: "128",
    change: "+2.3%",
    accent: "indigo",
  },
  {
    title: "Pending Payments",
    value: "$12,450",
    change: "-1.7%",
    accent: "amber",
    changeLabel: "Week over week",
  },
];

const tasks = [
  { title: "Verify transcripts", owner: "Admissions", due: "Jun 05", status: "In progress" },
  { title: "Schedule orientation", owner: "Student Affairs", due: "Jun 10", status: "Pending" },
  { title: "Assign mentors", owner: "Academic Office", due: "Jun 12", status: "Planned" },
];

const quickLinks = [
  {
    label: "New Registration",
    description: "Capture student details with instant validation",
    target: "/student/register",
  },
  {
    label: "Class Timetables",
    description: "Review or publish class schedules",
    target: "/student/class",
  },
  {
    label: "Payment Status",
    description: "Invoices, receipts, and payment plans",
    target: "/student/payment",
  },
];

function StudentMain() {
  const handleToolbarAction = (action, payload) => {
    console.log("StudentMain action", action, payload);
  };

  return (
    <>
      <FormToolbar
        entityName="students"
        filterOptions={[
          { value: "all", label: "All programmes" },
          { value: "science", label: "Science" },
          { value: "business", label: "Business" },
          { value: "design", label: "Design" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {summary.map((item) => (
          <SummaryCard key={item.title} {...item} />
        ))}
      </div>

      <section className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-2 space-y-4">
          <SmallStatCard
            title="Online Applications"
            value="342"
            badge="This month"
            trend="Average approval time: 36 hours"
            progress={72}
          />
          <SmallStatCard
            title="Support Tickets"
            value="28 open"
            badge="Helpdesk"
            trend="Most common topic: payment queries"
            progress={54}
          />
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 lg:col-span-3">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Student Lifecycle Checklist</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">
            High-level workflow for upcoming enrolment cycle
          </p>
          <ul className="mt-4 space-y-3 text-sm">
            {tasks.map((task) => (
              <li
                key={task.title}
                className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 transition hover:border-blue-400 dark:border-slate-700 dark:hover:border-blue-400"
              >
                <div>
                  <p className="font-medium text-slate-700 dark:text-slate-200">{task.title}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Owner: {task.owner}</p>
                </div>
                <div className="text-right">
                  <p className="text-xs text-slate-400 dark:text-slate-500">Due {task.due}</p>
                  <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">{task.status}</span>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="rounded-2xl border border-dashed border-slate-300 bg-white/70 p-6 text-sm shadow-sm dark:border-slate-700 dark:bg-slate-900/60">
        <h3 className="text-base font-semibold text-slate-900 dark:text-white">Quick Actions</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {quickLinks.map((link) => (
            <a
              key={link.label}
              href={link.target}
              className="block rounded-xl border border-slate-200 bg-white p-4 transition hover:-translate-y-1 hover:border-blue-400 hover:shadow-lg dark:border-slate-700 dark:bg-slate-900"
            >
              <p className="font-semibold text-slate-800 dark:text-slate-200">{link.label}</p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">{link.description}</p>
            </a>
          ))}
        </div>
      </section>
    </>
  );
}

export default StudentMain;
