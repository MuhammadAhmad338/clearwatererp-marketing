import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import {
  ArrowRightIcon,
  BellIcon,
  FactoryIcon,
  GlobeIcon,
  PrinterIcon,
  ShieldIcon,
  StoreIcon,
  TruckIcon,
  WarehouseIcon,
  moduleIcons,
} from "@/components/icons";
import { PricingCards } from "@/components/pricing-cards";
import { ProductPreview } from "@/components/product-preview";
import { ButtonLink, Container, PlanBadge, SectionHeading } from "@/components/ui";
import { modules } from "@/lib/site";

const steps = [
  {
    title: "Create your company",
    body: "Sign up in a minute. Add your warehouses, product categories and units.",
  },
  {
    title: "Load products and opening stock",
    body: "Enter what you have on hand today so every report starts from the right numbers.",
  },
  {
    title: "Buy, sell and grow",
    body: "Raise orders, deliver, invoice and collect. Stock and balances update by themselves.",
  },
];

const benefits = [
  { icon: GlobeIcon, title: "Works anywhere", body: "Runs in the browser on any computer, tablet or phone. Nothing to install." },
  { icon: WarehouseIcon, title: "Multi-warehouse", body: "See stock per godown and move goods between them with a transfer." },
  { icon: ShieldIcon, title: "Role-based access", body: "Decide who can view, create, post or void, screen by screen." },
  { icon: PrinterIcon, title: "Print-ready documents", body: "Clean A4 invoices, challans, bills and statements in one click." },
  { icon: BellIcon, title: "Low-stock alerts", body: "A live list of items below their reorder level, before you run out." },
  { icon: TruckIcon, title: "Order to bill", body: "Receive goods against a purchase order and the draft bill fills itself in." },
];

