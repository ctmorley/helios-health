"use client";

import { useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import {
  Sun,
  ShieldCheck,
  CalendarClock,
  ClipboardCheck,
  BarChart3,
  Layers,
  Clock,
  AlertTriangle,
  HeartPulse,
  Check,
  X,
  ArrowRight,
  Menu,
  XIcon,
} from "lucide-react";

/* ============================================
   Animation Helpers
   ============================================ */

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const staggerContainer = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? "visible" : "hidden"}
      variants={fadeInUp}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ============================================
   Navigation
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
                className="text-sm font-medium text-slate-600 transition-colors hover:text-navy-900"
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
        <motion.div
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
          className="border-b border-slate-200 bg-white/95 backdrop-blur-xl md:hidden"
        >
          <div className="space-y-1 px-6 py-4">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-100"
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
        </motion.div>
      )}
    </nav>
  );
}

/* ============================================
   Hero Section
   ============================================ */

function HeroSection() {
  const stats = [
    { value: "9 of 10", label: "hospitals ready for change" },
    { value: "75%", label: "faster credentialing" },
    { value: "50%", label: "reduction in admin time" },
    { value: "99.9%", label: "uptime SLA" },
  ];

  return (
    <section className="relative overflow-hidden bg-white pt-32 pb-20 lg:pt-40 lg:pb-28">
      {/* Subtle gradient background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-amber-50 via-white to-slate-50" />
        <div className="absolute top-0 right-0 h-[600px] w-[600px] rounded-full bg-amber-100/40 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-[400px] w-[400px] rounded-full bg-slate-100/60 blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-4xl text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-4 py-1.5 text-sm font-medium text-amber-700"
          >
            <Sun className="h-3.5 w-3.5" />
            The future of healthcare operations
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl font-bold tracking-tight text-navy-900 sm:text-5xl lg:text-6xl xl:text-7xl"
          >
            Healthcare Operations,{" "}
            <span className="helios-text-gradient">Illuminated.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-slate-600 lg:text-xl"
          >
            The modern platform that replaces fragmented tools with one unified
            system. Credentialing, workforce management, compliance, and
            analytics — powered by AI, built for speed.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-7 py-3.5 text-base font-semibold text-white shadow-lg transition-all hover:bg-amber-600 hover:shadow-xl"
            >
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-3.5 text-base font-semibold text-navy-900 transition-all hover:border-slate-400 hover:bg-slate-50"
            >
              See Platform
            </Link>
          </motion.div>
        </div>

        {/* Stats Row */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="mx-auto mt-20 grid max-w-4xl grid-cols-2 gap-6 lg:grid-cols-4 lg:gap-8"
        >
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              variants={fadeInUp}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="text-center"
            >
              <div className="text-3xl font-bold tracking-tight text-navy-900 lg:text-4xl">
                {stat.value}
              </div>
              <div className="mt-1 text-sm text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

/* ============================================
   Problem Section
   ============================================ */

function ProblemSection() {
  const painPoints = [
    {
      icon: Layers,
      title: "Fragmented Systems",
      description: "Your team juggles 10+ disconnected tools",
    },
    {
      icon: Clock,
      title: "Slow Credentialing",
      description: "Months to onboard a single provider",
    },
    {
      icon: AlertTriangle,
      title: "Compliance Gaps",
      description: "Manual tracking leads to costly oversights",
    },
    {
      icon: HeartPulse,
      title: "Staff Burnout",
      description: "Administrative burden steals time from patient care",
    },
  ];

  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            The Challenge
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
            Healthcare operations are broken.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Legacy systems weren&apos;t designed for today&apos;s demands. The
            result? Wasted time, frustrated teams, and unnecessary risk.
          </p>
        </AnimatedSection>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {painPoints.map((point, i) => (
            <AnimatedSection key={point.title} delay={i * 0.1}>
              <div className="group flex gap-5 rounded-2xl border border-slate-200 bg-white p-6 transition-all duration-300 hover:border-red-200 hover:shadow-lg lg:p-8">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-red-500 transition-colors group-hover:bg-red-100">
                  <point.icon className="h-6 w-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-navy-900">
                    {point.title}
                  </h3>
                  <p className="mt-1.5 text-slate-600">{point.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Platform Section
   ============================================ */

function PlatformSection() {
  const products = [
    {
      icon: ShieldCheck,
      title: "Credentialing & Provider Management",
      description:
        "Automate provider onboarding, verification, and privileging. Go from months to days.",
    },
    {
      icon: CalendarClock,
      title: "Workforce & Scheduling",
      description:
        "AI-powered scheduling that matches staff to demand in real-time. No more guesswork.",
    },
    {
      icon: ClipboardCheck,
      title: "Compliance & Safety",
      description:
        "Continuous monitoring with automated alerts. Stay audit-ready 365 days a year.",
    },
    {
      icon: BarChart3,
      title: "Analytics & Insights",
      description:
        "Real-time dashboards and custom reports. See what matters, when it matters.",
    },
  ];

  return (
    <section id="platform" className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            The Platform
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
            One platform. Every operation.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Helios connects credentialing, workforce, compliance, and analytics
            into a single, intelligent system.
          </p>
        </AnimatedSection>

        <div className="mx-auto mt-16 grid max-w-5xl grid-cols-1 gap-6 sm:grid-cols-2 lg:gap-8">
          {products.map((product, i) => (
            <AnimatedSection key={product.title} delay={i * 0.1}>
              <div className="helios-card group flex h-full flex-col p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50 text-amber-600 transition-colors group-hover:bg-amber-100">
                  <product.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 text-lg font-semibold text-navy-900">
                  {product.title}
                </h3>
                <p className="mt-2 leading-relaxed text-slate-600">
                  {product.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   Why Helios / Differentiators Section
   ============================================ */

function WhyHeliosSection() {
  const comparisons = [
    {
      helios: "Modern, intuitive UI",
      legacy: "Clunky, outdated interfaces",
    },
    {
      helios: "Deploy in weeks",
      legacy: "6-12 month implementations",
    },
    {
      helios: "Mobile-first design",
      legacy: "Desktop-only access",
    },
    {
      helios: "AI-powered automation",
      legacy: "Manual workflows",
    },
    {
      helios: "Transparent pricing",
      legacy: "Hidden costs and surprises",
    },
    {
      helios: "24/7 dedicated support",
      legacy: "Inconsistent service",
    },
  ];

  return (
    <section className="bg-slate-50 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            Why Helios
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
            Built different. Built better.
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            See how Helios compares to the legacy platforms you&apos;re used to.
          </p>
        </AnimatedSection>

        <AnimatedSection
          className="mx-auto mt-16 max-w-3xl"
          delay={0.15}
        >
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            {/* Header Row */}
            <div className="grid grid-cols-2 border-b border-slate-200">
              <div className="flex items-center gap-2.5 bg-amber-50 px-6 py-4 lg:px-8">
                <div className="flex h-7 w-7 items-center justify-center rounded-md bg-amber-500 text-white">
                  <Sun className="h-4 w-4" />
                </div>
                <span className="text-sm font-bold tracking-tight text-navy-900">
                  Helios Health
                </span>
              </div>
              <div className="flex items-center px-6 py-4 lg:px-8">
                <span className="text-sm font-semibold text-slate-500">
                  Legacy Platforms
                </span>
              </div>
            </div>

            {/* Comparison Rows */}
            {comparisons.map((row, i) => (
              <div
                key={i}
                className={`grid grid-cols-2 ${
                  i < comparisons.length - 1
                    ? "border-b border-slate-100"
                    : ""
                }`}
              >
                <div className="flex items-center gap-3 px-6 py-4 lg:px-8">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                    <Check className="h-3.5 w-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-sm font-medium text-navy-900">
                    {row.helios}
                  </span>
                </div>
                <div className="flex items-center gap-3 px-6 py-4 lg:px-8">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-100 text-red-500">
                    <X className="h-3.5 w-3.5" strokeWidth={3} />
                  </div>
                  <span className="text-sm text-slate-500">{row.legacy}</span>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ============================================
   Metrics / Social Proof Section
   ============================================ */

function MetricsSection() {
  const metrics = [
    { value: "500+", label: "Hospitals" },
    { value: "2M+", label: "Providers credentialed" },
    { value: "98%", label: "Customer satisfaction" },
    { value: "$2.1B", label: "Saved in operational costs" },
  ];

  return (
    <section className="bg-white py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-600">
            Social Proof
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-navy-900 sm:text-4xl lg:text-5xl">
            Trusted by leading health systems
          </h2>
        </AnimatedSection>

        {/* Metrics Grid */}
        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-2 gap-8 lg:grid-cols-4 lg:gap-12">
          {metrics.map((metric, i) => (
            <AnimatedSection key={metric.label} delay={i * 0.1}>
              <div className="text-center">
                <div className="text-4xl font-bold tracking-tight text-navy-900 lg:text-5xl">
                  {metric.value}
                </div>
                <div className="mt-2 text-sm font-medium text-slate-500">
                  {metric.label}
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Testimonial */}
        <AnimatedSection className="mx-auto mt-20 max-w-3xl" delay={0.2}>
          <div className="relative rounded-2xl border border-slate-200 bg-slate-50 p-8 lg:p-12">
            {/* Quote mark */}
            <div className="absolute -top-4 left-8 flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-white lg:left-12">
              <span className="mt-[-2px] text-lg font-bold leading-none">
                &ldquo;
              </span>
            </div>
            <blockquote className="text-lg leading-relaxed text-navy-900 lg:text-xl">
              Helios transformed our credentialing process from a 90-day
              nightmare into a 5-day breeze. Our team finally has time to focus
              on what matters — patient care.
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-amber-100 text-amber-700">
                <span className="text-sm font-bold">SC</span>
              </div>
              <div>
                <div className="font-semibold text-navy-900">
                  Dr. Sarah Chen
                </div>
                <div className="text-sm text-slate-500">
                  VP of Medical Affairs
                </div>
              </div>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ============================================
   CTA Section
   ============================================ */

function CTASection() {
  return (
    <section id="demo" className="bg-navy-900 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <AnimatedSection className="mx-auto max-w-2xl text-center">
          {/* Accent bar */}
          <div className="mx-auto mb-8 h-1 w-12 rounded-full bg-amber-500" />

          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
            Ready to illuminate your operations?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-lg text-slate-400">
            Join the health systems that chose clarity over complexity.
          </p>
          <div className="mt-10">
            <Link
              href="/pricing"
              className="inline-flex items-center gap-2 rounded-xl bg-amber-500 px-8 py-4 text-base font-semibold text-white shadow-lg transition-all hover:bg-amber-600 hover:shadow-xl"
            >
              Request a Demo
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <p className="mt-5 text-sm text-slate-500">
            No commitment required. See results in your first 30 days.
          </p>
        </AnimatedSection>
      </div>
    </section>
  );
}

/* ============================================
   Footer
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
            <Link href="/" className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-amber-500 text-white">
                <Sun className="h-5 w-5" />
              </div>
              <span className="text-lg font-semibold tracking-tight text-navy-900">
                Helios Health
              </span>
            </Link>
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

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <PlatformSection />
      <WhyHeliosSection />
      <MetricsSection />
      <CTASection />
      <Footer />
    </div>
  );
}
