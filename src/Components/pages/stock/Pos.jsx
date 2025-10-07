import React from "react";
import FormToolbar from "../../Layout/forms/FormToolbar";

const cartItems = [
  { name: "Graphite Pencil Set", qty: 3, price: 4.5 },
  { name: "Design Sketchbook", qty: 2, price: 12.9 },
  { name: "Adobe CC License", qty: 1, price: 19.9 },
];

function Pos() {
  const subtotal = cartItems.reduce((sum, item) => sum + item.qty * item.price, 0);
  const tax = subtotal * 0.07;
  const total = subtotal + tax;

  const handleToolbarAction = (action, payload) => {
    console.log("POS action", action, payload);
  };

  return (
    <div className="space-y-6">
      <FormToolbar
        entityName="POS orders"
        filterOptions={[
          { value: "all", label: "All channels" },
          { value: "in_store", label: "In store" },
          { value: "online", label: "Online" },
        ]}
        onAction={handleToolbarAction}
      />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Point of Sale</h3>
          <p className="text-sm text-slate-500 dark:text-slate-400">Quickly add products, apply discounts, and issue invoices.</p>
          <div className="mt-4 grid grid-cols-2 gap-3 text-xs">
            <button className="rounded-xl border border-dashed border-slate-300 px-3 py-2 font-semibold text-slate-500 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-600 dark:text-slate-300">
              Scan barcode
            </button>
            <button className="rounded-xl border border-dashed border-slate-300 px-3 py-2 font-semibold text-slate-500 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-600 dark:text-slate-300">
              Add manual item
            </button>
            <button className="rounded-xl border border-dashed border-slate-300 px-3 py-2 font-semibold text-slate-500 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-600 dark:text-slate-300">
              Member lookup
            </button>
            <button className="rounded-xl border border-dashed border-slate-300 px-3 py-2 font-semibold text-slate-500 transition hover:border-blue-400 hover:text-blue-500 dark:border-slate-600 dark:text-slate-300">
              Apply coupon
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
          <h3 className="text-lg font-semibold text-slate-900 dark:text-white">Cart Summary</h3>
          <div className="mt-4 space-y-3 text-sm">
            {cartItems.map((item) => (
              <div key={item.name} className="flex items-center justify-between rounded-xl border border-slate-200 px-4 py-3 dark:border-slate-700">
                <div>
                  <p className="font-medium text-slate-700 dark:text-slate-200">{item.name}</p>
                  <p className="text-xs text-slate-500 dark:text-slate-400">Qty {item.qty}</p>
                </div>
                <p className="font-semibold text-slate-600 dark:text-slate-300">
                  ${(item.qty * item.price).toFixed(2)}
                </p>
              </div>
            ))}
          </div>
          <div className="mt-6 space-y-2 text-sm text-slate-600 dark:text-slate-300">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between">
              <span>Tax (7%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-base font-semibold text-slate-900 dark:text-white">
              <span>Total</span>
              <span>${total.toFixed(2)}</span>
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 text-xs">
            <button className="rounded-full border border-slate-200 px-4 py-2 font-semibold text-slate-500 transition hover:border-slate-300 dark:border-slate-700 dark:text-slate-300">
              Print receipt
            </button>
            <button className="rounded-full bg-blue-600 px-4 py-2 font-semibold text-white transition hover:bg-blue-500">
              Complete sale
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

export default Pos;
