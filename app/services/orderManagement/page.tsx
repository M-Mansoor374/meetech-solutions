"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence, useReducedMotion, useScroll, useTransform } from "framer-motion";
import {
  ShoppingBag,
  CreditCard,
  Truck,
  ShieldCheck,
  BarChart3,
  Users,
  Search,
  Smartphone,
  CheckIcon,
  CheckCircle2,
  Package,
  Store,
  Zap,
  Globe,
} from "lucide-react";
import NeuralBackground from "@/components/background/NeuralBackground";
import { cubicBezier } from "framer-motion";

// ── Platforms / Tech stack constants ──
const TECH_ITEMS = [
  { name: "Shopify", icon: <Store className="w-8 h-8" /> },
  { name: "WooCommerce", icon: <ShoppingBag className="w-8 h-8" /> },
  { name: "Magento", icon: <Package className="w-8 h-8" /> },
  { name: "BigCommerce", icon: <Globe className="w-8 h-8" /> },
  { name: "Stripe", icon: <CreditCard className="w-8 h-8" /> },
  { name: "Next.js", icon: <Zap className="w-8 h-8" /> },
  { name: "Redis", icon: <BarChart3 className="w-8 h-8" /> },
  { name: "Tailwind", icon: <Search className="w-8 h-8" /> },
];

type IconBoxProps = { name: string; icon: React.ReactNode };
const IconBox: React.FC<IconBoxProps> = ({ name, icon }) => (
  <div className="flex flex-col items-center gap-3 group">
    <div className="w-16 h-16 flex items-center justify-center rounded-2xl
              bg-bg-subtle border border-border-subtle
              group-hover:border-accent group-hover:bg-accent-muted
              transition-all duration-300"
    >
      <div className="text-text-muted group-hover:text-accent transition-colors">{icon}</div>
    </div>
    <span className="text-xs font-medium text-text-muted group-hover:text-text-primary transition-colors">{name}</span>
  </div>
);

// ── Order Management Services ──
const ORDER_MANAGEMENT_SERVICES = [
  {
    id: "order-tracking",
    title: "Order Tracking",
    description:
      "Monitor every stage of your customer orders with real-time updates and notifications.",
    boldPhrase: "real-time updates",
    bullets: [
      "Shipment Status Updates",
      "Automated Notifications",
      "Order History & Audit Trail",
      "Delivery ETA Estimation",
      "Customer Self-Service Portal",
    ],
  },
  {
    id: "inventory",
    title: "Inventory Management",
    description:
      "Maintain optimal stock levels and reduce fulfillment errors with our automated inventory solutions.",
    boldPhrase: "optimal stock levels",
    bullets: [
      "Real-Time Inventory Sync",
      "Stock Alerts & Replenishment",
      "Multi-Warehouse Management",
      "SKU & Barcode Tracking",
      "Supplier Integration",
    ],
  },
  {
    id: "payments",
    title: "Payment Processing",
    description:
      "Secure and efficient handling of online payments and refunds, integrated with your preferred gateways.",
    boldPhrase: "Secure and efficient handling",
    bullets: [
      "PCI-Compliant Payment Gateways",
      "Refund & Chargeback Management",
      "Multi-Currency Support",
      "Subscription & Recurring Billing",
      "Fraud Detection & Prevention",
    ],
  },
  {
    id: "analytics",
    title: "Analytics & Reporting",
    description:
      "Gain actionable insights into orders, sales, and customer behaviors to drive smarter business decisions.",
    boldPhrase: "actionable insights",
    bullets: [
      "Order Volume & Revenue Reports",
      "Customer Segmentation",
      "Top Products & Trends",
      "Sales Forecasting",
      "Custom Dashboard Creation",
    ],
  },
  {
    id: "shipping",
    title: "Shipping & Logistics",
    description:
      "Integrate with carriers and automate shipping labels, tracking, and returns for seamless fulfillment.",
    boldPhrase: "seamless fulfillment",
    bullets: [
      "Carrier Rate Comparison",
      "Automated Label Generation",
      "Shipment Tracking & Notifications",
      "Returns Management",
      "Warehouse Coordination",
    ],
  },
  {
    id: "customer-support",
    title: "Customer Support",
    description:
      "Streamline communications with customers and resolve issues efficiently with integrated support tools.",
    boldPhrase: "integrated support tools",
    bullets: [
      "Ticketing System Integration",
      "Live Chat & Email Support",
      "Automated Responses & FAQ",
      "Issue Escalation Management",
      "Customer Feedback Collection",
    ],
  },
];