const industries = [
  {
    icon: StoreIcon,
    title: "Traders & wholesalers",
    body: "Fast invoicing, customer credit and statements, and accurate stock across shops and godowns.",
  },
  {
    icon: TruckIcon,
    title: "Distributors",
    body: "Sales orders, delivery challans and receipts that keep every route and customer balance in check.",
  },
  {
    icon: FactoryIcon,
    title: "Manufacturers",
    body: "Bills of materials, production orders and wastage tracking for furniture and other made-to-order goods.",
  },
];

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 -z-10 h-[30rem] sm:h-[38rem] bg-gradient-to-b from-brand-50 via-brand-50/40 to-white"
        />
        <div
          aria-hidden="true"
          className="absolute top-[-10rem] left-1/2 -z-10 size-[28rem] sm:size-[48rem] -translate-x-1/2 rounded-full bg-brand-200/40 blur-3xl"
        />
        <Container className="pt-10 pb-14 sm:pt-24 sm:pb-20 lg:pb-28">
          <div className="mx-auto max-w-3xl text-center">
            <Link
              href="/features#manufacturing"
              className="inline-flex max-w-full items-center gap-2 rounded-full bg-white py-1 pr-3 pl-1 text-xs text-slate-600 ring-1 ring-slate-200 hover:ring-slate-300 sm:pl-1.5 sm:text-sm"
            >
              <span className="rounded-full bg-brand-600 px-2 py-0.5 text-xs font-semibold text-white">Pro</span>
              <span className="truncate">
                Manufacturing<span className="hidden min-[400px]:inline">, payroll and contracts</span>
                <span className="min-[400px]:hidden"> and more</span>
              </span>
              <ArrowRightIcon className="size-3.5 shrink-0" />
            </Link>
            <h1 className="mt-5 text-[2.125rem] leading-[1.1] font-semibold tracking-tight text-balance text-slate-900 sm:mt-6 sm:text-6xl">
              Run your whole business <span className="block text-brand-600 sm:inline">from one place</span>
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-pretty text-slate-600 sm:mt-6 sm:text-xl">
              ClearwaterERP brings inventory, sales, purchasing and finance together in one simple online system, so
              you always know what you have, what you are owed and what you owe.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-10 sm:flex sm:justify-center">
              <ButtonLink href="/contact" size="lg" className="px-3 sm:px-5">
                Contact us
                <ArrowRightIcon className="size-4" />
              </ButtonLink>
              <ButtonLink href="/features" variant="secondary" size="lg" className="px-3 sm:px-5">
                <span className="sm:hidden">Features</span>
                <span className="hidden sm:inline">See all features</span>
              </ButtonLink>
            </div>
            <p className="mt-4 text-xs text-slate-500 sm:text-sm">No installation. Works on any device.</p>
          </div>

          <div className="mx-auto mt-10 max-w-5xl sm:mt-20">
            <ProductPreview />
          </div>
        </Container>
      </section>

      {/* Modules */}
      <section id="modules" className="scroll-mt-20 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Everything connected"
            title="One system instead of five"
            description="Every module shares the same products, customers and suppliers. Sell an item and stock, the customer statement and your reports all update together."
          />
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {modules.map((m) => {
              const Icon = moduleIcons[m.key];
              return (
                <Link
                  key={m.key}
                  href={`/features#${m.key}`}
                  className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-300 hover:shadow-lg hover:shadow-brand-900/5"
                >
                  <div className="flex items-start justify-between">
                    <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition group-hover:bg-brand-600 group-hover:text-white">
                      <Icon className="size-5" />
                    </span>
                    {m.plan && <PlanBadge plan={m.plan} />}
                  </div>
                  <h3 className="mt-5 text-lg font-semibold text-slate-900">{m.name}</h3>
                  <p className="mt-1 text-sm font-medium text-brand-700">{m.tagline}</p>
                  <p className="mt-3 text-sm text-slate-600">{m.description}</p>
                  <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                    Learn more
                    <ArrowRightIcon className="size-3.5 transition group-hover:translate-x-0.5" />
                  </span>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* Benefits */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
            <SectionHeading
              align="left"
              eyebrow="Built for daily work"
              title="The details that save you hours every week"
              description="ClearwaterERP is made for the people who use it all day: store keepers, sales staff, accountants and owners."
            />
            <dl className="grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {benefits.map(({ icon: Icon, title, body }) => (
                <div key={title} className="flex gap-4">
                  <Icon className="mt-0.5 size-6 shrink-0 text-brand-600" />
                  <div>
                    <dt className="font-semibold text-slate-900">{title}</dt>
                    <dd className="mt-1 text-sm text-slate-600">{body}</dd>
                  </div>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="Getting started" title="Up and running on day one" />
          <ol className="mt-14 grid gap-8 md:grid-cols-3">
            {steps.map((s, i) => (
              <li key={s.title} className="relative rounded-2xl border border-slate-200 p-6">
                <span className="inline-flex size-9 items-center justify-center rounded-full bg-brand-600 text-sm font-semibold text-white">
                  {i + 1}
                </span>
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 text-slate-600">{s.body}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* Industries */}
      <section className="bg-brand-950 py-20 text-white sm:py-28">
        <Container>
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-brand-300 uppercase">Who it is for</p>
            <h2 className="mt-2 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              Made for businesses that move real goods
            </h2>
          </div>
          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {industries.map(({ icon: Icon, title, body }) => (
              <div key={title} className="rounded-2xl bg-white/5 p-6 ring-1 ring-white/10">
                <Icon className="size-7 text-brand-300" />
                <h3 className="mt-4 text-lg font-semibold">{title}</h3>
                <p className="mt-2 text-brand-100/90">{body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-20 py-20 sm:py-28">
        <Container>
          <SectionHeading
            eyebrow="Pricing"
            title="A plan for every stage"
            description="Start with one user and one warehouse. Add your team, more locations and more modules when you need them."
          />
          <div className="mt-14">
            <PricingCards />
          </div>
          <p className="mt-10 text-center text-sm text-slate-600">
            <Link href="/pricing" className="font-medium text-brand-700 hover:text-brand-800">
              Compare every feature
            </Link>
          </p>
        </Container>
      </section>

      {/* FAQ */}
      <section className="bg-slate-50 py-20 sm:py-28">
        <Container>
          <SectionHeading eyebrow="FAQ" title="Questions, answered" />
          <div className="mt-12">
            <Faq />
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
