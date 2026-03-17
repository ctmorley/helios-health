"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import {
  Sun,
  Check,
  ChevronDown,
  Menu,
  XIcon,
} from "lucide-react";

/* ============================================
   Navigation (matches landing page)
   ============================================ */

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Platform", href: "/dashboard" },
    { label: "Solutions", href: "/#platform" },
    { label: "Pricing", href: "/pricing" },
    { label: "About", href: "/#about" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-white/80 backdrop-blur-xl border-b border-slate-200 shadow-sm"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-white">
              <Sun className="h-5 w-5" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-navy-900">
              Helios Health
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden items-center gap-8 md:flex">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors ${
                  link.label === "Pricing"
                    ? "text-navy-900 underline decoration-amber-500 decoration-2 underline-offset-4"
                    : "text-slate-600 hover:text-navy-900"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTAs */}
          <div className="hidden items-center gap-3 md:flex">
            <Link
              href="/dashboard"
              className="rounded-lg px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
            >
              Sign In
            </Link>
            <Link
              href="/pricing"
              className="rounded-lg bg-amber-500 px-4 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-600 hover:shadow-md"
            >
              Request Demo
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <XIcon className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="border-b border-slate-200 bg-white/95 backdrop-blur-xl md:hidden">
          <div className="space-y-1 px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                  link.label === "Pricing"
                    ? "text-amber-600 bg-amber-50"
                    : "text-slate-700 hover:bg-slate-100"
                }`}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 pt-3">
              <Link
                href="/dashboard"
                className="rounded-lg px-3 py-2.5 text-center text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
              >
                Sign In
              </Link>
              <Link
                href="/pricing"
                className="rounded-lg bg-amber-500 px-3 py-2.5 text-center text-sm font-semibold text-white transition-all hover:bg-amber-600"
              >
                Request Demo
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}

/* ============================================
   Hero Section
   ============================================ */

function PricingHero() {
  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-16 lg:pt-40 lg:pb-20">
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-slate-50" />
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-amber-100/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-slate-100/60 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl">
            Transparent pricing.{" "}
            <span className="helios-text-gradient">No surprises.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 lg:text-xl">
            Unlike legacy vendors, we believe you should know exactly what
            you&apos;re paying for. Choose the plan that fits your organization.
          </p>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Pricing Toggle
   ============================================ */

function PricingToggle({
  isAnnual,
  setIsAnnual,
}: {
  isAnnual: boolean;
  setIsAnnual: (v: boolean) => void;
}) {
  return (
    <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <div className="flex items-center gap-3 rounded-full border border-slate-200 bg-white p-1 shadow-sm">
        <button
          onClick={() => setIsAnnual(false)}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
            !isAnnual
              ? "bg-navy-900 text-white shadow-sm"
              : "text-slate-600 hover:text-navy-900"
          }`}
        >
          Monthly
        </button>
        <button
          onClick={() => setIsAnnual(true)}
          className={`rounded-full px-5 py-2 text-sm font-medium transition-all ${
            isAnnual
              ? "bg-navy-900 text-white shadow-sm"
              : "text-slate-600 hover:text-navy-900"
          }`}
        >
          Annual
        </button>
      </div>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
        <Check className="h-3 w-3" />
        Save 20% with annual billing
      </span>
    </div>
  );
}

/* ============================================
   Pricing Cards
   ============================================ */

interface PricingTier {
  name: string;
  description: string;
  monthlyPrice: number | null;
  annualPrice: number | null;
  popular: boolean;
  features: string[];
  cta: string;
  ctaStyle: "outline" | "filled";
  includesLabel?: string;
}

