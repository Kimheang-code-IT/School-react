import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

function EmployeeRegister() {
  const handleToolbarAction = (action, payload) => {
    console.log("EmployeeRegister action", action, payload);
  };

  return (
    <form className="space-y-6 text-sm">
      <FormToolbar
        entityName="employees"
        filterOptions={[
          { value: "all", label: "All departments" },
          { value: "academics", label: "Academics" },
          { value: "finance", label: "Finance" },
          { value: "support", label: "Support" },
        ]}
        onAction={handleToolbarAction}
      />

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Employee Details</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Full name</span>
            <input type="text" placeholder="e.g. Dara Kim" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Department</span>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800">
              <option>Academics</option>
              <option>Student Affairs</option>
              <option>Finance</option>
              <option>Marketing</option>
              <option>Support</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Position</span>
            <input type="text" placeholder="Role / Title" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Email</span>
            <input type="email" placeholder="name@example.com" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Phone</span>
            <input type="tel" placeholder="(+855) 88 123 4567" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Identity Card</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Staff ID</span>
            <input type="text" value="EMP-2025-XXXX" readOnly className="rounded-lg border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-slate-500 dark:border-slate-600 dark:bg-slate-800/70" />
          </label>
          <label className="flex flex-col gap-2 md:col-span-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Upload photo</span>
            <input type="file" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
        </div>
        <p className="mt-3 text-xs text-slate-500 dark:text-slate-400">Printable ID card generated automatically after saving.</p>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Contract & Salary</h3>
        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-4">
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Start date</span>
            <input type="date" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Contract type</span>
            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800">
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Consultant</option>
            </select>
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Base salary</span>
            <input type="number" placeholder="$" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
          <label className="flex flex-col gap-2">
            <span className="text-xs font-medium uppercase tracking-wide text-slate-400 dark:text-slate-500">Bonus</span>
            <input type="number" placeholder="%" className="rounded-lg border border-slate-200 bg-white px-3 py-2 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 dark:border-slate-700 dark:bg-slate-800" />
          </label>
        </div>
        <div className="mt-6 flex justify-end gap-3 text-xs">
          <button type="reset" className="rounded-full border border-slate-200 px-4 py-2 font-semibold text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
            Clear form
          </button>
          <button type="submit" className="rounded-full bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500">
            Save employee
          </button>
        </div>
      </section>
    </form>
  );
}

export default EmployeeRegister;
