import { ArrowRightIcon } from "@/components/icons";
import { ButtonLink, Container } from "@/components/ui";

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
            Tell us about your business and we will set up your company with you, ready for your first invoice.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            <ButtonLink href="/contact" variant="light" size="lg">
              Contact us
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
            <ButtonLink href="/pricing" size="lg" className="bg-white/10 ring-1 ring-white/20 ring-inset hover:bg-white/20">
              See pricing
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
