import type { Metadata } from "next";
import { CtaBand } from "@/components/cta-band";
import { Faq } from "@/components/faq";
import { CheckIcon, MinusIcon } from "@/components/icons";
import { PricingCards } from "@/components/pricing-cards";
import { Container, SectionHeading } from "@/components/ui";
import { comparison, plans } from "@/lib/site";

export const metadata: Metadata = {
  title: "Pricing",
  description: "Starter, Plus and Pro plans for ClearwaterERP. Start with one user and grow into unlimited users and warehouses.",
  alternates: { canonical: "/pricing" },
};

function Cell({ value }: { value: boolean | string }) {
  if (value === true) return <CheckIcon className="mx-auto size-5 text-brand-600" aria-label="Included" />;
  if (value === false) return <MinusIcon className="mx-auto size-5 text-slate-300" aria-label="Not included" />;
  return <span className="text-sm text-slate-700">{value}</span>;
}

export default function PricingPage() {
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <Container className="py-16 sm:py-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">Pricing</p>
            <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance text-slate-900 sm:text-5xl">
              Simple plans that grow with you
            </h1>
            <p className="mt-6 text-lg text-slate-600">
              Every plan includes inventory, sales and purchasing with unlimited products. Upgrade any time; your data
              stays exactly where it is.
            </p>
          </div>
          <div className="mt-16">
            <PricingCards />
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <SectionHeading title="Compare plans" />
          <div className="mt-12 overflow-x-auto">
            <table className="w-full min-w-[40rem] border-collapse text-left">
              <caption className="sr-only">Features included in each plan</caption>
              <thead>
                <tr>
                  <th scope="col" className="w-1/2 py-4 pr-4 text-sm font-medium text-slate-500">
                    Feature
                  </th>
                  {plans.map((p) => (
                    <th
                      key={p.name}
                      scope="col"
                      className={`px-4 py-4 text-center text-base font-semibold ${p.featured ? "text-brand-700" : "text-slate-900"}`}
                    >
                      {p.name}
                    </th>
                  ))}
                </tr>
              </thead>
              {comparison.map((group) => (
                <tbody key={group.group}>
                  <tr>
                    <th
                      scope="colgroup"
                      colSpan={4}
                      className="border-b border-slate-200 pt-8 pb-3 text-sm font-semibold text-slate-900"
                    >
                      {group.group}
                    </th>
                  </tr>
                  {group.rows.map((row) => (
                    <tr key={row.label} className="border-b border-slate-100">
                      <th scope="row" className="py-3.5 pr-4 text-sm font-normal text-slate-700">
                        {row.label}
                      </th>
                      {row.values.map((v, i) => (
                        <td key={i} className={`px-4 py-3.5 text-center ${plans[i].featured ? "bg-brand-50/50" : ""}`}>
                          <Cell value={v} />
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </Container>
      </section>

      <section id="faq" className="scroll-mt-20 bg-slate-50 py-16 sm:py-24">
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
