import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const members = [
  { name: "Chan Dara", email: "chan.dara@example.com", joined: "2023-08-14", status: "Active", contribution: "$150,000" },
  { name: "Sokha Group", email: "info@sokhagroup.com", joined: "2024-02-01", status: "Active", contribution: "$280,000" },
  { name: "Kim Holdings", email: "finance@kimholdings.com", joined: "2023-11-22", status: "Dormant", contribution: "$90,000" },
];

function Members() {
  const handleToolbarAction = (action, payload) => {
    console.log("Members action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="members"
        filterOptions={[
          { value: "all", label: "All statuses" },
          { value: "active", label: "Active" },
          { value: "dormant", label: "Dormant" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Members</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Investor profiles with contribution history.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Add member
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">Name</th>
                <th className="px-5 py-3 text-left font-semibold">Email</th>
                <th className="px-5 py-3 text-left font-semibold">Joined</th>
                <th className="px-5 py-3 text-left font-semibold">Contribution</th>
                <th className="px-5 py-3 text-left font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {members.map((member) => (
                <tr key={member.name} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{member.name}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{member.email}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{member.joined}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{member.contribution}</td>
                  <td className="px-5 py-3">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        member.status === "Active"
                          ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:text-emerald-300"
                          : "bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-300"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Members;
