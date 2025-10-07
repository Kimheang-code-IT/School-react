import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const categories = [
  { name: "Textbooks", items: 420, description: "Core course materials across faculties" },
  { name: "Stationery", items: 280, description: "Inventory for campus store and admin" },
  { name: "Lab Equipment", items: 96, description: "Science kits, sensors, and safety gear" },
  { name: "Digital Licenses", items: 54, description: "Software subscriptions and eBooks" },
];

function Category() {
  const handleToolbarAction = (action, payload) => {
    console.log("Category action", action, payload);
  };

  return (
    <section className="space-y-6">
      <FormToolbar
        entityName="categories"
        filterOptions={[
          { value: "all", label: "All types" },
          { value: "books", label: "Books" },
          { value: "digital", label: "Digital" },
          { value: "equipment", label: "Equipment" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {categories.map((category) => (
          <div key={category.name} className="rounded-2xl border border-slate-200 bg-white p-6 text-sm shadow-sm transition hover:-translate-y-1 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{category.name}</h3>
            <p className="mt-2 text-slate-500 dark:text-slate-400">{category.description}</p>
            <p className="mt-4 text-sm font-semibold text-blue-600 dark:text-blue-300">{category.items} tracked items</p>
            <div className="mt-6 flex gap-2 text-xs">
              <button className="rounded-full border border-slate-200 px-4 py-2 font-semibold text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
                Manage
              </button>
              <button className="rounded-full bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500">
                Add item
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Category;
