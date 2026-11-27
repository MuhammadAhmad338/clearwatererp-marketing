// Everything the marketing pages say about the product lives here, so copy and links change in one place.

const trimSlash = (url: string) => url.replace(/\/+$/, "");

export const SITE_URL = trimSlash(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3001");
export const APP_URL = trimSlash(process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000");

export const links = {
  register: `${APP_URL}/register`,
  login: `${APP_URL}/login`,
};

/** Optional support contacts (set in .env.local). The contact page hides whichever is missing. */
export const support = {
  whatsApp: process.env.NEXT_PUBLIC_SUPPORT_WHATSAPP || null,
  email: process.env.NEXT_PUBLIC_SUPPORT_EMAIL || null,
};

export function whatsAppHref(number: string, text?: string) {
  const digits = number.replace(/\D/g, "");
  return `https://wa.me/${digits}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
}

export const nav = [
  { href: "/features", label: "Features" },
  { href: "/pricing", label: "Pricing" },
  { href: "/contact", label: "Contact" },
];

export type ModuleKey = "inventory" | "sales" | "purchasing" | "manufacturing" | "finance" | "admin";

export type Module = {
  key: ModuleKey;
  name: string;
  tagline: string;
  description: string;
  points: string[];
  /** Shown as a badge when the module isn't on every plan. */
  plan?: "Plus" | "Pro";
};

export const modules: Module[] = [
  {
    key: "inventory",
    name: "Inventory",
    tagline: "Know what you have, and where.",
    description:
      "Products, stock levels and every movement across all your warehouses, updated the moment goods arrive or leave.",
    points: [
      "Products with categories, units and barcodes",
      "Live stock levels per warehouse (godown)",
      "Low-stock list so you reorder in time",
      "Opening stock, adjustments and transfers between warehouses",
      "Full movement history for every item",
    ],
  },
  {
    key: "sales",
    name: "Sales",
    tagline: "From order to payment received.",
    description:
      "Take orders, deliver against challans, invoice and collect. Every customer has a running statement you can share.",
    points: [
      "Sales orders, delivery challans and invoices",
      "Sales returns that put stock back automatically",
      "Customer statements, receipts and adjustments",
      "Print-ready A4 documents",
    ],
  },
  {
    key: "purchasing",
    name: "Purchasing",
    tagline: "Buy right, pay on time.",
    description:
      "Raise purchase orders, receive goods straight into a bill, and keep every supplier balance accurate.",
    points: [
      "Purchase orders with approval",
      "“Receive goods” turns an order into a draft bill",
      "Post or void bills, and record purchase returns",
      "Supplier statements and payments",
    ],
  },
  {
    key: "manufacturing",
    name: "Manufacturing",
    tagline: "Turn raw material into finished goods.",
    description:
      "Bills of materials and production orders that consume components and add finished stock, with wastage tracked.",
    points: [
      "Bills of materials for every product you make",
      "Production orders that move stock for you",
      "Wastage report to spot where material goes",
      "Contracts and payroll for industry teams",
    ],
    plan: "Pro",
  },
  {
    key: "finance",
    name: "Finance",
    tagline: "The numbers behind the business.",
    description:
      "Record expenses on Plus. On Pro, add accounts, cheque management and financial statements.",
    points: [
      "Expenses (Plus and Pro)",
      "Chart of accounts and cheques (Pro)",
      "Financial statements (Pro)",
    ],
    plan: "Plus",
  },
  {
    key: "admin",
    name: "Users & roles",
    tagline: "The right access for every person.",
    description:
      "Invite your team and decide exactly what each role can see and change, down to who may post or void a bill.",
    points: [
      "Custom roles with fine-grained permissions",
      "Buttons explain why they are disabled",
      "Company profile and subscription in one place",
    ],
  },
];

export type Plan = {
  name: "Starter" | "Plus" | "Pro";
  /** e.g. "Rs 2,500". null shows "Contact us" until you set a price. */
  price: string | null;
  period: string;
  description: string;
  highlights: string[];
  featured?: boolean;
};

export const plans: Plan[] = [
  {
    name: "Starter",
    price: null,
    period: "per month",
    description: "For a single owner running one shop or warehouse.",
    highlights: [
      "1 user",
      "1 warehouse",
      "Unlimited products",
      "Inventory, sales and purchasing",
      "Customer and supplier statements",
    ],
  },
  {
    name: "Plus",
    price: null,
    period: "per month",
    description: "For growing teams with more than one location.",
    highlights: [
      "Unlimited users",
      "Unlimited warehouses",
      "Everything in Starter",
      "Stock transfers between warehouses",
      "Custom roles and permissions",
      "Expenses",
    ],
    featured: true,
  },
  {
    name: "Pro",
    price: null,
    period: "per month",
    description: "For manufacturers and businesses that need full accounts.",
    highlights: [
      "Everything in Plus",
      "Accounts and financial statements",
      "Cheque management",
      "Manufacturing: BOMs, production, wastage",
      "Contracts and payroll",
    ],
  },
];

/** Rows of the pricing comparison table. true = included, false = not, string = a limit. */
export const comparison: { group: string; rows: { label: string; values: [boolean | string, boolean | string, boolean | string] }[] }[] = [
  {
    group: "Limits",
    rows: [
      { label: "Users", values: ["1", "Unlimited", "Unlimited"] },
      { label: "Warehouses", values: ["1", "Unlimited", "Unlimited"] },
      { label: "Products", values: ["Unlimited", "Unlimited", "Unlimited"] },
    ],
  },
  {
    group: "Core modules",
    rows: [
      { label: "Products, stock levels and movements", values: [true, true, true] },
      { label: "Sales orders, challans, invoices, returns", values: [true, true, true] },
      { label: "Purchase orders, bills, returns", values: [true, true, true] },
      { label: "Customer and supplier statements", values: [true, true, true] },
      { label: "Printable A4 documents", values: [true, true, true] },
      { label: "Stock transfers between warehouses", values: [false, true, true] },
      { label: "Team roles and permissions", values: [false, true, true] },
    ],
  },
  {
    group: "Finance",
    rows: [
      { label: "Expenses", values: [false, true, true] },
      { label: "Accounts", values: [false, false, true] },
      { label: "Cheques", values: [false, false, true] },
      { label: "Financial statements", values: [false, false, true] },
    ],
  },
  {
    group: "Industry",
    rows: [
      { label: "Manufacturing (BOMs, production orders, wastage)", values: [false, false, true] },
      { label: "Contracts", values: [false, false, true] },
      { label: "Payroll", values: [false, false, true] },
    ],
  },
];

export const faqs = [
  {
    q: "Do I need to install anything?",
    a: "No. ClearwaterERP runs in your browser on any computer, tablet or phone. Your whole team works on the same live data.",
  },
  {
    q: "Can I move from Starter to Plus or Pro later?",
    a: "Yes. Your products, stock and history stay exactly where they are; the extra modules simply appear in your sidebar when your plan changes.",
  },
  {
    q: "What happens if my subscription runs out?",
    a: "Nothing is deleted. You get a reminder a week before, and after the paid-until date your company switches to read-only until you renew, so you can still look up anything you need.",
  },
  {
    q: "Can I control what my staff can see?",
    a: "Yes. Create roles such as “Sales” or “Store keeper” and choose exactly which screens and actions each one has, for example who may post or void a bill.",
  },
  {
    q: "Can I print invoices and challans?",
    a: "Every sales and purchase document has a clean A4 print view you can print or save as PDF straight from the browser.",
  },
  {
    q: "How do I get started?",
    a: "Create your company from the sign-up page, or message us and we will set it up with you. You can add products and opening stock on the first day.",
  },
];
