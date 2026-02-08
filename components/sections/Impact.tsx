"use client";

import { motion } from "framer-motion";

export function Impact() {
    return (
        <section className="py-24 relative overflow-hidden bg-background">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    <div className="space-y-8">
                        <motion.h2
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="text-3xl md:text-5xl font-bold font-display"
                        >
                            <span className="text-white">Measurable </span>
                            <span className="text-gradient">Impact</span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.1 }}
                            className="text-gray-400 text-lg"
                        >
                            We don&apos;t just promise growth; we engineer it. Our data-first approach ensures every campaign delivers quantifiable results that move the needle.
                        </motion.p>

                        <div className="grid grid-cols-2 gap-6">
                            {[
                                { label: "Lead Gen Growth", value: "+210%" },
                                { label: "Conversion Rate", value: "3.5x" },
                                { label: "Cost Per Acquisition", value: "-45%" },
                                { label: "Client Retention", value: "96%" }
                            ].map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.2 + (i * 0.1) }}
                                    className="p-4 rounded-xl bg-white/5 border border-white/10"
                                >
                                    <div className="text-2xl font-bold text-neon-blue mb-1">{stat.value}</div>
                                    <div className="text-sm text-gray-500">{stat.label}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <div className="relative">
                        {/* Abstract Chart Visualization */}
                        <svg viewBox="0 0 400 300" className="w-full h-auto drop-shadow-[0_0_15px_rgba(0,243,255,0.3)]">
                            <defs>
                                <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="#00f3ff" stopOpacity="0.5" />
                                    <stop offset="100%" stopColor="#00f3ff" stopOpacity="0" />
                                </linearGradient>
                            </defs>

                            {/* Grid Lines */}
                            <line x1="40" y1="260" x2="380" y2="260" stroke="#333" strokeWidth="1" />
                            <line x1="40" y1="200" x2="380" y2="200" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />
                            <line x1="40" y1="140" x2="380" y2="140" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />
                            <line x1="40" y1="80" x2="380" y2="80" stroke="#333" strokeWidth="1" strokeDasharray="4 4" />

                            {/* Animated Path */}
                            <motion.path
                                d="M40,260 C100,260 120,200 180,180 S260,120 380,60"
                                fill="none"
                                stroke="#00f3ff"
                                strokeWidth="4"
                                strokeLinecap="round"
                                initial={{ pathLength: 0 }}
                                whileInView={{ pathLength: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 2, ease: "easeInOut" }}
                            />
                            <motion.path
                                d="M40,260 C100,260 120,200 180,180 S260,120 380,60 V260 H40 Z"
                                fill="url(#chartGradient)"
                                initial={{ opacity: 0 }}
                                whileInView={{ opacity: 1 }}
                                viewport={{ once: true }}
                                transition={{ duration: 1, delay: 1 }}
                            />

                            {/* Data Points */}
                            <motion.circle cx="180" cy="180" r="4" fill="#fff" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1 }} />
                            <motion.circle cx="380" cy="60" r="4" fill="#fff" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ delay: 1.5 }} />
                        </svg>

                        {/* Floating Card */}
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: -20 }}
                            viewport={{ once: true }}
                            transition={{ delay: 1.5, type: "spring" }}
                            className="absolute -bottom-6 -right-6 p-4 rounded-xl bg-background border border-neon-violet text-center shadow-lg"
                        >
                            <div className="text-neon-violet font-bold">+150%</div>
                            <div className="text-xs text-gray-400">Monthly Traffic</div>
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}
