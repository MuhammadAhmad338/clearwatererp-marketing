import { ChevronDownIcon } from "@/components/icons";
import { faqs } from "@/lib/site";

/** Accordion built on <details>, so it works without JavaScript. */
export function Faq() {
  return (
    <div className="mx-auto max-w-3xl divide-y divide-slate-200 border-y border-slate-200">
      {faqs.map((f) => (
        <details key={f.q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left text-base font-medium text-slate-900 hover:text-brand-700">
            {f.q}
            <ChevronDownIcon className="chevron size-5 shrink-0 text-slate-400 transition-transform" />
          </summary>
          <p className="-mt-1 pb-5 pr-10 text-slate-600">{f.a}</p>
        </details>
      ))}
    </div>
  );
}
