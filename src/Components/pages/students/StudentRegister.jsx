import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const programs = ["Computer Science", "Business Analytics", "Finance", "Marketing", "Design"];

function StudentRegister() {
  const handleToolbarAction = (action, payload) => {
    console.log("StudentRegister action", action, payload);
  };

  return (
    <form className="space-y-6 text-sm">
      <FormToolbar
        entityName="students"
        filterOptions={[
          { value: "all", label: "All programmes" },
          { value: "pending", label: "Pending review" },
          { value: "approved", label: "Approved" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <header className="mb-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Student Profile</h3>
          <p className="text-slate-500 dark:text-slate-400">Capture core identity information for the student.</p>
        </header>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Full name</span>
            <input type="text" placeholder="e.g. Maya Johnson" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Email</span>
            <input type="email" placeholder="name@example.com" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Contact number</span>
            <input type="tel" placeholder="(+855) 12 345 678" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Guardian</span>
            <input type="text" placeholder="Parent or legal guardian" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <header className="mb-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Academic Placement</h3>
          <p className="text-slate-500 dark:text-slate-400">Assign the student to a programme and class.</p>
        </header>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Programme</span>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800">
              <option>Select programme</option>
              {programs.map((program) => (
                <option key={program}>{program}</option>
              ))}
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Start date</span>
            <input type="date" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Student ID</span>
            <input type="text" value="STU-2025-XXXX" readOnly className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-slate-500 dark:border-slate-600 dark:bg-slate-800/70" />
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Class assignment</span>
            <input type="text" placeholder="Select or create class" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <header className="mb-6">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Payment Preferences</h3>
          <p className="text-slate-500 dark:text-slate-400">Set tuition plan, discounts, and invoice delivery.</p>
        </header>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Fee plan</span>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800">
              <option>Monthly</option>
              <option>Quarterly</option>
              <option>Yearly</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Scholarship</span>
            <input type="number" min="0" max="100" placeholder="%" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Invoice method</span>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800">
              <option>Email</option>
              <option>SMS</option>
              <option>Printed</option>
            </select>
          </label>
        </div>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs text-slate-500 dark:text-slate-400">
            PDF receipt and welcome pack will be generated automatically.
          </p>
          <div className="flex gap-3">
            <button type="reset" className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
              Clear form
            </button>
            <button type="submit" className="rounded-full bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-500">
              Submit registration
            </button>
          </div>
        </div>
      </section>
    </form>
  );
}

export default StudentRegister;
