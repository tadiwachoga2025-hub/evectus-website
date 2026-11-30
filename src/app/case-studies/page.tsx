import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Navbar } from "@/components/ui/mini-navbar";
import Footer from "@/components/Footer";
import PageHero from "@/components/PageHero";
import CTABanner from "@/components/CTABanner";
import { Section, SectionHeader } from "@/components/ui/Section";
import { HairlineList, HairlineRow } from "@/components/ui/Hairline";
import StatStrip from "@/components/ui/StatStrip";
import Parallax from "@/components/ui/Parallax";

const stats = [
  { label: "Products Shipped", value: "3" },
  { label: "On-Time Delivery", value: "100%" },
  { label: "Milestone Hit-Rate", value: "95%" },
  { label: "Partner Retention", value: "100%" },
];

type CaseMeta = { k: string; v: string };

type Case = {
  /** Anchor id — must match FeaturedWorkSection's /case-studies#… hrefs. */
  id: string;
  title: string;
  kicker: string;
  body: string;
  meta: CaseMeta[];
  image: string;
  alt: string;
  tone: "white" | "paper";
  reversed: boolean;
};

const CASES: Case[] = [
  {
    id: "vertex-legal-ai",
    title: "Vertex Legal AI",
    kicker: "PRODUCT 01 · LEGALTECH",
    body: "General AI tools invent citations, which is unusable in law. Vertex Legal AI is a citation-verified legal assistant for Zimbabwean law: every answer cites real statutes, statutory instruments and court judgments.",
    meta: [
      { k: "SECTOR", v: "Legal Technology" },
      { k: "SOLUTION", v: "Citation-verified AI legal assistant for Zimbabwean law" },
      { k: "OUTCOME", v: "Answers grounded in 15,000+ real legal sources" },
    ],
    image: "/heroes/case-legal.jpg",
    alt: "Vertex Legal AI home page: Every answer grounded, every citation verified",
    tone: "white",
    reversed: false,
  },
  {
    id: "schoolpulse",
    title: "SchoolPulse",
    kicker: "PRODUCT 02 · EDTECH",
    body: "Teachers juggle student records, progress tracking and assignments across separate tools. SchoolPulse is an all-in-one classroom management system that brings them together, so educators can spend their time teaching.",
    meta: [
      { k: "SECTOR", v: "Education Technology" },
      { k: "SOLUTION", v: "Classroom management system for educators" },
      { k: "OUTCOME", v: "Students, progress and assignments in one place" },
    ],
    image: "/heroes/case-education.jpg",
    alt: "SchoolPulse home page: Empowering Educators to Shape Tomorrow",
    tone: "paper",
    reversed: true,
  },
  {
    id: "pulsedesk",
    title: "PulseDesk",
    kicker: "PRODUCT 03 · PRODUCTIVITY",
    body: "Tasks and reminders end up scattered, and things get missed. PulseDesk puts your day on a timeline with reminders that don't get missed, on your phone, tablet, laptop and desktop.",
    meta: [
      { k: "SECTOR", v: "Productivity" },
      { k: "SOLUTION", v: "Cross-device planner with a daily timeline and reminders" },
      { k: "OUTCOME", v: "A day you can see at a glance, with reminders that arrive" },
    ],
    image: "/heroes/work-pulsedesk.jpg",
    alt: "PulseDesk home screen: Never miss it, a planner that puts your day on a timeline",
    tone: "white",
    reversed: false,
  },
];

export const metadata: Metadata = {
  title: "Case Studies",
  description:
    "How Vertex Legal AI, SchoolPulse and PulseDesk work, and the problem each one is built to solve.",
};

export default function CaseStudiesPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <PageHero
          label="Our Work"
          headline="Products we run ourselves."
          body="Three products we built and run ourselves: a legal research assistant, a classroom system and a daily planner."
          imageSrc="/heroes/case-studies-hero.jpg"
          imageAlt="Analytics charts on a screen"
        />

        <Section tone="white">
          <StatStrip stats={stats} />
        </Section>

        {CASES.map((c) => (
          <Section
            key={c.title}
            id={c.id}
            tone={c.tone}
            innerClassName="grid md:grid-cols-2 gap-12 lg:gap-20 items-center"
          >
            <div className={c.reversed ? "order-1 md:order-2" : undefined}>
              <SectionHeader eyebrow={c.kicker} heading={c.title} body={c.body} />
              <HairlineList className="mb-6">
                {c.meta.map((m) => (
                  <HairlineRow key={m.k} className="grid grid-cols-[120px_1fr] gap-4 text-sm">
                    <span className="label text-[#666666]">{m.k}</span>
                    <span>{m.v}</span>
                  </HairlineRow>
                ))}
              </HairlineList>
              <Link
                href="/products"
                className="label mt-2 hover:text-black/60 transition-colors w-fit"
              >
                View the {c.title} build <span aria-hidden="true">→</span>
              </Link>
            </div>
            <Link
              href="/products"
              aria-label={`View the ${c.title} build`}
              className={`group relative aspect-[4/5] overflow-hidden${
                c.reversed ? " order-2 md:order-1" : ""
              }`}
            >
              <Parallax amount={8}>
                <Image
                  src={c.image}
                  alt={c.alt}
                  fill
                  sizes="(min-width:768px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.77,0,0.175,1)] group-hover:scale-105"
                />
              </Parallax>
            </Link>
          </Section>
        ))}

        <CTABanner
          headline="Want to work with us?"
          body="We take on select client engagements. Tell us what you're building."
          ctaLabel="Start a Conversation"
          ctaHref="/contact"
          finePrint="We reply within 24 hours"
        />
      </main>
      <Footer />
    </>
  );
}
