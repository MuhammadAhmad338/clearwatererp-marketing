import { BoxIcon, ChartIcon, ReceiptIcon, ShieldIcon, TruckIcon, WarehouseIcon } from "@/components/icons";

// An illustrative, non-interactive picture of the app's dashboard, drawn with Tailwind so it stays crisp
// and never goes out of date like a screenshot would. The figures are sample data.

const sidebar = [
  { label: "Dashboard", icon: ChartIcon, active: true },
  { label: "Products", icon: BoxIcon },
  { label: "Warehouses", icon: WarehouseIcon },
  { label: "Invoices", icon: ReceiptIcon },
  { label: "Purchases", icon: TruckIcon },
  { label: "Roles", icon: ShieldIcon },
];

const stats = [
  { label: "Stock value", value: "4.82M", delta: "+6.1%" },
  { label: "Open orders", value: "37", delta: "+4" },
  { label: "Receivable", value: "1.27M", delta: "-2.3%" },
];

const bars = [38, 52, 45, 61, 57, 72, 66, 80, 74, 88, 83, 95];

const lowStock = [
  { name: "Steel hinge 3″", qty: 14, min: 50 },
  { name: "Teak plank 6ft", qty: 8, min: 20 },
  { name: "Wood glue 1L", qty: 5, min: 12 },
];

export function ProductPreview() {
  return (
    <div
      role="img"
      aria-label="Preview of the ClearwaterERP dashboard showing stock value, open orders, monthly sales and low-stock items"
      className="overflow-hidden rounded-xl bg-white shadow-2xl ring-1 shadow-brand-900/10 ring-slate-900/10"
    >
      {/* Window chrome */}
      <div className="flex items-center gap-1.5 border-b border-slate-200 bg-slate-50 px-3 py-2 sm:gap-2 sm:px-4 sm:py-2.5">
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="size-2.5 rounded-full bg-slate-300" />
        <span className="size-2.5 rounded-full bg-slate-300" />
        <div className="ml-3 hidden h-5 flex-1 max-w-xs rounded bg-white ring-1 ring-slate-200 sm:block" />
      </div>

      <div className="flex text-left">
        {/* Sidebar */}
        <div className="hidden w-44 shrink-0 border-r border-slate-200 bg-slate-50/60 p-3 sm:block">
          <ul className="space-y-0.5">
            {sidebar.map(({ label, icon: I, active }) => (
              <li
                key={label}
                className={`flex items-center gap-2 rounded-md px-2 py-1.5 text-xs font-medium ${
                  active ? "bg-brand-50 text-brand-700" : "text-slate-500"
                }`}
              >
                <I className="size-3.5" />
                {label}
              </li>
            ))}
          </ul>
        </div>

        {/* Content */}
        <div className="min-w-0 flex-1 space-y-3 p-3 sm:space-y-4 sm:p-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-semibold text-slate-900">Good morning</div>
              <div className="text-xs text-slate-500">Here is how the business is doing today</div>
            </div>
            <div className="hidden rounded-md bg-brand-600 px-2.5 py-1 text-xs font-medium text-white sm:block">
              New invoice
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            {stats.map((s) => (
              <div key={s.label} className="rounded-lg border border-slate-200 p-2 sm:p-3">
                <div className="truncate text-[11px] text-slate-500">{s.label}</div>
                <div className="mt-0.5 text-sm font-semibold text-slate-900 sm:mt-1 sm:text-lg">{s.value}</div>
                <div className={`text-[11px] font-medium ${s.delta.startsWith("-") ? "text-rose-600" : "text-emerald-600"}`}>
                  {s.delta}
                </div>
              </div>
            ))}
          </div>

          <div className="grid gap-2 sm:gap-3 md:grid-cols-5">
            <div className="rounded-lg border border-slate-200 p-2.5 sm:p-3 md:col-span-3">
              <div className="text-xs font-medium text-slate-700">Sales, last 12 months</div>
              <div className="mt-2 flex h-16 items-end gap-1 sm:mt-3 sm:h-24 sm:gap-1.5">
                {bars.map((h, i) => (
                  <div
                    key={i}
                    className={`flex-1 rounded-t ${i === bars.length - 1 ? "bg-brand-600" : "bg-brand-200"}`}
                    style={{ height: `${h}%` }}
                  />
                ))}
              </div>
            </div>
            <div className="hidden rounded-lg border border-slate-200 p-3 sm:block md:col-span-2">
              <div className="text-xs font-medium text-slate-700">Low stock</div>
              <ul className="mt-2 space-y-2">
                {lowStock.map((item) => (
                  <li key={item.name}>
                    <div className="flex justify-between text-[11px]">
                      <span className="truncate text-slate-600">{item.name}</span>
                      <span className="font-medium text-amber-600">{item.qty}</span>
                    </div>
                    <div className="mt-1 h-1 rounded-full bg-slate-100">
                      <div className="h-1 rounded-full bg-amber-400" style={{ width: `${(item.qty / item.min) * 100}%` }} />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
