import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { CheckIcon, moduleIcons } from "@/components/icons";
import { Container, PlanBadge } from "@/components/ui";
import { modules } from "@/lib/site";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Inventory, sales, purchasing, manufacturing, finance and user roles: everything ClearwaterERP does, module by module.",
  alternates: { canonical: "/features" },
};

export default function FeaturesPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <Container className="py-16 text-center sm:py-24">
          <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">Features</p>
          <h1 className="mx-auto mt-2 max-w-3xl text-4xl font-semibold tracking-tight text-balance text-slate-900 sm:text-5xl">
            Everything you need to run stock, sales and purchasing
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg text-slate-600">
            Each module works on its own and with every other one. Here is what you get.
          </p>
          <nav aria-label="Modules" className="mt-10 flex flex-wrap justify-center gap-2">
            {modules.map((m) => (
              <a
                key={m.key}
                href={`#${m.key}`}
                className="rounded-full bg-white px-4 py-1.5 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:text-brand-700 hover:ring-brand-300"
              >
                {m.name}
              </a>
            ))}
          </nav>
        </Container>
      </section>

      <Container className="divide-y divide-slate-200">
        {modules.map((m, i) => {
          const Icon = moduleIcons[m.key];
          return (
            <section key={m.key} id={m.key} className="grid scroll-mt-20 gap-10 py-16 sm:py-20 lg:grid-cols-2 lg:gap-16">
              <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                <div className="flex items-center gap-3">
                  <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-600 text-white">
                    <Icon className="size-5" />
                  </span>
                  {m.plan && <PlanBadge plan={m.plan} />}
                </div>
                <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900">{m.name}</h2>
                <p className="mt-2 text-lg font-medium text-brand-700">{m.tagline}</p>
                <p className="mt-4 text-lg text-slate-600">{m.description}</p>
              </div>
              <ul className={`space-y-4 self-center rounded-2xl bg-slate-50 p-8 ring-1 ring-slate-200 ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                {m.points.map((p) => (
                  <li key={p} className="flex gap-3 text-slate-700">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-brand-100 text-brand-700">
                      <CheckIcon className="size-3.5" />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </section>
          );
        })}
      </Container>

      <CtaBand />
    </>
  );
}
