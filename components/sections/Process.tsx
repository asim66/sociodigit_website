"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Search, Lightbulb, Code2, Rocket, TrendingUp } from "lucide-react";

const steps = [
    {
        title: "Discover",
        description: "We dive deep into your brand, audience, and goals to uncover hidden opportunities.",
        icon: Search,
    },
    {
        title: "Strategize",
        description: "We craft a data-driven roadmap tailored to your specific market position.",
        icon: Lightbulb,
    },
    {
        title: "Build",
        description: "Our engineers and designers bring the vision to life with cutting-edge technology.",
        icon: Code2,
    },
    {
        title: "Launch",
        description: "A flawless execution strategy ensures maximum impact on day one.",
        icon: Rocket,
    },
    {
        title: "Scale",
        description: "Continuous optimization and growth strategies to keep you ahead of the curve.",
        icon: TrendingUp,
    },
];

export function Process() {
    const containerRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start center", "end center"],
    });

    const lineHeight = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

    return (
        <section ref={containerRef} id="process" className="py-24 relative overflow-hidden bg-white/5">
            <div className="container px-4 md:px-6 relative z-10">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
                        <span className="text-white">Our </span>
                        <span className="text-gradient">Process</span>
                    </h2>
                </div>

                <div className="relative max-w-4xl mx-auto">
                    {/* Vertical Line */}
                    <div className="absolute left-[50%] top-0 bottom-0 w-1 bg-white/10 -translate-x-1/2 hidden md:block" />
                    <motion.div
                        style={{ height: lineHeight }}
                        className="absolute left-[50%] top-0 w-1 bg-gradient-to-b from-neon-blue via-neon-violet to-neon-cyan -translate-x-1/2 hidden md:block origin-top"
                    />

                    <div className="space-y-12 md:space-y-24">
                        {steps.map((step, index) => {
                            const Icon = step.icon;
                            const isEven = index % 2 === 0;

                            return (
                                <motion.div
                                    key={step.title}
                                    initial={{ opacity: 0, y: 50 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true, margin: "-100px" }}
                                    transition={{ duration: 0.6, delay: index * 0.1 }}
                                    className={`flex flex-col md:flex-row items-center gap-8 ${isEven ? "md:flex-row-reverse" : ""
                                        }`}
                                >
                                    <div className="flex-1 text-center md:text-left">
                                        <div className={`flex flex-col ${isEven ? "md:items-start" : "md:items-end"}`}>
                                            <h3 className="text-2xl font-bold text-white mb-2">{step.title}</h3>
                                            <p className="text-gray-400 max-w-sm">{step.description}</p>
                                        </div>
                                    </div>

                                    <div className="relative z-10 flex items-center justify-center w-16 h-16 rounded-full bg-background border border-neon-blue/50 shadow-[0_0_20px_rgba(0,243,255,0.2)]">
                                        <Icon className="w-8 h-8 text-neon-blue" />
                                    </div>

                                    <div className="flex-1" />
                                </motion.div>
                            );
                        })}
                    </div>
                </div>
            </div>
        </section>
    );
}