const tiers: PricingTier[] = [
  {
    name: "Essentials",
    description: "For smaller practices and clinics",
    monthlyPrice: 19,
    annualPrice: 15,
    popular: false,
    features: [
      "Provider credentialing (up to 200)",
      "Basic workforce scheduling",
      "Compliance monitoring",
      "Standard reporting",
      "Email support",
      "99.5% uptime SLA",
    ],
    cta: "Start Free Trial",
    ctaStyle: "outline",
  },
  {
    name: "Professional",
    description: "For hospitals and health systems",
    monthlyPrice: 42,
    annualPrice: 35,
    popular: true,
    includesLabel: "Everything in Essentials, plus:",
    features: [
      "Unlimited provider credentialing",
      "AI-powered scheduling & optimization",
      "Advanced compliance automation",
      "Custom analytics & dashboards",
      "API access & integrations",
      "Priority support (24/7)",
      "99.9% uptime SLA",
    ],
    cta: "Start Free Trial",
    ctaStyle: "filled",
  },
  {
    name: "Enterprise",
    description: "For large health systems and networks",
    monthlyPrice: null,
    annualPrice: null,
    popular: false,
    includesLabel: "Everything in Professional, plus:",
    features: [
      "Multi-facility management",
      "Dedicated success manager",
      "Custom integrations & workflows",
      "Advanced AI insights & predictions",
      "On-premise deployment option",
      "HIPAA BAA included",
      "99.99% uptime SLA",
      "Custom SLAs & compliance",
    ],
    cta: "Contact Sales",
    ctaStyle: "outline",
  },
];

