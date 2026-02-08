"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Brain, Cpu, Sparkles, Network, Bot, Database } from "lucide-react";
import Link from "next/link";

export default function AIPage() {
    return (
        <main className="min-h-screen bg-[#050510] text-purple-50 font-sans relative overflow-hidden">
            {/* Background Orbs */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] bg-purple-600/20 rounded-full blur-[120px] animate-pulse-slow"></div>
                <div className="absolute bottom-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-cyan-600/10 rounded-full blur-[120px] animate-pulse-slow" style={{ animationDelay: '2s' }}></div>
            </div>

            <nav className="relative z-50 p-6">
                <Link href="/" className="inline-flex items-center gap-2 text-white/50 hover:text-white transition-colors backdrop-blur-md bg-white/5 px-4 py-2 rounded-full border border-white/10">
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back</span>
                </Link>
            </nav>

            <div className="container mx-auto px-6 py-12 relative z-10 flex flex-col items-center justify-center min-h-[80vh]">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="relative mb-12"
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-cyan-500 blur-3xl opacity-30"></div>
                    <Brain className="h-24 w-24 text-white relative z-10 mx-auto" strokeWidth={1} />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="text-5xl md:text-8xl font-thin text-center mb-8 tracking-tighter"
                >
                    AI <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-cyan-400">Solutions</span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="text-center text-xl text-purple-200/60 max-w-2xl leading-relaxed mb-16"
                >
                    Transcending human limitations through neural networks and machine learning.
                    We integrate intelligence into your business DNA.
                </motion.p>

                {/* Floating Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full max-w-5xl">
                    {[
                        { title: "Predictive Analytics", icon: Network, desc: "Forecast trends with deep learning algorithms." },
                        { title: "Generative AI", icon: Sparkles, desc: "Automate content creation and design at scale." },
                        { title: "Process Automation", icon: Bot, desc: "Intelligent agents handling complex workflows." },
                    ].map((item, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.8 + (i * 0.2) }}
                            whileHover={{ y: -10 }}
                            className="bg-white/5 border border-white/10 backdrop-blur-xl p-8 rounded-3xl hover:bg-white/10 hover:border-purple-500/50 transition-all duration-500 group"
                        >
                            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-purple-500/20 to-cyan-500/20 flex items-center justify-center mb-6 text-purple-300 group-hover:text-white transition-colors">
                                <item.icon className="h-6 w-6" />
                            </div>
                            <h3 className="text-2xl font-medium mb-3">{item.title}</h3>
                            <p className="text-white/40 leading-relaxed font-light">{item.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="mt-24">
                    <a
                        href="https://wa.me/919438171771"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group relative px-8 py-4 bg-transparent overflow-hidden rounded-full inline-block"
                    >
                        <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-purple-500 to-cyan-500 opacity-20 group-hover:opacity-40 transition-opacity"></div>
                        <div className="absolute inset-0 w-full h-full border border-purple-500/50 rounded-full"></div>
                        <span className="relative z-10 flex items-center gap-2">
                            INITIALIZE CONSULTATION <Cpu className="h-4 w-4" />
                        </span>
                    </a>
                </div>
            </div>
        </main>
    );
}
