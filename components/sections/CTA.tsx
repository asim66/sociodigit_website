"use client";

import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export function CTA() {
    return (
        <section className="py-32 relative overflow-hidden">
            {/* Background Gradients */}
            <div className="absolute inset-0 bg-background">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-neon-blue/10 rounded-full blur-[120px] animate-pulse mix-blend-screen" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-neon-violet/10 rounded-full blur-[100px] animate-pulse delay-700 mix-blend-screen" />
            </div>

            <div className="container relative z-10 px-4 md:px-6 text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-7xl font-bold font-display mb-8 text-white tracking-tight"
                >
                    Ready to Transform Your <br />
                    <span className="text-gradient drop-shadow-[0_0_15px_rgba(0,243,255,0.3)]">Digital Future?</span>
                </motion.h2>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.1 }}
                    className="text-xl md:text-2xl text-gray-300 mb-12 max-w-3xl mx-auto leading-relaxed"
                >
                    Stop competing and start dominating. Let&apos;s build a strategy that scales with your ambition.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.2 }}
                >
                    <a
                        href="https://wa.me/919438171771"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center rounded-full text-lg h-16 px-10 bg-white text-black font-bold shadow-[0_0_50px_rgba(0,243,255,0.4)] hover:shadow-[0_0_80px_rgba(0,243,255,0.6)] hover:bg-neon-blue transition-all duration-500"
                    >
                        Start Your Project with Sociodigit
                        <ArrowRight className="ml-2 h-6 w-6" />
                    </a>
                </motion.div>
            </div>
        </section>
    );
}
