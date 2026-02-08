"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, PlayCircle } from "lucide-react";

export function Hero() {
    return (
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
            {/* Background Elements */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-950/50 via-background to-background" />
                <div className="absolute top-[20%] left-[20%] w-[600px] h-[600px] bg-neon-blue/20 rounded-full blur-[120px] animate-pulse mix-blend-screen" />
                <div className="absolute bottom-[20%] right-[20%] w-[600px] h-[600px] bg-neon-violet/20 rounded-full blur-[120px] animate-pulse delay-1000 mix-blend-screen" />
            </div>

            {/* Grid Pattern Overlay */}
            <div className="absolute inset-0 z-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:64px_64px] [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_80%)]" />

            {/* Content */}
            <div className="container relative z-10 px-4 md:px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="inline-block mb-6 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm text-sm font-medium text-neon-blue shadow-[0_0_15px_rgba(0,243,255,0.3)]"
                >
                    🚀 Digital Growth, Engineered for Scale
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="text-6xl md:text-8xl lg:text-9xl font-bold font-display tracking-tighter mb-8 leading-[1.1]"
                >
                    <span className="text-white drop-shadow-lg">Transform Your</span>
                    <br />
                    <span className="text-gradient drop-shadow-[0_0_15px_rgba(0,243,255,0.4)]">Digital Future</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="max-w-3xl mx-auto text-lg md:text-2xl text-gray-300/90 mb-12 leading-relaxed"
                >
                    We blend data-driven strategy with award-winning creativity to build brands that don&apos;t just survive—they dominate.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-6"
                >
                    <Button variant="glow" size="lg" className="group text-lg px-8 py-6 h-auto">
                        Get a Free Strategy Call
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                    <Button variant="outline" size="lg" className="group border-white/10 text-white hover:bg-white/5 text-lg px-8 py-6 h-auto">
                        <PlayCircle className="mr-2 h-5 w-5 group-hover:text-neon-cyan" />
                        View Our Services
                    </Button>
                </motion.div>
            </div>

            {/* Floating Elements (Decorative) */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/3 left-[10%] w-16 h-16 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-md border border-white/10 hidden lg:block rotate-12"
            />
            <motion.div
                animate={{ y: [0, 20, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute bottom-1/3 right-[10%] w-20 h-20 rounded-full bg-gradient-to-tr from-neon-blue/20 to-neon-purple/20 backdrop-blur-md border border-white/10 hidden lg:block"
            />
        </section>
    );
}
