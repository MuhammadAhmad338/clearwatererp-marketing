import type { Metadata } from "next";
import { ArrowRightIcon, ChatIcon, MailIcon } from "@/components/icons";
import { ButtonLink, Container } from "@/components/ui";
import { links, support, whatsAppHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Talk to the ClearwaterERP team about plans, setup or a demo.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  const channels = [
    support.whatsApp && {
      icon: ChatIcon,
      title: "WhatsApp",
      body: "The quickest way to reach us. Ask about plans, pricing or setting up your company.",
      href: whatsAppHref(support.whatsApp, "Hi, I'd like to know more about ClearwaterERP."),
      label: support.whatsApp,
      external: true,
    },
    support.email && {
      icon: MailIcon,
      title: "Email",
      body: "Send us details about your business and we will get back to you.",
      href: `mailto:${support.email}`,
      label: support.email,
      external: false,
    },
  ].filter((c): c is Exclude<typeof c, false | "" | null> => Boolean(c));

  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <Container className="py-16 sm:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-brand-600 uppercase">Contact</p>
          <h1 className="mt-2 text-4xl font-semibold tracking-tight text-balance text-slate-900 sm:text-5xl">
            Let&apos;s talk about your business
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Questions about plans, moving from spreadsheets, or setting up your company? We are happy to help.
          </p>
        </div>

        <div className="mx-auto mt-14 grid max-w-3xl gap-6 sm:grid-cols-2">
          {channels.map(({ icon: Icon, title, body, href, label, external }) => (
            <a
              key={title}
              href={href}
              {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="group rounded-2xl bg-white p-6 ring-1 ring-slate-200 transition hover:shadow-lg hover:ring-brand-300"
            >
              <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                <Icon className="size-5" />
              </span>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{title}</h2>
              <p className="mt-2 text-sm text-slate-600">{body}</p>
              <p className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-brand-700">
                {label}
                <ArrowRightIcon className="size-3.5 transition group-hover:translate-x-0.5" />
              </p>
            </a>
          ))}

          <div className={`rounded-2xl bg-brand-950 p-6 text-white ${channels.length % 2 === 0 ? "sm:col-span-2" : ""}`}>
            <h2 className="text-lg font-semibold">Ready to try it yourself?</h2>
            <p className="mt-2 text-sm text-brand-100">
              Create your company now and start adding products. You can talk to us any time along the way.
            </p>
            <ButtonLink href={links.register} variant="light" className="mt-5">
              Start free trial
              <ArrowRightIcon className="size-4" />
            </ButtonLink>
          </div>
        </div>
      </Container>
    </section>
  );
}
