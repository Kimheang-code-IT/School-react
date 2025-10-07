import React from "react";
import SummaryCard from "../Layout/cards/SummaryCard";
import SmallStatCard from "../Layout/cards/SmallStatCard";
import IncomeChart from "../Layout/charts/IncomeChart";
import OutcomeChart from "../Layout/charts/OutcomeChart";
import BookChart from "../Layout/charts/BookChart";
import StudentChart from "../Layout/charts/StudentChart";

const summaryCards = [
  {
    title: "Total Books",
    value: "12,560",
    change: "+8.4%",
    accent: "blue",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 5a2 2 0 0 1 2-2h9.5a2.5 2.5 0 0 1 2.5 2.5V20a1 1 0 0 0 1 1" />
        <path d="M4 21V5" />
        <path d="M8 21V5" />
        <path d="M12 21V5" />
      </svg>
    ),
  },
  {
    title: "Total Students",
    value: "3,280",
    change: "+5.1%",
    accent: "emerald",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <circle cx="9" cy="7" r="4" />
        <path d="M17 11a4 4 0 1 0-3-7" />
        <path d="M9 14c-4.5 0-6 2.5-6 5v1h12v-1c0-2.5-1.5-5-6-5Z" />
        <path d="M17 14c2.7 0 4 1.8 4 4v2" />
      </svg>
    ),
  },
  {
    title: "Income",
    value: "$187,450",
    change: "+12.4%",
    accent: "indigo",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M12 3v18" />
        <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7H14a3.5 3.5 0 1 1 0 7H6" />
      </svg>
    ),
  },
  {
    title: "Outcome",
    value: "$92,130",
    change: "-3.1%",
    accent: "rose",
    changeLabel: "Controlled spend vs plan",
    icon: (
      <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
        <path d="M4 12h16" />
        <path d="M12 4v16" />
      </svg>
    ),
  },
];

const microStats = [
  {
    title: "Attendance",
    value: "96.4%",
    badge: "This week",
    trend: "High engagement across junior classes",
    progress: 96,
  },
  {
    title: "Fee Collection",
    value: "$28,450",
    badge: "Month to date",
    trend: "82% of invoices settled",
    progress: 82,
  },
  {
    title: "Library Turnover",
    value: "740",
    badge: "Loans",
    trend: "Average return time 5.2 days",
    progress: 74,
  },
];

const recentStudents = [
  {
    id: "STU-2025-1345",
    name: "Maya Johnson",
    program: "Computer Science",
    date: "2025-06-01",
    status: "Paid",
  },
  {
    id: "STU-2025-1338",
    name: "Aaron Lee",
    program: "Business Analytics",
    date: "2025-06-01",
    status: "Partial",
  },
  {
    id: "STU-2025-1331",
    name: "Elena Garcia",
    program: "Finance",
    date: "2025-05-30",
    status: "Paid",
  },
  {
    id: "STU-2025-1325",
    name: "Samuel Osei",
    program: "Marketing",
    date: "2025-05-30",
    status: "Pending",
  },
  {
    id: "STU-2025-1320",
    name: "Sofia Chen",
    program: "Design",
    date: "2025-05-29",
    status: "Paid",
  },
];

function DashboardPage() {
  return (
    <>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {summaryCards.map((card) => (
          <SummaryCard key={card.title} {...card} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <IncomeChart />
        <OutcomeChart />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {microStats.map((stat) => (
            <SmallStatCard key={stat.title} {...stat} />
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <BookChart />
        <StudentChart />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recently Registered Students</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Last five online registrations</p>
          </div>
          <button className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-600 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-300 dark:hover:border-blue-400 dark:hover:text-blue-300">
            Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 dark:bg-slate-900/70">
              <tr>
                <th className="px-5 py-3 text-left font-semibold text-slate-500 dark:text-slate-400">Student ID</th>
                <th className="px-5 py-3 text-left font-semibold text-slate-500 dark:text-slate-400">Name</th>
                <th className="px-5 py-3 text-left font-semibold text-slate-500 dark:text-slate-400">Program</th>
                <th className="px-5 py-3 text-left font-semibold text-slate-500 dark:text-slate-400">Registered</th>
                <th className="px-5 py-3 text-left font-semibold text-slate-500 dark:text-slate-400">Payment</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentStudents.map((student) => (
                <tr key={student.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-medium text-slate-700 dark:text-slate-200">{student.id}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{student.name}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{student.program}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{student.date}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        student.status === "Paid"
                          ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300"
                          : student.status === "Partial"
                          ? "bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-300"
                          : "bg-rose-100 text-rose-600 dark:bg-rose-500/10 dark:text-rose-300"
                      }`}
                    >
                      {student.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </>
  );
}

export default DashboardPage;
