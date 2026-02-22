"use client";

import React from "react";
import {
     ArrowUpRight,
     Zap,
     UserCheck,
     Users2,
     CalendarClock,
     ChevronRight,
     ShieldCheck,
     Cpu,
     Lock,
     Globe,
     BarChart3,
} from "lucide-react";


// WHY MEETECH DATA
const WHY_MEETECH = [
     {
          title: "70% Cheaper",
          description:
               "Local agencies: AED 3K-5K/month. Meetech: AED 367/month. Same quality. Better price.",
          icon: <UserCheck className="w-5 h-5" />,
          stat: "AED 367/mo",
          image:
               "https://i.pinimg.com/736x/32/72/fd/3272fdbde5f3f2a613b4bfa3bc3f9135.jpg",
          tag: "Value",
     },
     {
          title: "24-Hour Setup",
          description:
               "Competitors: 2-4 weeks. Meetech: 24 hours. Time is money. We're fast.",
          icon: <CalendarClock className="w-5 h-5" />,
          stat: "24hr",
          image:
               "https://i.pinimg.com/736x/43/d4/e4/43d4e494f01c6bc41b56cfc4305007b7.jpg",
          tag: "Speed",
     },
     {
          title: "Local Support",
          description:
               "Not just software. Real people in UAE. Your timezone. Your language. Your success.",
          icon: <Users2 className="w-5 h-5" />,
          stat: "UAE Based",
          image:
               "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=800",
          tag: "Support",
     },
     {
          title: "30-Day Guarantee",
          description:
               "Not happy? Full refund. We're confident you'll see value immediately.",
          icon: <ShieldCheck className="w-5 h-5" />,
          stat: "Risk-Free",
          image:
               "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
          tag: "Guarantee",
     },
     {
          title: "No Long Contracts",
          description:
               "Month-to-month. Cancel anytime. We earn your business daily.",
          icon: <BarChart3 className="w-5 h-5" />,
          stat: "Flexible",
          image:
               "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
          tag: "Freedom",
     },
     {
          title: "Proven Results",
          description:
               "200+ customers. 95%+ retention. Real businesses. Real success stories.",
          icon: <Zap className="w-5 h-5" />,
          stat: "95%+ Retention",
          image:
               "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=800",
          tag: "Proof",
     },
];



