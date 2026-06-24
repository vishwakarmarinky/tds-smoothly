import { createFileRoute } from "@tanstack/react-router";
import { useState, type ReactNode } from "react";
import {
  ArrowRight,
  Check,
  ShieldCheck,
  Globe2,
  Users,
  FileCheck2,
  Headphones,
  Lock,
  BadgeCheck,
  Plus,
  Minus,
  TrendingDown,
  TrendingUp,
  MessageCircle,
  Linkedin,
  Award,
  Star,
} from "lucide-react";

const WHATSAPP_URL = "https://wa.me/918080918797";
const LINKEDIN_URL = "https://www.linkedin.com/in/rinky-vishwakarma-6798234a/";

export const Route = createFileRoute("/lower-tds-certificate")({
  head: () => ({
    meta: [
      { title: "Lower TDS Certificate (Form 13) for NRIs | shunya" },
      {
        name: "description",
        content:
          "Selling property in India as an NRI? Get a Lower TDS Certificate under Section 197 and avoid 20–30% TDS deduction. CA-managed, 100% online, no India visit required.",
      },
      { property: "og:title", content: "Lower TDS Certificate (Form 13) for NRIs | shunya" },
      {
        property: "og:description",
        content:
          "Stop losing lakhs in excess TDS. Apply for a Lower TDS Certificate before your property sale — CA-managed, 100% online.",
      },
    ],
  }),
  component: LowerTDSPage,
});

function LowerTDSPage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <TrustBanner />
      <main>
        <Hero />
        <Problem />
        <Solution />
        <WhyUs />
        <Included />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}

