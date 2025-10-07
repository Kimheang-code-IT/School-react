import React from "react";
import SummaryCard from "../../Layout/cards/SummaryCard";
import SmallStatCard from "../../Layout/cards/SmallStatCard";
import FormToolbar from "../../Layout/forms/FormToolbar";

const summary = [
  { title: "Employees", value: "186", accent: "indigo", change: "+3 new" },
  { title: "Attendance", value: "94.2%", accent: "emerald", change: "+1.5%" },
  { title: "Open Shifts", value: "12", accent: "amber", change: "-4" },
];

const announcements = [
  { title: "Payroll closes", detail: "Submit approvals by Jun 08 18:00", category: "Payroll" },
  { title: "New staff onboarding", detail: "Orientation scheduled Jun 10", category: "HR" },
  { title: "Policy update", detail: "Remote work checklist updated", category: "Admin" },
];

function EmployeeMain() {
  const handleToolbarAction = (action, payload) => {
    console.log("EmployeeMain action", action, payload);
  };

  return (
    <>
      <FormToolbar
        entityName="employees"
        filterOptions={[
          { value: "all", label: "All teams" },
          { value: "hr", label: "HR" },
          { value: "finance", label: "Finance" },
          { value: "academics", label: "Academics" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {summary.map((stat) => (
          <SummaryCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <SmallStatCard
          title="Attendance Alerts"
          value="9 exceptions"
          trend="Most absences from Support team"
          badge="Today"
          progress={72}
        />
        <SmallStatCard
          title="Training Completion"
          value="86%"
          trend="Security refresher pending for 26 staff"
          badge="Quarter"
          progress={86}
        />
        <SmallStatCard
          title="Leave Balance"
          value="Average 7.6 days"
          trend="Auto sync with HRIS complete"
          badge="FY2025"
          progress={60}
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Announcements</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Share updates with departments and staff.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Create bulletin
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {announcements.map((item) => (
            <div key={item.title} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">{item.title}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.detail}</p>
              </div>
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-500 dark:bg-slate-800 dark:text-slate-300">
                {item.category}
              </span>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default EmployeeMain;