// ── Features Section ──
const ORDER_MANAGEMENT_FEATURES = [
  {
    title: "Seamless Order Lifecycle",
    desc: "Track, process, and fulfill orders efficiently from checkout to delivery.",
    icon: <Truck className="w-6 h-6" />,
  },
  {
    title: "Omnichannel Sync",
    desc: "Manage orders from multiple sales channels in one unified system.",
    icon: <Smartphone className="w-6 h-6" />,
  },
  {
    title: "Scalable Infrastructure",
    desc: "Supports thousands of concurrent orders without downtime.",
    icon: <Zap className="w-6 h-6" />,
  },
  {
    title: "Data-Driven Insights",
    desc: "Leverage analytics to improve fulfillment and customer satisfaction.",
    icon: <BarChart3 className="w-6 h-6" />,
  },
  {
    title: "Secure Transactions",
    desc: "Protect sensitive data with enterprise-grade encryption and compliance.",
    icon: <ShieldCheck className="w-6 h-6" />,
  },
  {
    title: "24/7 Customer Service",
    desc: "Continuous support ensures smooth order processing anytime.",
    icon: <Users className="w-6 h-6" />,
  },
];

export default function OrderManagement() {
  const reduce = useReducedMotion();
  const ease = cubicBezier(0.25, 0.46, 0.45, 0.94);
  const duration = 0.5;
  const [selectedServiceId, setSelectedServiceId] = useState("order-tracking");

  const selected = useMemo(
    () => ORDER_MANAGEMENT_SERVICES.find((s) => s.id === selectedServiceId) ?? ORDER_MANAGEMENT_SERVICES[0],
    [selectedServiceId]
  );

  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);
  const scale = useTransform(scrollY, [0, 400], [1, 0.98]);

  return (
    <div className="relative min-h-screen w-full bg-bg-page text-text-body selection:bg-accent-muted selection:text-text-inverse overflow-hidden font-sans transition-colors duration-500">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-default)_1px,transparent_1px),
                     linear-gradient(to_bottom,var(--border-default)_1px,transparent_1px)]
                     bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]
                     opacity-30 pointer-events-none"
      />

      <NeuralBackground />

      <div className="absolute -top-[15%] left-1/2 -translate-x-1/2 h-[600px] w-[900px] bg-accent/5 blur-[140px] rounded-full pointer-events-none" />

      {/* Hero Section */}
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
          Order <span className="text-accent">Management</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-2xl text-lg md:text-xl text-text-muted leading-relaxed"
        >
          Optimize your order lifecycle, fulfillment, and customer satisfaction with our robust order management platform.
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
                                 <span className="rounded-lg px-3 py-1.5 font-semibold text-accent">Order Management</span>
                            </motion.nav>
      </motion.section>

      {/* Content Wrapper */}
      <div className="relative z-10 mx-auto max-w-5xl px-4 md:px-8">
        {/* Technologies Section */}
        <motion.section
          className="border-t border-border-subtle py-14 md:py-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.04 } } }}
        >
          <h2 className="text-center text-2xl font-bold tracking-tight md:text-3xl text-text-primary">
            Tech <span className="text-accent">Stack</span>
          </h2>
          <div className="mx-auto mt-12 grid grid-cols-4 gap-x-6 gap-y-12 sm:grid-cols-4 md:grid-cols-8">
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
        </motion.section>

        {/* Services Section */}
        <motion.section
          aria-labelledby="why-heading"
          className="border-t border-border-default py-12 md:py-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={reduce ? {} : { hidden: {}, visible: { transition: { staggerChildren: 0.04, delayChildren: 0.06 } } }}
        >
          <h2 id="why-heading" className="text-xl font-bold tracking-tight text-text-primary md:text-2xl">
            Why Choose Us for Order Managements?
          </h2>
          <motion.p
            className="mt-4 max-w-3xl text-[0.9375rem] leading-relaxed text-text-body md:text-base"
            variants={reduce ? {} : { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } }}
            transition={{ duration, ease }}
          >
            We build intelligent order management solutions that streamline order processing, automate workflows, and transform transactions into seamless customer experiences. Our systems help businesses track orders in real time, reduce errors, and deliver efficient, end-to-end order operations.
          </motion.p>

          <div className="mt-10 grid gap-6 lg:grid-cols-[minmax(0,320px)_1fr] lg:gap-10">
            <nav
              aria-label="Service categories"
              className="grid grid-cols-2 gap-3 sm:grid-cols-2 md:gap-4 lg:grid-cols-1 lg:grid-rows-6"
            >
              {ORDER_MANAGEMENT_SERVICES.map((s) => {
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
                      {selected.bullets.map((item, i) => (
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

        {/* Features Section */}
        <motion.section
          className="border-t border-border-subtle py-14 md:py-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
        >
          <div className="mx-auto max-w-3xl text-center mb-16">
            <h2 className="text-2xl font-bold tracking-tight text-text-primary md:text-4xl">
              Key Platform Features
            </h2>
            <div className="mx-auto mt-4 h-1 w-16 rounded-full bg-accent" />
            <p className="mt-6 text-text-muted text-lg">
              Everything you need to manage orders efficiently and scale your operations.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {ORDER_MANAGEMENT_FEATURES.map(({ title, desc, icon }) => (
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
        </motion.section>
      </div>
    </div>
  );
}