/* ---------- Header ---------- */
function Header() {
  const navLinks = [
    { label: "Home", href: "https://shunya.so/" },
    { label: "Blogs", href: "https://shunya.so/blogs", active: true },
    { label: "Consultation", href: "https://shunya.so/consultation" },
    { label: "Startup India", href: "https://shunya.so/startup-india" },
  ];
  return (
    <header className="sticky top-0 z-40 w-full">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-5 py-4 sm:px-8 sm:py-5">
        <a href="https://shunya.so" className="text-2xl font-medium tracking-tight lowercase text-foreground">
          shunya
        </a>
        <nav className="hidden items-center gap-1 rounded-full border border-border bg-secondary/60 px-2 py-1.5 backdrop-blur md:flex">
          {navLinks.map((l) => (
            <a
              key={l.label}
              href={l.href}
              className={`rounded-full px-4 py-1.5 text-sm transition ${
                l.active
                  ? "bg-foreground text-background"
                  : "text-muted-foreground hover:bg-accent hover:text-foreground"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <a
          href="https://shunya.so/consultation"
          className="hidden rounded-full border border-border bg-secondary/60 px-5 py-2.5 text-sm text-foreground backdrop-blur transition hover:bg-accent sm:inline-flex"
        >
          Start Registration
        </a>
      </div>
    </header>
  );
}

/* ---------- Trust Banner ---------- */
function TrustBanner() {
  return (
    <section className="border-b border-border bg-secondary/30">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-3 sm:flex-row sm:px-8">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <Star className="h-4 w-4 fill-primary text-primary" />
          <span>Trusted by NRIs worldwide</span>
        </div>
        <div className="flex items-center gap-6 sm:gap-8">
          {[
            { v: "1000+", l: "Certificates Issued" },
            { v: "50+", l: "Countries" },
            { v: "25 Years", l: "of Legacy" },
          ].map((s) => (
            <div key={s.l} className="text-center">
              <div className="text-sm font-semibold text-foreground">{s.v}</div>
              <div className="text-[11px] text-muted-foreground">{s.l}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Hero ---------- */
function Hero() {
  return (
    <section className="radial-hero relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16 lg:pb-28">
        <div className="flex flex-col items-start">
          <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary-glow">
            <ShieldCheck className="h-7 w-7" />
          </div>

          <h1 className="text-balance text-4xl font-medium leading-[1.05] tracking-tight lowercase sm:text-5xl lg:text-[64px]">
            selling property in India?{" "}
            <span className="font-serif-italic text-muted-foreground">don't let</span>{" "}
            <span className="text-primary-glow">20–30%</span> of your sale proceeds get{" "}
            <span className="font-serif-italic">stuck</span> with the tax department.
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
            Most NRIs lose lakhs of rupees in unnecessary TDS deductions when selling property in India.
            A <span className="text-foreground">Lower TDS Certificate</span> can legally reduce the
            deduction <span className="text-foreground">before</span> the sale happens — so you keep
            more of your money immediately.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#lead-form"
              className="glow-blue inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition hover:brightness-110"
            >
              Check My Lower TDS Eligibility
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3.5 text-sm text-foreground backdrop-blur transition hover:bg-accent"
            >
              WhatsApp an Expert
              <MessageCircle className="h-4 w-4 text-success" />
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/40 px-6 py-3.5 text-sm text-foreground backdrop-blur transition hover:bg-accent"
            >
              Connect to LinkedIn
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
        </div>

        <LeadForm />
      </div>
    </section>
  );
}

/* ---------- Lead Form ---------- */
function LeadForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitting(true);

    // No database connected — forward the lead to WhatsApp with details prefilled.
    const message =
      `Hi, I'd like a Lower TDS Certificate (Form 13) cost estimate.%0A%0A` +
      `*Name:* ${encodeURIComponent(name)}%0A` +
      `*WhatsApp:* ${encodeURIComponent(phone)}`;
    const waUrl = `${WHATSAPP_URL}?text=${message}`;

    // Open WhatsApp in a new tab so the user can send the message.
    window.open(waUrl, "_blank", "noopener,noreferrer");

    await new Promise((r) => setTimeout(r, 400));
    setSubmitting(false);
    setSubmitted(true);
  };


  return (
    <div id="lead-form" className="relative w-full scroll-mt-24 self-start lg:sticky lg:top-24">
      <div aria-hidden className="pointer-events-none absolute -inset-px rounded-3xl bg-gradient-to-b from-primary/30 to-transparent opacity-50 blur-xl" />
      <div className="relative rounded-3xl border border-border bg-card/80 p-6 backdrop-blur sm:p-8">
        {submitted ? (
          <div className="flex flex-col items-center py-6 text-center">
            <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-success/15 ring-4 ring-success/10">
              <Check className="h-8 w-8 text-success" strokeWidth={3} />
            </div>
            <h3 className="text-xl font-medium text-foreground">Thank you, {name.split(" ")[0]}!</h3>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              We&rsquo;ve received your application. Our team will contact you on WhatsApp within{" "}
              <span className="font-medium text-foreground">the next few hours</span> to discuss your
              Lower TDS Certificate.
            </p>
            <div className="mt-6 w-full rounded-2xl border border-border/60 bg-background/60 p-4 text-left text-xs text-muted-foreground">
              <div className="mb-2 flex items-center gap-2 font-medium text-foreground/90">
                <ShieldCheck className="h-4 w-4 text-primary-glow" /> What happens next
              </div>
              <ol className="list-decimal space-y-1 pl-5">
                <li>A CA reviews your details &amp; eligibility.</li>
                <li>We share a clear quote and document checklist on WhatsApp.</li>
                <li>We prepare and file Form 13 with the Income Tax Department.</li>
              </ol>
            </div>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                setName("");
                setPhone("");
              }}
              className="mt-5 inline-flex items-center justify-center gap-2 rounded-full border border-border bg-background/60 px-5 py-2.5 text-xs font-medium text-foreground hover:bg-background"
            >
              <ArrowRight className="h-4 w-4" /> Submit Again
            </button>

          </div>
        ) : (
          <>
            <div className="mb-6 flex items-center justify-between">
              <h3 className="text-xl font-medium lowercase">tell us about your sale</h3>
              <BadgeCheck className="h-6 w-6 text-primary-glow" />
            </div>

            <form onSubmit={handleSubmit} className="space-y-3.5">
              <Field
                label="Full Name"
                name="name"
                placeholder="As per passport"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
              <Field
                label="WhatsApp Number"
                name="phone"
                type="tel"
                placeholder="+971…"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                required
              />
              <button
                type="submit"
                disabled={submitting}
                className="glow-blue mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground transition hover:brightness-110 disabled:opacity-70"
              >
                {submitting ? "Submitting…" : "Get My Free Cost Estimate"}
                <ArrowRight className="h-4 w-4" />
              </button>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 pt-2 text-xs font-medium text-success hover:underline"
              >
                <MessageCircle className="h-3.5 w-3.5" /> Prefer WhatsApp? +91 80809 18797
              </a>
              <div className="flex items-center justify-center gap-1.5 pt-1 text-xs text-muted-foreground">
                <ShieldCheck className="h-3.5 w-3.5 text-primary-glow" />
                <span>
                  Reviewed by{" "}
                  <a
                    href={LINKEDIN_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-medium text-primary-glow hover:underline"
                  >
                    CA Rinky Vishwakarma
                  </a>
                  , MCA &amp; Company Law expert
                </span>
              </div>
              <div className="flex items-center justify-center gap-2 pt-2 text-[11px] text-muted-foreground">
                <Lock className="h-3 w-3" /> 100% confidential · CA-managed · No spam
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function Field({
  label,
  name,
  type = "text",
  placeholder,
  value,
  onChange,
  required,
}: {
  label: string;
  name: string;
  type?: string;
  placeholder?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-foreground/80">{label}</span>
      <input
        type={type}
        name={name}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full rounded-xl border border-foreground/20 bg-background/80 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/30"
      />
    </label>
  );
}


/* ---------- Section heading helper ---------- */
function SectionHead({
  eyebrow,
  title,
  subtitle,
}: {
  eyebrow?: string;
  title: ReactNode;
  subtitle?: ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && (
        <div className="mb-4 inline-flex rounded-full border border-border bg-secondary/60 px-4 py-1.5 text-xs uppercase tracking-wider text-muted-foreground">
          {eyebrow}
        </div>
      )}
      <h2 className="text-balance text-3xl font-medium leading-[1.1] tracking-tight lowercase sm:text-4xl lg:text-5xl">
        {title}
      </h2>
      {subtitle && <p className="mx-auto mt-5 max-w-2xl text-base text-muted-foreground sm:text-lg">{subtitle}</p>}
    </div>
  );
}

/* ---------- Problem ---------- */
function Problem() {
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="The Problem"
          title={
            <>
              why most <span className="normal-case">NRIs</span> lose <span className="font-serif-italic text-primary-glow">lakhs</span> during property sales
            </>
          }
          subtitle="When an NRI sells property in India, buyers must deduct TDS at rates up to 20–30% of the sale value — often far more than the actual tax liability. The excess stays blocked for 12–18 months."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <div className="soft-card relative overflow-hidden p-7 sm:p-8">
            <div className="mb-6 flex items-center gap-3">
              <span className="grid h-10 w-10 place-items-center rounded-full bg-destructive/15 text-destructive">
                <TrendingDown className="h-5 w-5" />
              </span>
              <div>
                <div className="text-xs uppercase tracking-wider text-muted-foreground">Without certificate</div>
                <h3 className="text-lg font-medium">the typical NRI experience</h3>
              </div>
            </div>
            <dl className="divide-y divide-border">
              <Row k="Property sale value" v="₹1 Crore" />
              <Row k="TDS deducted" v="20–30% · ₹20–30 Lakhs" accent="destructive" />
              <Row k="Money received" v="₹70–80 Lakhs" />
              <Row k="Refund timeline" v="12–18 months" />
              <Row k="Cash flow" v="Blocked" accent="destructive" />
            </dl>
          </div>

          <div className="soft-card relative overflow-hidden p-7 sm:p-8">
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent" />
            <div className="relative">
              <div className="mb-6 flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-primary/15 text-primary-glow">
                  <TrendingUp className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs uppercase tracking-wider text-primary-glow">With certificate</div>
                  <h3 className="text-lg font-medium">how it should work</h3>
                </div>
              </div>
              <dl className="divide-y divide-border">
                <Row k="TDS based on" v="Actual tax liability" accent="success" />
                <Row k="Immediate payout" v="Significantly higher" accent="success" />
                <Row k="Cash flow" v="Unlocked at sale" accent="success" />
                <Row k="Refund delays" v="Minimal" accent="success" />
                <Row k="Compliance" v="100% legal · Section 197" accent="success" />
              </dl>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Row({
  k,
  v,
  accent,
}: {
  k: string;
  v: string;
  accent?: "destructive" | "success";
}) {
  const color =
    accent === "destructive"
      ? "text-destructive"
      : accent === "success"
        ? "text-success"
        : "text-foreground";
  return (
    <div className="flex items-center justify-between gap-4 py-3.5">
      <dt className="text-sm text-muted-foreground">{k}</dt>
      <dd className={`text-right text-sm font-medium ${color}`}>{v}</dd>
    </div>
  );
}

/* ---------- Solution ---------- */
function Solution() {
  const steps = [
    { t: "we calculate your actual tax liability", d: "Capital gains analysis, indexation, and exemptions reviewed by a CA." },
    { t: "we apply under Section 197", d: "Form 13 prepared and filed with the Income Tax Department." },
    { t: "the department issues the certificate", d: "We follow up with the Assessing Officer until issuance." },
    { t: "buyer deducts TDS at the lower rate", d: "Share the certificate with the buyer at registration." },
    { t: "you receive more sale proceeds immediately", d: "No 12–18 month wait for a refund. Cash flow unlocked." },
  ];
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="The Solution"
          title={
            <>
              what a <span className="font-serif-italic">lower TDS certificate</span> does
            </>
          }
        />
        <ol className="mx-auto mt-14 grid max-w-5xl gap-4">
          {steps.map((s, i) => (
            <li
              key={s.t}
              className="soft-card grid grid-cols-[auto_1fr] items-start gap-5 p-6 sm:grid-cols-[auto_1fr_auto] sm:p-7"
            >
              <span className="grid h-11 w-11 place-items-center rounded-full border border-border bg-secondary/60 text-sm font-medium text-primary-glow">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <h3 className="text-lg font-medium lowercase">{s.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{s.d}</p>
              </div>
              <ArrowRight className="hidden h-5 w-5 self-center text-muted-foreground sm:block" />
            </li>
          ))}
        </ol>

        <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-primary/30 bg-primary/10 p-5 text-center text-sm text-foreground">
          <strong className="text-primary-glow">Important:</strong> the certificate must be obtained{" "}
          <em className="font-serif-italic">before</em> the property transaction is completed. Delaying
          the application can cost you lakhs in blocked funds.
        </div>
      </div>
    </section>
  );
}

/* ---------- Why Us ---------- */
function WhyUs() {
  const features = [
    { icon: Award, t: "1000+ certificates issued", d: "A proven track record of successful Lower TDS Certificate filings for NRIs worldwide." },
    { icon: Globe2, t: "50+ countries served", d: "NRIs from across the globe trust us with their India property transactions." },
    { icon: Users, t: "25 years of legacy", d: "Decades of specialised expertise in NRI taxation and property compliance." },
    { icon: FileCheck2, t: "end-to-end management", d: "Documentation, filing, follow-up and compliance handled for you." },
    { icon: TrendingUp, t: "fast turnaround", d: "Quick preparation and proactive department follow-ups." },
    { icon: Globe2, t: "100% remote process", d: "No India visit required. Everything managed online." },
  ];
  const trust = [
    { icon: BadgeCheck, t: "Chartered Accountant Managed" },
    { icon: Lock, t: "Secure Document Handling" },
    { icon: Headphones, t: "Dedicated Relationship Manager" },
    { icon: ShieldCheck, t: "Transparent Process" },
  ];
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="Why Choose Us"
          title={
            <>
              trusted by <span className="normal-case">NRIs</span> <span className="font-serif-italic">across the globe</span>
            </>
          }
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, t, d }) => (
            <div key={t} className="soft-card p-7 transition hover:border-primary/40">
              <span className="grid h-11 w-11 place-items-center rounded-2xl bg-primary/15 text-primary-glow">
                <Icon className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-medium lowercase">{t}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{d}</p>
            </div>
          ))}
        </div>

        <div className="mt-8 grid gap-3 rounded-2xl border border-border bg-secondary/40 p-5 sm:grid-cols-2 lg:grid-cols-4">
          {trust.map(({ icon: Icon, t }) => (
            <div key={t} className="flex items-center gap-3 text-sm">
              <Icon className="h-4 w-4 text-primary-glow" />
              <span className="text-muted-foreground">{t}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Included ---------- */
function Included() {
  const items = [
    "Eligibility Review",
    "Capital Gains Estimation",
    "Document Requirement Checklist",
    "Form 13 Preparation",
    "Online Filing with Income Tax Department",
    "Follow-Up with Assessing Officer",
    "Query and Notice Handling",
    "Certificate Procurement",
    "Buyer Coordination Guidance",
    "End-to-End CA Support",
  ];
  return (
    <section className="border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="What's Included"
          title={
            <>
              complete <span className="font-serif-italic">lower TDS certificate</span> service
            </>
          }
        />
        <ul className="mx-auto mt-12 grid max-w-4xl gap-3 sm:grid-cols-2">
          {items.map((i) => (
            <li
              key={i}
              className="flex items-center gap-3 rounded-2xl border border-border bg-card/60 px-5 py-4 text-sm"
            >
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-primary/15 text-primary-glow">
                <Check className="h-4 w-4" />
              </span>
              <span className="text-foreground">{i}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/* ---------- FAQ ---------- */
function FAQ() {
  const faqs = [
    {
      q: "How much TDS can I save?",
      a: "The final reduction depends on your actual tax liability — capital gains, indexation, exemptions and your tax slab. Many NRIs significantly reduce excess TDS deductions, often unlocking lakhs of rupees at the time of sale.",
    },
    {
      q: "Do I need to visit India?",
      a: "No. The entire process is completed online — document collection, filing, follow-ups and certificate delivery all happen remotely.",
    },
    {
      q: "How long does the process take?",
      a: "Typically a few weeks depending on documentation readiness and Income Tax Department processing timelines.",
    },
    {
      q: "Can I apply after the property sale?",
      a: "The application should ideally be filed before the transaction. Once TDS is deducted at the higher rate, the excess can only be recovered via refund — which takes 12–18 months. Early action is strongly recommended.",
    },
    {
      q: "What documents are required?",
      a: "Property purchase details, sale agreement (or draft), PAN, passport, prior tax records and supporting documents. We share a complete checklist on enquiry.",
    },
  ];
  return (
    <section id="faq" className="scroll-mt-24 border-t border-border py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHead
          eyebrow="FAQ"
          title={
            <>
              questions, <span className="font-serif-italic">answered</span>
            </>
          }
        />
        <div className="mx-auto mt-12 max-w-3xl divide-y divide-border rounded-2xl border border-border bg-card/60">
          {faqs.map((f, i) => (
            <FAQItem key={f.q} q={f.q} a={f.a} defaultOpen={i === 0} />
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ q, a, defaultOpen }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(!!defaultOpen);
  return (
    <div className="p-2">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between gap-4 rounded-xl px-4 py-4 text-left transition hover:bg-accent"
      >
        <span className="text-base font-medium text-foreground">{q}</span>
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-border text-muted-foreground">
          {open ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        </span>
      </button>
      {open && <p className="px-4 pb-5 pt-1 text-sm leading-relaxed text-muted-foreground">{a}</p>}
    </div>
  );
}

/* ---------- Final CTA ---------- */
function FinalCTA() {
  return (
    <section className="border-t border-border">
      <div className="radial-hero relative overflow-hidden">
        <div className="mx-auto max-w-4xl px-5 py-24 text-center sm:px-8 sm:py-32">
          <h2 className="text-balance text-4xl font-medium leading-[1.05] tracking-tight lowercase sm:text-5xl lg:text-6xl">
            don't let <span className="font-serif-italic text-primary-glow">lakhs of rupees</span>{" "}
            remain blocked unnecessarily.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base text-muted-foreground sm:text-lg">
            The earlier you apply, the better your chances of receiving maximum sale proceeds without
            excessive TDS deductions.
          </p>
          <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row sm:flex-wrap">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="glow-blue inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition hover:brightness-110 sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Us
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-border bg-secondary/60 px-7 py-4 text-sm font-medium text-foreground transition hover:bg-accent sm:w-auto"
            >
              <Linkedin className="h-4 w-4" />
              Connect on LinkedIn
            </a>
          </div>
          <div className="mt-6 text-xs text-muted-foreground">
            100% Online · No India Visit Required · CA Managed from Start to Finish
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="text-2xl font-medium lowercase">shunya</div>
          <p className="mt-3 max-w-sm text-sm text-muted-foreground">
            simplifying business, beautifully. From idea to incorporation — and every compliance step in
            between.
          </p>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Explore</div>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="https://shunya.so/" className="hover:text-foreground text-muted-foreground">home</a></li>
            <li><a href="https://shunya.so/blogs" className="hover:text-foreground text-muted-foreground">blogs</a></li>
            <li><a href="https://shunya.so/consultation" className="hover:text-foreground text-muted-foreground">consultation</a></li>
            <li><a href="https://shunya.so/startup-india" className="hover:text-foreground text-muted-foreground">startup India</a></li>
          </ul>
        </div>
        <div>
          <div className="text-xs uppercase tracking-wider text-muted-foreground">Connect</div>
          <ul className="mt-4 space-y-2.5 text-sm">
            <li><a href="#lead-form" className="hover:text-foreground text-muted-foreground">lower TDS certificate</a></li>
            <li><a href="#faq" className="hover:text-foreground text-muted-foreground">faq</a></li>
            <li><a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground text-muted-foreground">whatsapp an expert</a></li>
            <li><a href={LINKEDIN_URL} target="_blank" rel="noopener noreferrer" className="hover:text-foreground text-muted-foreground">linkedin</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-5 py-6 text-xs text-muted-foreground sm:px-8">
          © {new Date().getFullYear()} Advocare Technologies Private Limited
        </div>
      </div>
    </footer>
  );
}

/* ---------- Sticky Mobile CTA ---------- */
function StickyMobileCTA() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 p-3 backdrop-blur md:hidden">
      <a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="glow-blue flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3.5 text-sm font-medium text-primary-foreground"
      >
        Get My Free Cost Estimate {"->"}
      </a>
    </div>
  );
}
