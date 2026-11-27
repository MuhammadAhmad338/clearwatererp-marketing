import { ArrowRightIcon } from "@/components/icons";
import { ButtonLink, Container } from "@/components/ui";
import { links } from "@/lib/site";

export function CtaBand() {
  return (
    <section className="py-16 sm:py-24">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-brand-950 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="absolute inset-0 -z-10 bg-[radial-gradient(60%_80%_at_50%_0%,var(--color-brand-700),transparent)] opacity-70"
          />
          <h2 className="mx-auto max-w-2xl text-3xl font-semibold tracking-tight text-balance text-white sm:text-4xl">
            Stop juggling registers and spreadsheets.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-brand-100">
            Set up your company, add your products and opening stock, and send your first invoice today.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href={links.register} variant="light" size="lg">
              Start free trial
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href="/contact" size="lg" className="bg-white/10 ring-1 ring-white/20 ring-inset hover:bg-white/20">
              Talk to us
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
