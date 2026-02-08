"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Code, Cpu, Globe, Layout, Smartphone, Zap } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef } from "react";

export default function WebDesignPage() {
    return (
        <main className="min-h-screen bg-black text-green-400 font-mono selection:bg-green-500/30 selection:text-green-200 overflow-x-hidden">
            {/* Background Matrix Rain Effect (Simplified CSS animation) */}
            <div className="fixed inset-0 z-0 opacity-20 pointer-events-none overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-[200%] bg-[url('https://upload.wikimedia.org/wikipedia/commons/1/17/Matrix_digital_rain_animation_3.gif')] bg-repeat bg-[length:200px]" style={{ filter: 'hue-rotate(90deg)', opacity: 0.3 }}></div>
                {/* Fallback pattern if image fails/slow, just a grid */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#00ff0011_1px,transparent_1px),linear-gradient(to_bottom,#00ff0011_1px,transparent_1px)] bg-[size:40px_40px]"></div>
            </div>

            <div className="relative z-10">
                {/* Header / Terminal Bar */}
                <header className="fixed top-0 w-full bg-black/90 border-b border-green-500/30 backdrop-blur-sm p-4 flex justify-between items-center z-50">
                    <Link href="/" className="flex items-center gap-2 hover:text-white transition-colors">
                        <ArrowLeft className="h-5 w-5" />
                        <span className="text-sm">root/home</span>
                    </Link>
                    <div className="text-xs text-green-500/50 uppercase tracking-widest">System.Ready</div>
                </header>

                {/* Hero Section */}
                <section className="pt-32 pb-20 px-6 container mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl"
                    >
                        <div className="inline-block px-3 py-1 mb-6 border border-green-500/50 rounded bg-green-900/10 text-xs tracking-wider">
                            &gt; INITIATING_WEB_PROTOCOL
                        </div>
                        <h1 className="text-5xl md:text-8xl font-bold mb-6 text-white uppercase tracking-tighter mix-blend-difference" style={{ textShadow: "2px 2px 0px #00ff00" }}>
                            Web Design <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600 animate-pulse">
                                & Development
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-green-300 max-w-2xl leading-relaxed">
                            Building immersive digital infrastructures. We code the future, pixel by pixel, byte by byte.
                        </p>
                    </motion.div>
                </section>

                {/* Tech Stack Marquee */}
                <section className="py-10 border-y border-green-900/50 bg-green-900/5 overflow-hidden">
                    <div className="flex w-full whitespace-nowrap">
                        <motion.div
                            animate={{ x: "-100%" }}
                            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                            className="flex gap-12 text-green-500/50 font-bold text-2xl uppercase tracking-widest px-6"
                        >
                            {["React", "Next.js", "TypeScript", "Tailwind", "Three.js", "Framer Motion", "WebGL", "Node.js", "PostgreSQL", "React", "Next.js", "TypeScript"].map((tech, i) => (
                                <span key={i} className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-green-500 rounded-full"></span> {tech}
                                </span>
                            ))}
                        </motion.div>
                        <motion.div
                            animate={{ x: "-100%" }}
                            transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                            className="flex gap-12 text-green-500/50 font-bold text-2xl uppercase tracking-widest px-6"
                        >
                            {["React", "Next.js", "TypeScript", "Tailwind", "Three.js", "Framer Motion", "WebGL", "Node.js", "PostgreSQL", "React", "Next.js", "TypeScript"].map((tech, i) => (
                                <span key={i} className="flex items-center gap-2">
                                    <span className="w-2 h-2 bg-green-500 rounded-full"></span> {tech}
                                </span>
                            ))}
                        </motion.div>
                    </div>
                </section>

                {/* Process Timeline */}
                <section className="py-24 px-6 container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-16 text-center uppercase">
                        Execution <span className="text-green-500">Protocol</span>
                    </h2>
                    <div className="relative border-l-2 border-green-500/20 ml-4 md:ml-1/2 space-y-12">
                        {[
                            { step: "01", title: "Discovery & Audit", desc: "Analyzing current infrastructure and defining objectives." },
                            { step: "02", title: "Wireframe & UX", desc: "Blueprinting user flows for maximum conversion." },
                            { step: "03", title: "Visual Design", desc: "Applying high-fidelity UI systems and motion graphics." },
                            { step: "04", title: "Full-Stack Dev", desc: "Engineering robust backend and responsive frontend." },
                            { step: "05", title: "QA & Deployment", desc: "Rigorous testing and zero-downtime launch sequence." }
                        ].map((item, i) => (
                            <div key={i} className="relative pl-8 md:pl-0">
                                <span className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-black border-2 border-green-500"></span>
                                <div className={`md:flex items-center justify-between w-full ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                                    <div className="md:w-5/12 mb-2 md:mb-0"></div>
                                    <div className="md:w-5/12 bg-white/5 border border-green-500/20 p-6 rounded-lg hover:border-green-500/50 transition-colors">
                                        <div className="text-green-500 font-mono text-sm mb-2">PHASE {item.step}</div>
                                        <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                                        <p className="text-green-400/60 text-sm">{item.desc}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Features Grid ("Modules") */}
                <section className="py-20 px-6 border-t border-green-900/50 bg-black/50">
                    <div className="container mx-auto mb-16 text-center">
                        <div className="inline-block px-3 py-1 mb-4 border border-green-500/50 rounded bg-green-900/10 text-xs tracking-wider">
                            &gt; SYSTEM_MODULES
                        </div>
                        <h2 className="text-3xl md:text-5xl font-bold text-white uppercase">Core Capabilities</h2>
                    </div>
                    <div className="container mx-auto">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {[
                                { icon: Layout, title: "UX/UI Architecture", desc: "Crafting intuitive interfaces that guide user behavior." },
                                { icon: Code, title: "Full-Stack Dev", desc: "Robust backend systems meeting beautiful frontend displays." },
                                { icon: Smartphone, title: "Responsive DNA", desc: "Fluid layouts adapting to any viewport dimensions." },
                                { icon: Zap, title: "Performance Opt", desc: "High-velocity loading speeds for maximum retention." },
                                { icon: Globe, title: "Global CDN", desc: "Distributed content delivery for worldwide access." },
                                { icon: Cpu, title: "SEO Integration", desc: "Code optimized for algorithmic visibility." },
                            ].map((feature, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.1 }}
                                    className="border border-green-500/20 p-6 hover:bg-green-500/10 hover:border-green-400 transition-all group cursor-crosshair"
                                >
                                    <feature.icon className="h-10 w-10 text-green-500 mb-4 group-hover:text-white transition-colors" />
                                    <h3 className="text-xl font-bold text-white mb-2 font-mono group-hover:underline decoration-green-500 decoration-2">{feature.title}</h3>
                                    <p className="text-sm text-green-400/70">{feature.desc}</p>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Recent Deployments */}
                <section className="py-24 px-6 container mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 uppercase text-right">
                        Recent <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-600">Deployments</span>
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                            { title: "FinTech Dashboard", cat: "Web App", color: "bg-emerald-900/20" },
                            { title: "E-Commerce Luxe", cat: "Shopify Headless", color: "bg-blue-900/20" },
                            { title: "AI SaaS Platform", cat: "Next.js Application", color: "bg-purple-900/20" },
                            { title: "Crypto Exchange", cat: "Real-time Data", color: "bg-yellow-900/20" }
                        ].map((project, i) => (
                            <div key={i} className={`aspect-video ${project.color} border border-green-500/20 relative group overflow-hidden`}>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <h3 className="text-2xl font-bold text-white/20 group-hover:text-white/100 transition-colors uppercase tracking-wider">{project.title}</h3>
                                </div>
                                <div className="absolute bottom-0 left-0 w-full p-4 bg-black/80 backdrop-blur-sm border-t border-green-500/20 transform translate-y-full group-hover:translate-y-0 transition-transform">
                                    <div className="flex justify-between items-center">
                                        <span className="text-green-400 font-mono text-sm">{project.cat}</span>
                                        <ArrowLeft className="rotate-180 h-4 w-4 text-white" />
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* CTA / Terminal Command */}
                <section className="py-32 px-6 text-center">
                    <div className="max-w-2xl mx-auto border border-green-500/30 bg-black p-8 md:p-12 relative overflow-hidden group">
                        <div className="absolute inset-0 bg-green-500/5 group-hover:bg-green-500/10 transition-colors"></div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">
                            Ready to Deploy?
                        </h2>
                        <p className="text-green-300 mb-8 relative z-10">
                            Initialize your project sequence. Our engineers are standing by.
                        </p>
                        <a
                            href="https://wa.me/919438171771"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-10 bg-green-600 hover:bg-green-500 text-black font-bold py-4 px-10 uppercase tracking-widest hover:scale-105 transition-all inline-block"
                        >
                            Start_Project.exe
                        </a>
                    </div>
                </section>
            </div>
        </main>
    );
}
