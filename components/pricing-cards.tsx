import { CheckIcon } from "@/components/icons";
import { ButtonLink } from "@/components/ui";
import { links, plans } from "@/lib/site";

export function PricingCards() {
  return (
    <div className="grid gap-6 lg:grid-cols-3 lg:items-start">
      {plans.map((plan) => (
        <div
          key={plan.name}
          className={`relative flex flex-col rounded-2xl p-8 ${
            plan.featured ? "bg-brand-950 text-white shadow-xl ring-1 ring-brand-900 lg:-my-4 lg:py-12" : "bg-white ring-1 ring-slate-200"
          }`}
        >
          {plan.featured && (
            <span className="absolute -top-3 left-8 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
              Most popular
            </span>
          )}
          <h3 className={`text-lg font-semibold ${plan.featured ? "text-white" : "text-slate-900"}`}>{plan.name}</h3>
          <p className={`mt-2 text-sm ${plan.featured ? "text-brand-100" : "text-slate-600"}`}>{plan.description}</p>
          <p className="mt-6 flex items-baseline gap-1.5">
            {plan.price ? (
              <>
                <span className={`text-4xl font-semibold tracking-tight ${plan.featured ? "text-white" : "text-slate-900"}`}>
                  {plan.price}
                </span>
                <span className={`text-sm ${plan.featured ? "text-brand-200" : "text-slate-500"}`}>{plan.period}</span>
              </>
            ) : (
              <span className={`text-2xl font-semibold tracking-tight ${plan.featured ? "text-white" : "text-slate-900"}`}>
                Contact us
              </span>
            )}
          </p>
          <ButtonLink
            href={links.register}
            variant={plan.featured ? "light" : "secondary"}
            className="mt-6 w-full"
            aria-label={`Start with ${plan.name}`}
          >
            Get started
          </ButtonLink>
          <ul className={`mt-8 space-y-3 text-sm ${plan.featured ? "text-brand-50" : "text-slate-700"}`}>
            {plan.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <CheckIcon className={`mt-0.5 size-4 shrink-0 ${plan.featured ? "text-brand-300" : "text-brand-600"}`} />
                {h}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
