"use client";

import { useState } from "react";
import { useReducedMotion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import NeuralBackground from "@/components/background/NeuralBackground";
import {
  CalendarPlus,
  CheckCircle2,
  FilePlus,
  Users,
  Smartphone,
  Zap,
  Globe, Inbox
} from "lucide-react";

type ServiceDetail = {
  id: string;
  title: string;
  description: string;
  boldPhrase?: string;
  bullets: string[];
};
const TECH_ITEMS = [
  { name: "Google Calendar", icon: <CalendarPlus className="w-8 h-8" /> },
  { name: "Zoom", icon: <Users className="w-8 h-8" /> },
  { name: "Stripe", icon: <Zap className="w-8 h-8" /> },
  { name: "Email Notifications", icon: <Smartphone className="w-8 h-8" /> },
  { name: "Booking Portal", icon: <Globe className="w-8 h-8" /> },
  { name: "PDF Upload", icon: <FilePlus className="w-8 h-8" /> },
];

const WHY_FIRST_CHOICE_SERVICES: ServiceDetail[] = [
  {
    id: "whatsapp",
    title: "WhatsApp Broadcasting",
    description: "We help you reach thousands of customers instantly on the world's most popular messaging app with automated, high-conversion templates.",
    boldPhrase: "reach thousands of customers instantly",
    bullets: [
      "Official WhatsApp Business API",
      "Bulk Messaging & Automation",
      "Interactive Buttons & Quick Replies",
      "Real-time Delivery Analytics",
      "Green Tick Verification Support",
    ],
  },
  {
    id: "email",
    title: "Email Marketing",
    description: "We design and execute data-driven email campaigns that bypass the spam folder and land directly in your customer's inbox for maximum impact.",
    boldPhrase: "data-driven email campaigns",
    bullets: [
      "Drip Campaigns & Workflows",
      "HTML Template Design",
      "A/B Testing & Personalization",
      "List Segmentation & Management",
      "Spam Score Optimization",
    ],
  },
  {
    id: "sms",
    title: "SMS Campaigns",
    description: "Our SMS broadcasting solutions ensure high open rates for time-sensitive alerts, promotional offers, and critical business updates.",
    boldPhrase: "ensure high open rates",
    bullets: [
      "Transactional & Promotional SMS",
      "Global Gateway Integration",
      "Scheduled Batch Sending",
      "URL Shortening & Tracking",
      "DLT Registration Assistance",
    ],
  },
  {
    id: "voice",
    title: "Voice Broadcasting",
    description: "Deliver personalized pre-recorded voice messages to your audience at scale, perfect for political campaigns, reminders, and surveys.",
    boldPhrase: "personalized pre-recorded voice messages",
    bullets: [
      "Automated Outbound Dialing",
      "Text-to-Speech Integration",
      "IVR Interactive Responses",
      "Multilingual Support",
      "Call Logs & Performance Reports",
    ],
  },
  {
    id: "automation",
    title: "Omnichannel Automation",
    description: "We synchronize your broadcasting across all channels so your brand message remains consistent and reaches users where they are most active.",
    boldPhrase: "synchronize your broadcasting",
    bullets: [
      "Cross-Channel User Journeys",
      "Behavior-Triggered Alerts",
      "Unified Customer Profiles",
      "Automated Re-targeting",
      "Centralized Dashboard Control",
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Reporting",
    description: "Gain deep insights into your campaign performance with detailed reports on open rates, click-through rates, and conversion metrics.",
    boldPhrase: "deep insights into performance",
    bullets: [
      "Real-time Tracking Dashboards",
      "Conversion Attribution",
      "Bounce & Unsubscribe Tracking",
      "Audience Sentiment Analysis",
      "ROI & Growth Forecasting",
    ],
  },
  {
    id: "segmentation",
    title: "Audience Segmentation",
    description: "We help you divide your audience based on behavior and demographics to ensure every broadcast is relevant and highly targeted.",
    boldPhrase: "highly targeted broadcasts",
    bullets: [
      "Demographic & Geo-Filtering",
      "Past Purchase Behavior Sync",
      "Custom User Tags",
      "Dynamic Content Insertion",
      "Automated List Cleaning",
    ],
  },
  {
    id: "compliance",
    title: "Compliance & Security",
    description: "We ensure all your broadcasting campaigns adhere to international regulations like GDPR and TCPA, keeping your brand safe and reputable.",
    boldPhrase: "adhere to international regulations",
    bullets: [
      "Opt-in/Opt-out Management",
      "Data Encryption & Privacy",
      "Regulatory Compliance Audits",
      "Secure API Integrations",
      "Anti-Spam Policy Alignment",
    ],
  },
];

const HOW_WE_SERVE = [
  {
    title: "High Deliverability Rates",
    desc: "We use premium gateways and verified routes to ensure your messages actually reach the audience, avoiding spam filters and technical blocks.",
    icon: "custom", // UI logic remains same
  },
  {
    title: "Personalized Messaging",
    desc: "Every broadcast can be customized with dynamic fields like names and unique offers, making your communication feel personal and professional.",
    icon: "responsive",
  },
  {
    title: "Automated Workflows",
    desc: "Save time by scheduling campaigns in advance or setting up triggers that send messages automatically based on user actions.",
    icon: "ecommerce",
  },
  {
    title: "Interactive Engagement",
    desc: "Move beyond one-way communication with interactive elements like buttons, links, and quick-reply options to drive immediate action.",
    icon: "cms",
  },
  {
    title: "API-Driven Integration",
    desc: "Seamlessly connect your existing CRM or ERP systems with our broadcasting platform to automate your marketing funnel.",
    icon: "api",
  },
  {
    title: "Massive Scalability",
    desc: "Whether you are reaching 100 people or 10 million, our infrastructure handles high-volume traffic without any lag or downtime.",
    icon: "webapp",
  },
];

function ServeIcon({ type }: { type: string }) {
  const cn = "h-6 w-6 shrink-0";
  const stroke = "currentColor";
  const strokeWidth = 2;
  const strokeLinecap = "round";
  const strokeLinejoin = "round";
  switch (type) {
    case "custom":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
        </svg>
      );
    case "responsive":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="9" cy="7" r="4" />
          <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
          <path d="M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );
    case "ecommerce":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      );
    case "cms":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
        </svg>
      );
    case "api":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
        </svg>
      );
    case "webapp":
      return (
        <svg className={cn} viewBox="0 0 24 24" fill="none" stroke={stroke} strokeWidth={strokeWidth} strokeLinecap={strokeLinecap} strokeLinejoin={strokeLinejoin} aria-hidden>
          <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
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

export default function BroadcastingPage() {
  const reduce = Boolean(useReducedMotion());
  const ease = [0.25, 0.46, 0.45, 0.94] as const;
  const duration = 0.5;
  const [selectedServiceId, setSelectedServiceId] = useState<string>("whatsapp");
  const selected = WHY_FIRST_CHOICE_SERVICES.find((s) => s.id === selectedServiceId) ?? WHY_FIRST_CHOICE_SERVICES[0];
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.98]);

  return (
    <div className="relative min-h-screen w-full bg-bg-page text-text-primary selection:bg-accent selection:text-text-inverse overflow-hidden font-sans transition-colors duration-500">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-default)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-default)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-30 pointer-events-none" />
      <NeuralBackground />
      <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 h-[600px] w-[900px] bg-accent/5 blur-[140px] rounded-full pointer-events-none" />

      <motion.section style={{ opacity, scale }} className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] px-6 py-20 text-center">
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-4"
        >
          Broadcasting <span className="text-accent">Campaigns</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-text-body leading-relaxed"
        >
          Scale your reach with multi-channel broadcasting. Connect with your audience on WhatsApp, Email, and SMS with precision.
        </motion.p>

        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="rounded-lg px-3 py-1.5 font-medium text-text-muted transition-all hover:text-accent">Home</Link>
          <span className="text-text-muted">/</span>
          <Link href="/services" className="rounded-lg px-3 py-1.5 font-medium text-text-muted transition-all hover:text-accent">Services</Link>
          <span className="text-text-muted">/</span>
          <span className="rounded-lg px-3 py-1.5 font-semibold text-accent">Broadcasting</span>
        </motion.nav>
      </motion.section>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-40"
      >
        <span className="text-[9px] font-black tracking-[0.4em] uppercase text-text-muted">Explore</span>
        <div className="w-[1.5px] h-12 bg-gradient-to-b from-accent via-accent/50 to-transparent rounded-full" />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
        <div className="mx-auto max-w-5xl">
          {/* <motion.section
            aria-labelledby="tech-heading"
            className="border-t border-border-default py-14 md:py-20"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={reduce ? {} : { hidden: {}, visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } } }}
          >
            <h2 id="tech-heading" className="text-center text-2xl font-bold tracking-tight md:text-3xl">
              <span className="text-text-primary">Our Core</span>
              <span className="text-accent"> Channels</span>
            </h2>
            <div className="mx-auto mt-12 grid max-w-5xl grid-cols-4 gap-x-6 gap-y-12 sm:grid-cols-6 md:grid-cols-8 md:gap-x-10 md:gap-y-14">
              {TECH_ITEMS.map((tech, i) => (
                <motion.div key={tech.name} className="flex justify-center" variants={reduce ? {} : { hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }} transition={{ duration, ease }}>
                  <IconBox {...tech} />
                </motion.div>
              ))}
            </div>
          </motion.section> */}

          <motion.section
            aria-labelledby="why-heading"
            className="border-t border-border-default py-12 md:py-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={reduce ? {} : { hidden: {}, visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } } }}
          >
            <h2 id="why-heading" className="text-xl font-bold tracking-tight text-text-primary md:text-2xl">
              Why Choose Our Multi-Channel Broadcasting Solutions?
            </h2>
            <motion.p className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-text-body md:text-base" variants={reduce ? {} : { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }} transition={{ duration, ease }}>
              We provide powerful broadcasting tools designed to boost engagement and ROI. From verified WhatsApp Business API to high-speed SMS gateways, we deliver your message directly to your customer's hands with guaranteed precision.
            </motion.p>

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-10">
              <nav aria-label="Service categories" className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-1 lg:grid-rows-8">
                {WHY_FIRST_CHOICE_SERVICES.map((s) => {
                  const isActive = selectedServiceId === s.id;
                  return (
                    <motion.button
                      key={s.id}
                      type="button"
                      onClick={() => setSelectedServiceId(s.id)}
                      whileHover={reduce ? undefined : { scale: 1.02 }}
                      whileTap={reduce ? undefined : { scale: 0.98 }}
                      className={`flex items-center justify-center rounded-xl border-2 px-4 py-3.5 text-left text-sm font-semibold transition-all duration-300 ${isActive ? "border-accent bg-accent text-text-inverse shadow-lg" : "border-border-default bg-bg-card text-text-primary hover:border-accent/40 hover:bg-bg-subtle"}`}
                    >
                      {s.title}
                    </motion.button>
                  );
                })}
              </nav>

              <motion.div layout className="relative overflow-hidden rounded-2xl border-2 border-border-default border-l-4 border-t-4 border-l-accent border-t-accent bg-bg-card">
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
                      <h3 className="text-xl font-bold tracking-tight text-text-primary md:text-2xl">{selected.title}</h3>
                      <p className="text-[0.9375rem] leading-relaxed text-text-body md:text-base">
                        {selected.boldPhrase ? (
                          <>
                            {selected.description.split(selected.boldPhrase)[0]}
                            <strong className="font-semibold text-text-primary">{selected.boldPhrase}</strong>
                            {selected.description.split(selected.boldPhrase)[1]}
                          </>
                        ) : (selected.description)}
                      </p>
                      <ul className="space-y-3" role="list">
                        {selected.bullets.map((item, i) => (
                          <motion.li key={item} initial={reduce ? undefined : { opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25, delay: i * 0.04, ease }} className="flex items-center gap-3 rounded-lg border border-border-default bg-bg-surface px-4 py-3">
                            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-accent text-text-inverse"><CheckIcon /></span>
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
              <h2 id="serve-heading" className="text-2xl font-bold tracking-tight text-text-primary md:text-3xl">How We Serve Your Growth?</h2>
              <motion.div className="mx-auto mt-3 h-1 w-14 rounded-full bg-gradient-to-r from-accent to-accent-secondary" />
              <motion.p className="mt-6 text-[0.9375rem] leading-relaxed text-text-body md:text-base">
                We handle the technical complexities of mass communication so you can focus on your message. From compliance and gateway management to automation and deep analytics, we provide a 360-degree broadcasting ecosystem.
              </motion.p>
            </div>
            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {HOW_WE_SERVE.map(({ title, desc, icon }) => (
                <motion.article key={title} variants={reduce ? {} : { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }} transition={{ duration, ease }} className="group relative flex flex-col rounded-2xl border-2 border-border-default bg-bg-card p-6 shadow-sm transition-all duration-300 ease-out hover:-translate-y-2 hover:border-accent/50 hover:shadow-xl md:p-8">
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/8 to-accent-secondary/8 opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden />
                  <div className="relative flex flex-col items-center text-center">
                    <span className="mb-5 flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-accent text-text-inverse transition-all duration-300 group-hover:scale-110"><ServeIcon type={icon} /></span>
                    <h3 className="text-[1.0625rem] font-bold tracking-tight text-text-primary md:text-lg">{title}</h3>
                  </div>
                  <p className="relative mt-4 text-left text-[0.9375rem] leading-relaxed text-text-body md:text-base">{desc}</p>
                </motion.article>
              ))}
            </div>
          </motion.section>
        </div>
      </div>
    </div>
  );
}