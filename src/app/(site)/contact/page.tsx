import type { Metadata } from "next";
import { Clock, Mail, MapPin, Phone } from "@/components/icons";
import PageIntro from "@/components/site/PageIntro";
import ContactForm from "@/components/site/ContactForm";
import { getServices, getSettings } from "@/lib/content";

export const dynamic = "force-dynamic";
export const metadata: Metadata = {
  title: "Start a Project",
  description: "Tell Turn2Grow about your project. We'll get back to you within one business day.",
};

export default async function ContactPage() {
  const [settings, services] = await Promise.all([getSettings(), getServices()]);
  return (
    <>
      <PageIntro
        eyebrow="GET IN TOUCH"
        title={<>LET&apos;S BUILD SOMETHING <span className="text-brand">GREAT TOGETHER.</span></>}
        description="Reach out and we'll help you bring your idea to life. No long forms, no sales scripts — just a conversation about what you need."
      />
      <section className="py-20 md:py-28">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-5 md:grid-cols-[1fr_360px] md:px-10">
          <ContactForm services={services.map((service) => service.title)} />
          <aside className="space-y-5">
            <div className="rounded-2xl border border-white/10 bg-panel p-7">
              <p className="eyebrow mb-6">{"// DIRECT LINES"}</p>
              <ul className="space-y-5">
                <li className="flex items-start gap-3">
                  <Mail size={18} className="mt-0.5 shrink-0 text-brand" />
                  <div><p className="text-xs text-muted">Email</p><a href={`mailto:${settings.email}`} className="mt-1 block break-all text-sm font-semibold text-white hover:text-brand">{settings.email}</a></div>
                </li>
                <li className="flex items-start gap-3">
                  <Phone size={18} className="mt-0.5 shrink-0 text-brand" />
                  <div><p className="text-xs text-muted">Phone</p><p className="mt-1 text-sm font-semibold text-white">{settings.phone}</p></div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-brand" />
                  <div><p className="text-xs text-muted">Based in</p><p className="mt-1 text-sm font-semibold text-white">{settings.location}</p></div>
                </li>
                <li className="flex items-start gap-3">
                  <Clock size={18} className="mt-0.5 shrink-0 text-brand" />
                  <div><p className="text-xs text-muted">Response time</p><p className="mt-1 text-sm font-semibold text-white">Within 1 business day</p></div>
                </li>
              </ul>
            </div>
            <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-panel p-7">
              <div className="glow-orange pointer-events-none absolute -right-20 -bottom-24 h-64 w-64 opacity-40" />
              <p className="eyebrow mb-4 relative">{"// WHAT HAPPENS NEXT"}</p>
              <ol className="relative space-y-4 text-sm text-white/65">
                <li><span className="font-bold text-brand">01.</span> We read your message and spot the real constraint.</li>
                <li><span className="font-bold text-brand">02.</span> We set up a short call to ask the right questions.</li>
                <li><span className="font-bold text-brand">03.</span> You get a clear plan, timeline and quote.</li>
              </ol>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
