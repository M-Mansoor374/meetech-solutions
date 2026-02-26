"use client";

import { useState } from "react";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import NeuralBackground from "@/components/background/NeuralBackground";

type ServiceDetail = {
  id: string;
  title: string;
  description: string;
  boldPhrase?: string;
  bullets: string[];
};

const CUSTOMER_DATA: ServiceDetail[] = [
  {
    id: "data-ingestion",
    title: "Real-time Data Ingestion",
    description: "We architect robust pipelines that aggregate data from multiple sources instantly, ensuring your dashboard reflects the most current business state.",
    boldPhrase: "aggregate data from multiple sources instantly",
    bullets: [
      "Multi-source API Integration",
      "Webhook Listener Setup",
      "Cloud Database Connectivity",
      "Data Normalization",
      "Streaming Architecture",
    ],
  },
  {
    id: "visual-design",
    title: "Intuitive UI/UX Design",
    description: "Our design philosophy centers on clarity, creating high-fidelity interfaces that make complex datasets easy to interpret at a glance.",
    boldPhrase: "high-fidelity interfaces",
    bullets: [
      "Custom Chart Components",
      "Interactive Data Grids",
      "User-Centric Layouts",
      "Dark & Light Mode Support",
      "Responsive Mobile Views",
    ],
  },
  {
    id: "performance",
    title: "Optimized Performance",
    description: "We leverage advanced caching and server-side rendering to ensure your dashboards load fast, even when handling millions of data points.",
    boldPhrase: "even when handling millions of data points",
    bullets: [
      "Incremental Static Regeneration",
      "Edge Caching Strategies",
      "Optimized Query Execution",
      "Virtual Scrolling Lists",
      "Lazy-loaded Visuals",
    ],
  },
  {
    id: "security",
    title: "Enterprise-Grade Security",
    description: "Protecting your sensitive business intelligence is our priority, implementing rigorous auth protocols and data encryption standards.",
    boldPhrase: "rigorous auth protocols and encryption",
    bullets: [
      "Role-Based Access Control",
      "JWT & OAuth2 Integration",
      "End-to-End Encryption",
      "Audit Log Generation",
      "GDPR/HIPAA Compliance",
    ],
  },
  {
    id: "custom-metrics",
    title: "Custom KPI Tracking",
    description: "We don't just show data; we build custom logic to track the specific Key Performance Indicators that drive your unique business growth.",
    boldPhrase: "track the specific KPIs",
    bullets: [
      "Dynamic Goal Tracking",
      "Conversion Rate Analysis",
      "Retention Rate Modeling",
      "Custom Formula Engines",
      "Automated PDF Reporting",
    ],
  },
  {
    id: "ai-insights",
    title: "AI-Powered Insights",
    description: "Harness the power of machine learning to identify trends, forecast future performance, and receive automated anomalies alerts.",
    boldPhrase: "identify trends and forecast performance",
    bullets: [
      "Predictive Analytics",
      "Anomaly Detection",
      "Natural Language Queries",
      "Trend Pattern Recognition",
      "Automated Smart Alerts",
    ],
  },
];

const HOW_WE_SERVE = [
  {
    title: "Bespoke Architecture",
    desc: "We build custom analytics engines tailored to your specific data structure, avoiding the limitations of 'off-the-shelf' SaaS platforms.",
    icon: "lean",
  },
  {
    title: "High-Speed Delivery",
    desc: "Utilizing pre-built component libraries and optimized workflows, we move from data audit to live dashboard in record time.",
    icon: "speed",
  },
  {
    title: "Infinite Scalability",
    desc: "Our dashboards are built on serverless architecture, ensuring they remain responsive whether you have 10 users or 10,000.",
    icon: "scalable",
  },
  {
    title: "Actionable Clarity",
    desc: "We focus on 'Data Storytelling'—ensuring every chart and graph provides a clear path toward a business decision.",
    icon: "data",
  },
  {
    title: "Expert Consulting",
    desc: "Our team includes data scientists who help you determine which metrics actually matter for your bottom line.",
    icon: "expertise",
  },
  {
    title: "Continuous Evolution",
    desc: "As your data grows, we provide ongoing updates to queries and visualizations to match your changing business needs.",
    icon: "support",
  },
];

