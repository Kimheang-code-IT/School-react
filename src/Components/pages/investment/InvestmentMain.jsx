import React from "react";
import SummaryCard from "../../Layout/cards/SummaryCard";
import SmallStatCard from "../../Layout/cards/SmallStatCard";
import FormToolbar from "../../Layout/forms/FormToolbar";

const summary = [
  { title: "Active Members", value: "42", change: "+2 new", accent: "indigo" },
  { title: "Capital Raised", value: "$920,000", change: "+$45,000", accent: "emerald" },
  { title: "Operational Expenses", value: "$68,400", change: "-4.2%", accent: "rose" },
];

const contributions = [
  { name: "Chan Dara", amount: "$15,000", date: "Jun 02", type: "Equity" },
  { name: "Sokha Group", amount: "$28,000", date: "May 28", type: "Partnership" },
  { name: "Kim Holdings", amount: "$12,000", date: "May 25", type: "Loan" },
];

function InvestmentMain() {
  const handleToolbarAction = (action, payload) => {
    console.log("InvestmentMain action", action, payload);
  };

  return (
    <>
      <FormToolbar
        entityName="investment records"
        filterOptions={[
          { value: "all", label: "All types" },
          { value: "equity", label: "Equity" },
          { value: "loan", label: "Loan" },
          { value: "partnership", label: "Partnership" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
        {summary.map((stat) => (
          <SummaryCard key={stat.title} {...stat} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <SmallStatCard title="Expense Distribution" value="Facilities 32%" trend="Utilities, rent, and maintenance" progress={32} />
        <SmallStatCard title="Members Engaged" value="28 active" trend="12 accessing dashboard weekly" progress={70} />
        <SmallStatCard title="Return on Investment" value="18.6%" trend="Trailing 12 months" progress={58} />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Contributions</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Maintain investor history and supporting documents.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Add contribution
          </button>
        </div>
        <div className="mt-4 space-y-3">
          {contributions.map((item) => (
            <div key={item.name} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-700">
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">{item.name}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{item.type} · {item.date}</p>
              </div>
              <p className="font-semibold text-slate-600 dark:text-slate-300">{item.amount}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default InvestmentMain;
