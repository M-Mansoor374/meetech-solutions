"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  CalendarPlus,
  CheckCircle2,
  FilePlus,
  Users,
  Smartphone,
  Zap,
  Globe,
  CheckIcon
} from "lucide-react";
import NeuralBackground from "@/components/background/NeuralBackground";
import { cubicBezier } from "framer-motion";

// Tech stack / tools related to booking (for illustration)
const TECH_ITEMS = [
  { name: "Google Calendar", icon: <CalendarPlus className="w-8 h-8" /> },
  { name: "Zoom", icon: <Users className="w-8 h-8" /> },
  { name: "Stripe", icon: <Zap className="w-8 h-8" /> },
  { name: "Email Notifications", icon: <Smartphone className="w-8 h-8" /> },
  { name: "Booking Portal", icon: <Globe className="w-8 h-8" /> },
  { name: "PDF Upload", icon: <FilePlus className="w-8 h-8" /> },
];

type IconBoxProps = {
  name: string;
  icon: React.ReactNode;
};

const IconBox: React.FC<IconBoxProps> = ({ name, icon }) => (
  <div className="flex flex-col items-center gap-3 group">
    <div
      className="w-16 h-16 flex items-center justify-center rounded-2xl
      bg-bg-subtle border border-border-subtle
      group-hover:border-accent group-hover:bg-accent-muted
      transition-all duration-300"
    >
      <div className="text-text-muted group-hover:text-accent transition-colors">{icon}</div>
    </div>
    <span className="text-xs font-medium text-text-muted group-hover:text-text-primary transition-colors">{name}</span>
  </div>
);

// Booking service sections
const WHY_CHOOSE_BOOKING = [
  {
    id: "appointment",
    title: "Seamless Appointment Booking",
    description:
      "Allow clients to easily book appointments online with real-time availability and instant confirmations.",
    boldPhrase: "real-time availability",
    bullets: [
      "Customizable time slots",
      "Automated confirmations & reminders",
      "Integration with calendars",
      "Rescheduling & cancellation options",
      "Mobile-friendly booking portal"
    ],
  },
  {
    id: "document",
    title: "Document Upload",
    description:
      "Clients can securely upload necessary documents before their appointments to streamline the process.",
    boldPhrase: "securely upload necessary documents",
    bullets: [
      "Supports PDF, PNG, JPG formats",
      "Encrypted storage",
      "Automatic file organization",
      "Client-friendly interface",
      "Admin dashboard notifications"
    ],
  },
  {
    id: "task",
    title: "Task & Follow-ups",
    description:
      "Track tasks and follow-ups for each appointment to maintain service efficiency.",
    boldPhrase: "Track tasks and follow-ups",
    bullets: [
      "Create internal notes per client",
      "Automated reminders for follow-ups",
      "Assign tasks to staff",
      "Mark completed tasks",
      "Integrated reporting dashboard"
    ],
  },
  {
    id: "communication",
    title: "Client Communication",
    description:
      "Facilitate seamless communication with clients through messages, reminders, and notifications.",
    boldPhrase: "seamless communication",
    bullets: [
      "In-app messaging",
      "Email notifications",
      "SMS alerts",
      "Automated reminders",
      "Support for multiple channels"
    ],
  },
];

const HOW_WE_SERVE = [
  {
    title: "Intuitive Interface",
    desc: "Our booking system is designed for ease of use for both clients and admins.",
    icon: <CheckCircle2 className="w-6 h-6" />,
  },
  {
    title: "Mobile Ready",
    desc: "Book appointments on the go with a responsive and mobile-optimized platform.",
    icon: <Smartphone className="w-6 h-6" />,
  },
  {
    title: "Automated Workflows",
    desc: "Automate reminders, confirmations, and follow-ups for smoother operations.",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "Global Access",
    desc: "Clients can book appointments anytime from anywhere with our web portal.",
    icon: <Globe className="w-6 h-6" />,
  },
];

