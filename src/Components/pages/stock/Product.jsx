import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const products = [
  { sku: "BK-0012", name: "Data Structures Textbook", stock: 42, price: 45, supplier: "EduPress" },
  { sku: "ST-4401", name: "Graphite Pencil Set", stock: 320, price: 4.5, supplier: "Campus Mart" },
  { sku: "EQ-2003", name: "Chemistry Lab Kit", stock: 18, price: 120, supplier: "LabPro" },
  { sku: "SW-6001", name: "Adobe CC License", stock: 80, price: 19.9, supplier: "Adobe" },
];

function Product() {
  const handleToolbarAction = (action, payload) => {
    console.log("Product action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="products"
        filterOptions={[
          { value: "all", label: "All suppliers" },
          { value: "edupress", label: "EduPress" },
          { value: "labpro", label: "LabPro" },
          { value: "adobe", label: "Adobe" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-900">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <div>
            <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Product Catalogue</h3>
            <p className="text-sm text-slate-500 dark:text-slate-400">Upload images, maintain stock counts, and map suppliers.</p>
          </div>
          <button className="rounded-full bg-blue-600 px-4 py-2 text-xs font-semibold text-white transition hover:bg-blue-500">
            Add product
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-sm dark:divide-slate-800">
            <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-5 py-3 text-left font-semibold">SKU</th>
                <th className="px-5 py-3 text-left font-semibold">Name</th>
                <th className="px-5 py-3 text-left font-semibold">Stock</th>
                <th className="px-5 py-3 text-left font-semibold">Price</th>
                <th className="px-5 py-3 text-left font-semibold">Supplier</th>
                <th className="px-5 py-3 text-left font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {products.map((product) => (
                <tr key={product.sku} className="hover:bg-slate-50 dark:hover:bg-slate-800/60">
                  <td className="px-5 py-3 font-semibold text-slate-700 dark:text-slate-200">{product.sku}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{product.name}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">{product.stock}</td>
                  <td className="px-5 py-3 text-slate-600 dark:text-slate-300">${product.price.toFixed(2)}</td>
                  <td className="px-5 py-3 text-slate-500 dark:text-slate-400">{product.supplier}</td>
                  <td className="px-5 py-3">
                    <div className="flex gap-2 text-xs">
                      <button className="rounded-full border border-slate-200 px-3 py-1 text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
                        Edit
                      </button>
                      <button className="rounded-full border border-rose-200 px-3 py-1 text-rose-500 transition hover:border-rose-300 dark:border-rose-500/40 dark:text-rose-300">
                        Remove
                      </button>
                    </div>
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

export default Product;
