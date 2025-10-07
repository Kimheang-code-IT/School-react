import React from "react";
import SmallStatCard from "../../Layout/cards/SmallStatCard";
import FormToolbar from "../../Layout/forms/FormToolbar";

function ReportsMain() {
  const handleToolbarAction = (action, payload) => {
    console.log("ReportsMain action", action, payload);
  };

  return (
    <div className="space-y-6 text-sm">
      <FormToolbar
        entityName="reports"
        filterOptions={[
          { value: "all", label: "All modules" },
          { value: "student", label: "Student" },
          { value: "finance", label: "Finance" },
          { value: "attendance", label: "Attendance" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
        <SmallStatCard title="Reports generated" value="124" trend="Across all modules" progress={54} />
        <SmallStatCard title="Scheduled exports" value="12" trend="Automated weekly reports" progress={24} />
        <SmallStatCard title="Last export" value="Jun 02, 08:30" trend="Finance report emailed to board" progress={100} />
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Available Reports</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          {["Student", "Finance", "Attendance", "Book", "Stock"].map((type) => (
            <div key={type} className="rounded-xl border border-slate-200 px-4 py-4 transition hover:border-blue-400 dark:border-slate-700 dark:hover:border-blue-400">
              <p className="text-sm font-semibold text-slate-700 dark:text-slate-200">{type} Report</p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">Filter, export to PDF/Excel, share with stakeholders.</p>
              <button className="mt-4 rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-500 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-700 dark:text-slate-300">
                Open {type.toLowerCase()}
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default ReportsMain;