// MAIN APP
const WhyMeetechh = () => {
     return (
          <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-body)] font-sans selection:bg-[var(--accent-primary)]/30 selection:text-[var(--text-inverse)] mb-40 md:mb-56 xl:px-6">

               {/* BACKGROUND DECORATION */}
               <div className="fixed inset-0 pointer-events-none z-0">
                    <div
                         className="absolute inset-0 opacity-[0.15]"
                         style={{
                              backgroundImage: `radial-gradient(circle at 2px 2px, var(--accent-primary) 1px, transparent 0)`,
                              backgroundSize: "48px 48px",
                         }}
                    />
                    <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-[var(--accent-primary)]/10 blur-[150px] rounded-lg" />
                    <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[var(--accent-secondary)]/10 blur-[150px] rounded-lg" />
               </div>

               <main className="relative z-10">
                    {/* HERO SECTION */}
                    <section className="relative py-32 md:py-56 border-b border-[var(--border-default)]/5">
                         <div className="mx-auto max-w-7xl px-6  grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">

                              {/* LEFT - STICKY CONTENT */}
                              <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-8">
                                   <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[var(--accent-primary)]/10 border border-[var(--accent-primary)]/20">
                                        <Cpu className="w-3.5 h-3.5 text-[var(--accent-primary)]" />
                                        <span className="text-[10px] font-bold uppercase tracking-[0.4em] text-[var(--accent-primary)]">
                                             Why Meetech
                                        </span>
                                   </div>

                                   <h1 className="text-5xl md:text-7xl font-black uppercase leading-[0.95] tracking-tighter text-[var(--text-primary)]">
                                        Why Choose <br /> Meetech
                                        <span className="text-[var(--accent-primary)]">.</span>
                                   </h1>

                                   <div className="space-y-6">
                                        <p className="text-xl leading-relaxed max-w-md text-[var(--text-muted)]">
                                             Enterprise quality at startup pricing. Local support. No long contracts. Real results.
                                        </p>

                                        <div className="grid grid-cols-2 gap-4 pt-8">
                                             <div className="p-4 rounded-2xl bg-[#1e40af]">
                                                  <div className="text-2xl font-black text-[var(--text-inverse)]">200+</div>
                                                  <div className="text-[10px] uppercase tracking-widest text-[var(--text-primary)]">Happy Customers</div>
                                             </div>
                                             <div className="p-4 rounded-2xl  bg-[#1e40af]">
                                                  <div className="text-2xl font-black text-[var(--text-inverse)]">95%+</div>
                                                  <div className="text-[10px] uppercase tracking-widest text-[var(--text-primary)]">Retention</div>
                                             </div>
                                        </div>
                                   </div>
                              </div>

                              {/* RIGHT - FEATURE CARDS */}
                              <div className=" md:col-span-6 lg:col-span-7 space-y-8 h-fit overflow-y-auto ">
                                   {WHY_MEETECH.map((item, i) => (
                                        <div
                                             key={i}
                                             className="group relative bg-[var(--bg-card)]/80 backdrop-blur-sm border border-[var(--border-default)]/10 rounded-[2.5rem] overflow-hidden hover:border-[var(--accent-primary)]/40 hover:bg-[var(--bg-surface)] transition-all duration-500"
                                        >
                                             <div className="flex flex-col md:flex-row">
                                                  <div className="flex-1 p-8 md:p-12 flex flex-col justify-between space-y-6">
                                                       <div className="flex justify-between items-start">
                                                            <div className="p-3 rounded-2xl bg-[var(--accent-primary)]/10 text-[var(--accent-primary)] group-hover:bg-[var(--accent-primary)] group-hover:text-[var(--text-inverse)] transition-all duration-300">
                                                                 {item.icon}
                                                            </div>
                                                            <div className="text-right">
                                                                 <span className="block text-[10px] font-black uppercase tracking-widest text-[var(--accent-primary)]">
                                                                      {item.stat}
                                                                 </span>
                                                                 <span className="block text-[9px] font-medium uppercase tracking-tighter text-[var(--text-muted)]">
                                                                      Current Metric
                                                                 </span>
                                                            </div>
                                                       </div>

                                                       <div>
                                                            <h3 className="text-2xl md:text-3xl font-black uppercase text-[var(--text-primary)] tracking-tight mb-3">
                                                                 {item.title}
                                                            </h3>
                                                            <p className="text-[var(--text-muted)] text-base leading-relaxed">{item.description}</p>
                                                       </div>

                                                       <div className="mt-10 flex items-center gap-3">
                                                            <div className="h-[1px] flex-1 bg-[var(--border-default)]/10" />
                                                            <span className="text-[10px] font-bold uppercase flex items-center gap-1 group-hover:text-[var(--accent-primary)] transition-colors">
                                                                 {item.tag} <ChevronRight className="w-3 h-3" />
                                                            </span>
                                                       </div>
                                                  </div>

                                                  <div className="md:w-[40%] relative min-h-[300px] md:min-h-full overflow-hidden">
                                                       <img
                                                            src={item.image}
                                                            alt={item.title}
                                                            className="absolute inset-0 w-full h-full object-cover grayscale opacity-50 group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-1000 ease-out"
                                                       />
                                                       <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-card)] via-transparent to-transparent md:block hidden" />
                                                       <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-card)] via-transparent to-transparent md:hidden" />

                                                       <div className="absolute bottom-4 right-4 bg-[var(--bg-surface)]/60 backdrop-blur-md border border-[var(--border-default)]/10 px-3 py-1 rounded-lg text-[9px] font-mono text-[var(--text-muted)]">
                                                            SRV-0{i + 1}.MTCH
                                                       </div>
                                                  </div>
                                             </div>
                                        </div>
                                   ))}
                              </div>

                         </div>
                    </section>
               </main>
          </div>
     );
}

export default WhyMeetechh;