export default function AppointmentBooking() {
  const reduce = useReducedMotion();
  const ease = cubicBezier(0.25, 0.46, 0.45, 0.94);
  const duration = 0.5;
  const [selectedServiceId, setSelectedServiceId] = useState("appointment");

  const selected = useMemo(
    () => WHY_CHOOSE_BOOKING.find((s) => s.id === selectedServiceId) ?? WHY_CHOOSE_BOOKING[0],
    [selectedServiceId]
  );

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.98]);

  return (
    <div className="relative min-h-screen w-full bg-bg-page text-text-body selection:bg-accent-muted selection:text-text-inverse overflow-hidden font-sans transition-colors duration-500">
      <div
        className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-default)_1px,transparent_1px),
        linear-gradient(to_bottom,var(--border-default)_1px,transparent_1px)]
        bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]
        opacity-30 pointer-events-none"
      />

      <NeuralBackground />
      <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 h-[600px] w-[900px] bg-accent/5 blur-[140px] rounded-full pointer-events-none" />

      <motion.section
        style={{ opacity, scale }}
        className="relative z-10 flex flex-col items-center justify-center min-h-[60vh] px-6 py-20 text-center"
      >
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight mb-4 text-text-primary"
        >
          Appointment <span className="text-accent">Booking</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-text-muted leading-relaxed"
        >
          Schedule, manage, and track appointments effortlessly with our modern booking system.
        </motion.p>
        <motion.nav
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-10 flex flex-wrap items-center justify-center gap-2 text-sm"
        >
          <span className="rounded-lg px-3 py-1.5 font-medium text-text-muted hover:text-accent cursor-pointer">
            Home
          </span>
          <span className="text-text-muted">/</span>
          <span className="rounded-lg px-3 py-1.5 font-medium text-text-muted hover:text-accent cursor-pointer">
            Services
          </span>
          <span className="text-text-muted">/</span>
          <span className="rounded-lg px-3 py-1.5 font-semibold text-accent">Appointment Booking</span>
        </motion.nav>
      </motion.section>

      {/* Technologies Section */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8 border-t border-border-subtle py-14 md:py-20">
        <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl text-text-primary">
          Booking <span className="text-accent">Tools</span>
        </h2>
        <div className="mx-auto mt-12 grid grid-cols-4 gap-x-6 gap-y-12 sm:grid-cols-4 md:grid-cols-6">
          {TECH_ITEMS.map((tech) => (
            <motion.div
              key={tech.name}
              variants={{ hidden: { opacity: 0, y: 12 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration, ease }}
            >
              <IconBox {...tech} />
            </motion.div>
          ))}
        </div>
      </div>
      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
        <div className="mx-auto max-w-5xl">
          {/* Why Choose Booking */}
          <motion.section
            aria-labelledby="why-heading"
            className="border-t border-border-default py-12 md:py-16"
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={reduce ? {} : { hidden: {}, visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } } }}
          >
            <h2 id="why-heading" className="text-xl font-bold tracking-tight text-text-primary md:text-2xl">
              Why Choose Our Booking System?
            </h2>
            <motion.p
              className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-text-body md:text-base"
              variants={reduce ? {} : { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
              transition={{ duration, ease }}
            >
              We transform customer data into actionable insights that drive smarter decisions and stronger relationships. Our data solutions help businesses understand behavior, optimize performance, and deliver personalized experiences at scale.
            </motion.p>

            <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-10">
              <nav
                aria-label="Service categories"
                className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-1 lg:grid-rows-6"
              >
                {WHY_CHOOSE_BOOKING.map((s) => {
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


          {/* How We Serve */}
          <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8 border-t border-border-subtle py-14 md:py-20">
            <div className="mx-auto max-w-3xl text-center mb-16">
              <h2 className="text-2xl font-bold tracking-tight text-text-primary md:text-4xl">
                Efficient Appointment Management
              </h2>
              <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent" />
              <p className="mt-6 text-text-muted text-lg">
                We ensure seamless scheduling, notifications, and follow-ups for an organized client experience.
              </p>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {HOW_WE_SERVE.map(({ title, desc, icon }) => (
                <motion.article
                  key={title}
                  whileHover={{ y: -8 }}
                  className="group relative flex flex-col rounded-2xl border border-border-subtle bg-bg-subtle p-8 transition-all duration-300"
                >
                  <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="relative mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-accent text-text-inverse shadow-lg shadow-accent/20 group-hover:scale-110 transition-transform">
                    {icon}
                  </div>
                  <h3 className="relative text-xl font-bold text-text-primary mb-3">{title}</h3>
                  <p className="relative text-text-muted text-sm leading-relaxed">{desc}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}