function ServeIcon({ type }: { type: string }) {
  const cn = "h-6 w-6 shrink-0";
  const stroke = "currentColor";
  const strokeWidth = 2;
  const strokeLinecap = "round";
  const strokeLinejoin = "round";
  switch (type) {
    case "lean":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
        </svg>
      );
    case "speed":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      );
    case "scalable":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      );
    case "data":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <line x1="12" y1="20" x2="12" y2="10" />
          <line x1="18" y1="20" x2="18" y2="4" />
          <line x1="6" y1="20" x2="6" y2="16" />
        </svg>
      );
    case "expertise":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
        </svg>
      );
    case "support":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        </svg>
      );
    default:
      return null;
  }
}

function CheckIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M20 6L9 17l-5-5" />
    </svg>
  );
}

export default function AnalyticsDashboardPage() {
  const reduce = Boolean(useReducedMotion());
  const ease = [0.25, 0.46, 0.45, 0.94] as const;
  const duration = 0.5;
  const [selectedServiceId, setSelectedServiceId] = useState<string>("data-ingestion");
  const selected = CUSTOMER_DATA.find((s) => s.id === selectedServiceId) ?? CUSTOMER_DATA[0];
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.98]);

  return (
    <div className="relative min-h-screen w-full bg-bg-page text-text-primary selection:bg-accent selection:text-text-inverse overflow-hidden font-sans transition-colors duration-500">
      {/* Decorative Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-default)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-default)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />

      {/* Hero Interactive Background */}
      <NeuralBackground />

      {/* Atmospheric Radial Blur */}
      <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 h-[600px] w-[900px] bg-accent/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Hero Section */}
      <motion.section
        style={{ opacity, scale }}
        className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] px-6 py-20 text-center"
      >
        {/* Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
        >
          Custom Analytics <span className="text-accent">Dashboards</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-text-body leading-relaxed"
        >
          Visualize your business growth with high-performance dashboards that turn fragmented data into strategic intelligence.
        </motion.p>

        {/* Breadcrumb */}
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm"
          aria-label="Breadcrumb"
        >
          <Link
            href="/"
            className="rounded-lg px-3 py-1.5 font-medium text-text-muted transition-all hover:text-accent"
          >
            Home
          </Link>
          <span className="text-text-muted">/</span>
          <Link
            href="/services"
            className="rounded-lg px-3 py-1.5 font-medium text-text-muted transition-all hover:text-accent"
          >
            Services
          </Link>
          <span className="text-text-muted">/</span>
          <span className="rounded-lg px-3 py-1.5 font-semibold text-accent">
            Analytics Dashboards
          </span>
        </motion.nav>
      </motion.section>

      {/* Infinite Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40"
      >
        <span className="text-[9px] font-black tracking-[0.4em] uppercase text-text-muted">
          Analyze
        </span>
        <div className="w-[1.5px] h-12 bg-gradient-to-b from-accent via-accent/50 to-transparent rounded-full" />
      </motion.div>

      {/* Content Sections */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
        <div className="mx-auto max-w-5xl">
          {/* Why Choice */}
          <motion.section
            aria-labelledby="why-heading"
            className="border-t border-border-default py-12 md:py-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={reduce ? {} : { hidden: {}, visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } } }}
          >
            <h2 id="why-heading" className="text-xl font-bold tracking-tight text-text-primary md:text-2xl">
              Why Choose Us for Business Intelligence?
            </h2>
            <motion.p
              className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-text-body md:text-base"
              variants={reduce ? {} : { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration, ease }}
            >
              We transform raw data into actionable insights that drive smarter decisions and stronger growth. Our dashboard solutions help teams track performance, spot anomalies, and uncover opportunities at scale.
            </motion.p>

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-10">
              <nav
                aria-label="Service categories"
                className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-1 lg:grid-rows-6"
              >
                {CUSTOMER_DATA.map((s) => {
                  const isActive = selectedServiceId === s.id;
                  return (
                    <motion.button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedServiceId(s.id)}
                      whileHover={reduce ? undefined : { scale: 1.02 }}
                      whileTap={reduce ? undefined : { scale: 0.98 }}
                      className={`flex items-center justify-center rounded-xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus-ring focus-visible:ring-offset-2 focus-visible:ring-offset-bg-page md:py-4 md:text-base ${isActive
                        ? "border-accent bg-accent text-text-inverse shadow-lg"
                        : "border-border-default bg-bg-card text-text-primary hover:border-accent/40 hover:bg-bg-subtle hover:shadow-md"
                        }`}
                    >
                      {s.title}
                    </motion.button>
                  );
                })}
              </nav>

              <motion.div
                layout
                className="relative overflow-hidden rounded-2xl border-2 border-border-default border-l-4 border-t-4 border-l-accent border-t-accent bg-bg-card"
              >
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/5 to-accent-secondary/5" aria-hidden />
                <div className="relative p-6 md:p-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={selectedServiceId}
                      initial={reduce ? undefined : { opacity: 0, x: 16 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={reduce ? { opacity: 0 } : { opacity: 0, x: -12 }}
                      transition={{ duration: 0.3, ease }}
                      className="space-y-6"
                    >
                      <h3 className="text-xl font-bold tracking-tight text-text-primary md:text-2xl">
                        {selected.title}
                      </h3>
                      <p className="text-[0.9375rem] leading-relaxed text-text-body md:text-base">
                        {selected.boldPhrase ? (
                          <>
                            {selected.description.split(selected.boldPhrase)[0]}
                            <strong className="font-semibold text-text-primary">{selected.boldPhrase}</strong>
                            {selected.description.split(selected.boldPhrase)[1]}
                          </>
                        ) : (
                          selected.description
                        )}
                      </p>
                      <ul className="space-y-3" role="list">
                        {selected.bullets.map((item: string, i: number) => (
                          <motion.li
                            key={item}
                            initial={reduce ? undefined : { opacity: 0, x: -8 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.25, delay: i * 0.04, ease }}
                            className="flex items-center gap-3 rounded-lg border border-border-default bg-bg-surface px-4 py-3"
                          >
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-text-inverse">
                              <CheckIcon />
                            </span>
                            <span className="text-[0.9375rem] font-medium text-text-body md:text-base">{item}</span>
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </motion.section>

          <motion.section
            aria-labelledby="serve-heading"
            className="border-t border-border-default py-14 md:py-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={reduce ? {} : { hidden: {}, visible: { transition: { staggerChildren: 0.08, delayChildren: 0.06 } } }}
          >
            <div className="mx-auto max-w-3xl text-center">
              <h2 id="serve-heading" className="text-2xl font-bold tracking-tight text-text-primary md:text-3xl">
                How We Deliver Value?
              </h2>
              <motion.div
                className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-accent to-accent-secondary"
                initial={reduce ? undefined : { scaleX: 0 }}
                whileInView={reduce ? undefined : { scaleX: 1 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.4, ease }}
                style={{ transformOrigin: "center" }}
              />
              <motion.p
                className="mt-6 text-[0.9375rem] leading-relaxed text-text-body md:text-base"
                initial={reduce ? undefined : { opacity: 0, y: 10 }}
                whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration, ease }}
              >
                We partner with data-driven teams to build visualization platforms that clarify complexity and drive ROI through superior technical execution.
              </motion.p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {HOW_WE_SERVE.map(({ title, desc, icon }) => (
                <motion.article
                  key={title}
                  variants={reduce ? {} : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }}
                  transition={{ duration, ease }}
                  className="group relative flex flex-col rounded-2xl border-2 border-border-default bg-bg-card p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-accent/50 hover:shadow-xl md:p-8"
                >
                  <div
                    className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/8 to-accent-secondary/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                    aria-hidden
                  />
                  <div className="relative flex flex-col items-center text-center">
                    <span className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-text-inverse transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg">
                      <ServeIcon type={icon} />
                    </span>
                    <h3 className="text-[1.0625rem] font-bold tracking-tight text-text-primary md:text-lg">{title}</h3>
                  </div>
                  <p className="relative mt-4 text-left text-[0.9375rem] leading-relaxed text-text-body md:text-base">
                    {desc}
                  </p>
                </motion.article>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}