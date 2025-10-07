import React from "react";
import SummaryCard from "../../Layout/cards/SummaryCard";
import SmallStatCard from "../../Layout/cards/SmallStatCard";
import FormToolbar from "../../Layout/forms/FormToolbar";

const summary = [
  { title: "Active Products", value: "1,240", accent: "blue", change: "+4.2%" },
  { title: "Low Stock Alerts", value: "28", accent: "amber", change: "-1.3%", changeLabel: "Week over week" },
  { title: "Suppliers", value: "46", accent: "emerald", change: "+2 New" },
];

const purchaseTimeline = [
  { date: "Jun 02", detail: "Restocked textbooks (120 units)", amount: "$5,400" },
  { date: "Jun 01", detail: "Science lab kits (60 units)", amount: "$3,250" },
  { date: "May 30", detail: "Library RFID tags (500 units)", amount: "$1,100" },
];

function StockMain() {
  const handleToolbarAction = (action, payload) => {
    console.log("StockMain action", action, payload);
  };

  return (
    <>
      <FormToolbar
        entityName="inventory records"
        filterOptions={[
          { value: "all", label: "All categories" },
          { value: "books", label: "Books" },
          { value: "stationery", label: "Stationery" },
          { value: "equipment", label: "Equipment" },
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
          title="Real-time Inventory"
          value="98.4% accuracy"
          badge="IoT"
          trend="Last sync 5 minutes ago across all kiosks"
          progress={98}
        />
        <SmallStatCard
          title="Barcode Scans"
          value="2,480"
          badge="POS"
          trend="Top device: Library Checkout #2"
          progress={64}
        />
        <SmallStatCard
          title="Profit Margin"
          value="32%"
          badge="Trailing 30d"
          trend="POS and online store combined"
          progress={32}
        />
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Recent Purchases</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Procurement files ready for export.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Export Excel
          </button>
        </div>
        <div className="mt-4 space-y-4">
          {purchaseTimeline.map((entry) => (
            <div key={entry.date} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 text-sm dark:border-slate-700">
              <div>
                <p className="font-medium text-slate-700 dark:text-slate-200">{entry.detail}</p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{entry.date}</p>
              </div>
              <p className="text-sm font-semibold text-slate-600 dark:text-slate-300">{entry.amount}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}

export default StockMain;