function PricingCards({ isAnnual }: { isAnnual: boolean }) {
  return (
    <div className="mx-auto mt-12 grid max-w-7xl grid-cols-1 gap-6 px-6 lg:grid-cols-3 lg:gap-8 lg:px-8">
      {tiers.map((tier) => (
        <div
          key={tier.name}
          className={`relative flex flex-col rounded-2xl border bg-white p-8 transition-all duration-300 hover:shadow-lg lg:p-10 ${
            tier.popular
              ? "border-amber-500 shadow-lg ring-1 ring-amber-500"
              : "border-slate-200 shadow-sm"
          }`}
        >
          {/* Most Popular Badge */}
          {tier.popular && (
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500 px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-white shadow-md">
                <Sun className="h-3 w-3" />
                Most Popular
              </span>
            </div>
          )}

          {/* Header */}
          <div className="mb-6">
            <h3 className="text-xl font-bold text-navy-900">{tier.name}</h3>
            <p className="mt-1.5 text-sm text-slate-500">{tier.description}</p>
          </div>

          {/* Price */}
          <div className="mb-8">
            {tier.monthlyPrice !== null && tier.annualPrice !== null ? (
              <div className="flex items-baseline gap-1">
                <span className="text-5xl font-bold tracking-tight text-navy-900">
                  ${isAnnual ? tier.annualPrice : tier.monthlyPrice}
                </span>
                <span className="text-base text-slate-500">/user/month</span>
              </div>
            ) : (
              <div>
                <span className="text-5xl font-bold tracking-tight text-navy-900">
                  Custom
                </span>
                <p className="mt-1 text-sm text-slate-500">
                  Tailored to your organization
                </p>
              </div>
            )}
            {tier.monthlyPrice !== null && isAnnual && (
              <p className="mt-2 text-sm text-slate-500">
                Billed annually
              </p>
            )}
            {tier.monthlyPrice !== null && !isAnnual && (
              <p className="mt-2 text-sm text-slate-500">
                Billed monthly
              </p>
            )}
          </div>

          {/* CTA Button */}
          <div className="mb-8">
            {tier.ctaStyle === "filled" ? (
              <a
                href="#"
                className="block w-full rounded-xl bg-amber-500 px-6 py-3.5 text-center text-sm font-semibold text-white shadow-sm transition-all hover:bg-amber-600 hover:shadow-md"
              >
                {tier.cta}
              </a>
            ) : (
              <a
                href="#"
                className="block w-full rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-center text-sm font-semibold text-navy-900 transition-all hover:border-slate-400 hover:bg-slate-50"
              >
                {tier.cta}
              </a>
            )}
          </div>

          {/* Divider */}
          <div className="mb-6 border-t border-slate-100" />

          {/* Features */}
          <div className="flex-1">
            {tier.includesLabel && (
              <p className="mb-4 text-sm font-semibold text-navy-900">
                {tier.includesLabel}
              </p>
            )}
            <ul className="space-y-3.5">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <div className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-3 w-3" strokeWidth={3} />
                  </div>
                  <span className="text-sm leading-relaxed text-slate-600">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </div>
  );
}

/* ============================================
   FAQ Section
   ============================================ */

interface FAQItem {
  question: string;
  answer: string;
}

const faqItems: FAQItem[] = [
  {
    question: "How does per-user pricing work?",
    answer:
      "Each user with an active account counts toward your total. This includes administrators, schedulers, and providers who log in to manage their credentials. View-only access for providers checking their own status is free.",
  },
  {
    question: "Can I switch plans at any time?",
    answer:
      "Yes. Upgrade instantly and we\u2019ll prorate the difference. Downgrade at the end of your billing cycle.",
  },
  {
    question: "Is there a free trial?",
    answer:
      "Yes, every plan includes a 30-day free trial with full access. No credit card required.",
  },
  {
    question: "How long does implementation take?",
    answer:
      "Most organizations are fully operational within 2-4 weeks. Our dedicated onboarding team handles data migration and training.",
  },
  {
    question: "Is Helios HIPAA compliant?",
    answer:
      "Absolutely. Helios Health is fully HIPAA compliant with SOC 2 Type II certification, end-to-end encryption, and we sign a BAA with every customer.",
  },
  {
    question: "What integrations do you support?",
    answer:
      "Helios integrates with major EHR systems (Epic, Cerner, MEDITECH), HRIS platforms, payroll systems, and offers a REST API for custom integrations.",
  },
];

function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-3xl px-6 lg:px-8">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Everything you need to know about Helios Health pricing.
          </p>
        </div>

        <div className="mt-16 space-y-3">
          {faqItems.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl border border-slate-200 bg-white transition-all duration-200"
            >
              <button
                onClick={() => toggle(index)}
                className="flex w-full items-center justify-between px-6 py-5 text-left transition-colors hover:bg-slate-50"
                aria-expanded={openIndex === index}
              >
                <span className="pr-4 text-base font-semibold text-navy-900">
                  {item.question}
                </span>
                <ChevronDown
                  className={`h-5 w-5 shrink-0 text-slate-400 transition-transform duration-200 ${
                    openIndex === index ? "rotate-180" : ""
                  }`}
                />
              </button>
              <div
                className={`grid transition-all duration-200 ease-in-out ${
                  openIndex === index
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="px-6 pb-5 text-sm leading-relaxed text-slate-600">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Footer (matches landing page)
   ============================================ */

function Footer() {
  const footerLinks = {
    Platform: [
      "Credentialing",
      "Workforce Management",
      "Compliance",
      "Analytics",
      "Integrations",
    ],
    Solutions: [
      "Health Systems",
      "Hospitals",
      "Clinics",
      "Payer Organizations",
    ],
    Company: ["About", "Careers", "Press", "Contact", "Partners"],
    Resources: ["Blog", "Case Studies", "Documentation", "API Reference", "Support"],
  };

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-6 lg:gap-12">
          {/* Brand Column */}
          <div className="col-span-2">
            <a href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-white">
                <Sun className="h-5 w-5" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-navy-900">
                Helios Health
              </span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-slate-500">
              The modern healthcare operations platform. Credentialing,
              workforce, compliance, and analytics — unified and intelligent.
            </p>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([heading, links]) => (
            <div key={heading}>
              <h4 className="text-sm font-semibold text-navy-900">{heading}</h4>
              <ul className="mt-4 space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-sm text-slate-500 transition-colors hover:text-slate-700"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-slate-200 pt-8 sm:flex-row">
          <p className="text-sm text-slate-400">
            &copy; {new Date().getFullYear()} Helios Health, Inc. All rights
            reserved.
          </p>
          <div className="flex gap-6">
            <a
              href="#"
              className="text-sm text-slate-400 transition-colors hover:text-slate-600"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm text-slate-400 transition-colors hover:text-slate-600"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-sm text-slate-400 transition-colors hover:text-slate-600"
            >
              Security
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================
   Page Component
   ============================================ */

export default function PricingPage() {
  const [isAnnual, setIsAnnual] = useState(true);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <PricingHero />

      {/* Pricing Section */}
      <section className="bg-white pb-24 lg:pb-32">
        <div className="mx-auto max-w-7xl">
          <PricingToggle isAnnual={isAnnual} setIsAnnual={setIsAnnual} />
          <PricingCards isAnnual={isAnnual} />
        </div>
      </section>

      <FAQSection />
      <Footer />
    </div>
  );
}
