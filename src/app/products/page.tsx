import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/ui/mini-navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import { Section, SectionHeader } from "@/components/ui/Section";
import { HairlineList, HairlineRow } from "@/components/ui/Hairline";
import StatStrip from "@/components/ui/StatStrip";
import { Reveal } from "@/components/ui/Reveal";

type Product = {
  n: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  stack: string[];
  status: "Live" | "Beta" | "In Development";
  accent: string;
  href: string;
};

const products: Product[] = [
  {
    n: "01",
    name: "Vertex Legal AI",
    tagline: "Zimbabwean law, with the citations.",
    description:
      "A citation-verified AI legal assistant for Zimbabwean law. Answers cite 15,000+ real statutes, statutory instruments and court judgments, and nothing is invented.",
    category: "LegalTech AI",
    stack: ["AI/LLM", "Legal research", "Citations"],
    status: "Live",
    accent: "#0EA5E9",
    href: "/case-studies#vertex-legal-ai",
  },
  {
    n: "02",
    name: "SchoolPulse",
    tagline: "The all-in-one classroom system.",
    description:
      "A classroom management system that lets educators manage students, track progress and handle assignments in one place, with less admin and more time to teach.",
    category: "EdTech SaaS",
    stack: ["Students", "Progress", "Assignments"],
    status: "Live",
    accent: "#4F46E5",
    href: "/case-studies#schoolpulse",
  },
  {
    n: "03",
    name: "PulseDesk",
    tagline: "Never miss it.",
    description:
      "A planner for every device that puts your day on a timeline and reminds you relentlessly. Works on your phone, tablet, laptop and desktop.",
    category: "Productivity",
    stack: ["Timeline", "Reminders", "Cross-device"],
    status: "Live",
    accent: "#8B5CF6",
    href: "/case-studies#pulsedesk",
  },
];

const statusStyles: Record<Product["status"], string> = {
  Live: "bg-emerald-50 text-emerald-700 border-emerald-200",
  Beta: "bg-blue-50 text-blue-700 border-blue-200",
  "In Development": "bg-amber-50 text-amber-700 border-amber-200",
};

const productStats = [
  { label: "Products Shipped", value: "3" },
  { label: "Live in Production", value: "3" },
  { label: "TypeScript Codebase", value: "100%" },
  { label: "Year of Operation", value: "2026" },
];

export const metadata: Metadata = {
  title: "Products",
  description:
    "Three products built in-house: Vertex Legal AI, SchoolPulse and PulseDesk. All three are live.",
};

export default function ProductsPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <PageHero
          label="Our Products"
          headline="Software we build and run."
          body="We build our own software as well as consulting. Our products cover legal research, classroom management and daily planning, and all three are live."
          imageSrc="/heroes/products-code.jpg"
          imageAlt="Code on a monitor"
        />

        {/* Products Grid */}
        <Section tone="paper">
          <SectionHeader
            eyebrow="What We've Built"
            heading="Three products, three problems."
            body="Legal research, classroom management and daily planning, each built for a specific kind of user."
          />

          <HairlineList>
            {products.map((p) => (
              <HairlineRow key={p.n} className="p-0">
                <Link
                  href={p.href}
                  className="group grid cursor-pointer items-start gap-8 bg-white px-10 py-8 transition-colors duration-300 hover:bg-black hover:text-white md:grid-cols-[1fr_auto] md:px-14 md:py-10"
                >
                  {/* Left: main content */}
                  <div className="flex flex-col gap-5">
                    <div className="flex items-center gap-4 flex-wrap">
                      <span className="label text-[#666666] group-hover:text-white/50 transition-colors duration-300">
                        {p.n}
                      </span>
                      <span
                        className={`text-xs font-semibold tracking-widest uppercase px-3 py-1 rounded-full border ${statusStyles[p.status]} group-hover:bg-white/10 group-hover:text-white group-hover:border-white/20 transition-colors duration-300`}
                      >
                        {p.status}
                      </span>
                      <span className="label text-[#666666] group-hover:text-white/50 transition-colors duration-300">
                        {p.category}
                      </span>
                    </div>

                    <div>
                      <h3 className="h-card mb-1">{p.name}</h3>
                      <p className="text-lg font-medium text-black/60 group-hover:text-white/60 leading-snug transition-colors duration-300">
                        {p.tagline}
                      </p>
                    </div>

                    <p className="body-md text-black/75 group-hover:text-white/80 max-w-2xl transition-colors duration-300">
                      {p.description}
                    </p>

                    {/* Stack tags */}
                    <div className="flex flex-wrap gap-2 mt-1">
                      {p.stack.map((tech) => (
                        <span
                          key={tech}
                          className="text-xs tracking-wide uppercase border border-black/15 group-hover:border-white/20 px-3 py-1 rounded-full text-black/60 group-hover:text-white/60 transition-colors duration-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Right: accent bar + number */}
                  <div className="hidden md:flex flex-col items-end gap-3 pt-1 shrink-0">
                    <div
                      className="w-1 h-20 rounded-full opacity-40 group-hover:opacity-70 transition-opacity"
                      style={{ backgroundColor: p.accent }}
                    />
                    <span
                      className="h-stat leading-none opacity-10 group-hover:opacity-20 transition-opacity"
                      aria-hidden="true"
                    >
                      {p.n}
                    </span>
                  </div>
                </Link>
              </HairlineRow>
            ))}
          </HairlineList>
        </Section>

        {/* Studio statement */}
        <Section tone="ink">
          <SectionHeader
            eyebrow="Our Approach"
            heading="We are a product studio."
            onInk
          />
          <Reveal className="-mt-6 max-w-4xl md:-mt-8">
            <p className="body-lg text-white/75 max-w-3xl mb-6">
              We build a product when the tool we need doesn&apos;t exist yet,
              or when the existing ones weren&apos;t made for businesses and
              users here.
            </p>
            <p className="body-lg text-white/75 max-w-3xl">
              Client work gets the same process: careful discovery, short
              iterations, and software that works on day one.
            </p>
          </Reveal>

          <StatStrip
            stats={productStats}
            onInk
            className="mt-16 border-t border-white/10 pt-12"
          />
        </Section>

        <CTABanner
          headline="Want to build something?"
          body="Tell us about your idea. We'll tell you how we'd ship it."
          ctaLabel="Start the Conversation"
          ctaHref="/contact"
          finePrint="We reply within 24 hours"
        />
      </main>
      <Footer />
    </>
  );
}
