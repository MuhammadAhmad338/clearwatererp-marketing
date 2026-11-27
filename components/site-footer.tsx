import Link from "next/link";
import { Container, Logo } from "@/components/ui";
import { support, whatsAppHref } from "@/lib/site";

const columns = [
  {
    title: "Product",
    items: [
      { href: "/features", label: "Features" },
      { href: "/features#inventory", label: "Inventory" },
      { href: "/features#sales", label: "Sales" },
      { href: "/features#purchasing", label: "Purchasing" },
      { href: "/features#manufacturing", label: "Manufacturing" },
    ],
  },
  {
    title: "Company",
    items: [
      { href: "/pricing", label: "Pricing" },
      { href: "/contact", label: "Contact" },
      { href: "/pricing#faq", label: "FAQ" },
    ],
  },
  {
    title: "Get in touch",
    items: [
      ...(support.whatsApp ? [{ href: whatsAppHref(support.whatsApp), label: `WhatsApp ${support.whatsApp}` }] : []),
      ...(support.email ? [{ href: `mailto:${support.email}`, label: support.email }] : []),
    ],
  },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container className="py-12 sm:py-16">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-4 text-sm text-slate-600">
              Inventory, sales, purchasing and finance in one simple online ERP for growing businesses.
            </p>
          </div>
          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-slate-900">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.items.map((item) => (
                  <li key={item.label}>
                    {item.href.startsWith("/") ? (
                      <Link href={item.href} className="text-sm text-slate-600 hover:text-slate-900">
                        {item.label}
                      </Link>
                    ) : (
                      <a href={item.href} className="text-sm [overflow-wrap:anywhere] text-slate-600 hover:text-slate-900">
                        {item.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-slate-200 pt-8 text-sm text-slate-500">
          © {new Date().getFullYear()} ClearwaterERP. All rights reserved.
        </div>
      </Container>
    </footer>
  );
}
