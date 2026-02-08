"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import Link from "next/link";

export default function BrandingPage() {
    return (
        <main className="min-h-screen bg-white text-black font-sans selection:bg-black selection:text-white">
            {/* Header */}
            <header className="fixed top-0 left-0 w-full p-6 flex justify-between items-center z-50 bg-white/80 backdrop-blur-sm mix-blend-difference text-white">
                <Link href="/" className="flex items-center gap-2 hover:underline">
                    <ArrowLeft className="h-6 w-6" />
                    <span className="text-lg font-bold tracking-tight">Sociodigit</span>
                </Link>
                <div className="text-lg font-bold tracking-tight">02 — BRANDING</div>
            </header>

            {/* Hero */}
            <section className="pt-40 pb-20 px-6 md:px-12 border-b-2 border-black">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                >
                    <h1 className="text-[12vw] leading-[0.85] font-black tracking-tighter uppercase mb-10 text-black">
                        Identity <br />
                        <span className="outline-text text-transparent stroke-black stroke-2" style={{ WebkitTextStroke: "2px black" }}>System</span>
                    </h1>
                    <div className="flex flex-col md:flex-row justify-between items-start gap-10 max-w-6xl">
                        <p className="text-2xl md:text-4xl font-medium leading-tight max-w-2xl">
                            We strip away the non-essential to reveal the core truth of your business. Pure, impactful, timeless.
                        </p>
                        <div className="w-full md:w-64">
                            <div className="h-1 w-full bg-black mb-4"></div>
                            <p className="text-sm font-bold uppercase tracking-widest mb-2">Manifesto</p>
                            <p className="text-sm opacity-60">
                                Design is not just what it looks like and feels like. Design is how it works.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </section>

            {/* Grid Layout - Strategy & Visual */}
            <section className="grid grid-cols-1 md:grid-cols-2 border-b-2 border-black">
                <div className="p-12 md:p-24 border-b md:border-b-0 md:border-r-2 border-black flex flex-col justify-between min-h-[60vh] bg-[#f0f0f0]">
                    <div>
                        <h2 className="text-6xl font-black mb-8">strategy.</h2>
                        <ul className="space-y-4 text-xl font-bold">
                            <li className="flex items-center gap-4 border-b border-black/10 pb-2">
                                <span className="text-sm opacity-40">01</span> Brand Positioning
                            </li>
                            <li className="flex items-center gap-4 border-b border-black/10 pb-2">
                                <span className="text-sm opacity-40">02</span> Tone of Voice
                            </li>
                            <li className="flex items-center gap-4 border-b border-black/10 pb-2">
                                <span className="text-sm opacity-40">03</span> Market Analysis
                            </li>
                        </ul>
                    </div>
                    <ArrowUpRight className="h-20 w-20 self-end mt-12" />
                </div>
                <div className="p-12 md:p-24 flex flex-col justify-between min-h-[60vh] bg-black text-white">
                    <div>
                        <h2 className="text-6xl font-black mb-8">visual.</h2>
                        <ul className="space-y-4 text-xl font-bold">
                            <li className="flex items-center gap-4 border-b border-white/20 pb-2">
                                <span className="text-sm opacity-40">01</span> Logo Design
                            </li>
                            <li className="flex items-center gap-4 border-b border-white/20 pb-2">
                                <span className="text-sm opacity-40">02</span> Color Theory
                            </li>
                            <li className="flex items-center gap-4 border-b border-white/20 pb-2">
                                <span className="text-sm opacity-40">03</span> Typography Systems
                            </li>
                        </ul>
                    </div>
                    <ArrowUpRight className="h-20 w-20 self-end mt-12 text-white" />
                </div>
            </section>

            {/* Moodboard / Showcase */}
            <section className="py-24 px-6 border-b-2 border-black">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row gap-12 mb-20 items-end">
                        <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase leading-[0.8]">
                            Visual <br /> Language
                        </h2>
                        <p className="text-xl md:text-2xl font-medium max-w-xl pb-2 border-b-2 border-black">
                            We curate distinct aesthetic universes. Every pixel, every curve, every negative space is intentional.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[800px]">
                        <div className="bg-black/5 p-8 flex items-center justify-center md:col-span-2 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"></div>
                            <h3 className="relative z-10 bg-white px-6 py-2 text-xl font-bold uppercase tracking-widest">Editorial</h3>
                        </div>
                        <div className="bg-black text-white p-8 flex flex-col justify-between">
                            <div className="w-20 h-20 rounded-full border-2 border-white flex items-center justify-center text-3xl font-serif italic">Aa</div>
                            <div className="space-y-2">
                                <div className="h-2 w-full bg-white/20"></div>
                                <div className="h-2 w-3/4 bg-white/20"></div>
                            </div>
                        </div>
                        <div className="bg-[#ff3333] p-8 md:col-span-1 flex items-center justify-center">
                            <div className="text-9xl font-black text-white opacity-20 rotate-90">BOLD</div>
                        </div>
                        <div className="bg-black/5 p-8 md:col-span-2 relative overflow-hidden group">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1558655146-d09347e0b7a9?q=80&w=2700&auto=format&fit=crop')] bg-cover bg-center grayscale group-hover:grayscale-0 transition-all duration-700"></div>
                            <h3 className="relative z-10 bg-black text-white px-6 py-2 text-xl font-bold uppercase tracking-widest inline-block mt-auto">Minimalist</h3>
                        </div>
                    </div>
                </div>
            </section>

            {/* Deliverables Checklist */}
            <section className="py-24 px-6 bg-black text-white">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-20">
                    <div>
                        <h2 className="text-5xl font-black mb-8">The <br />Deliverables.</h2>
                        <p className="text-xl opacity-60">A comprehensive brand book that serves as your north star.</p>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-6 text-lg font-bold">
                        {["Primary Logo", "Secondary Marks", "Color Palette", "Typography Suite", "Social Assets", "Stationery Design", "Brand Guidelines", "Art Direction"].map((item, i) => (
                            <div key={i} className="flex items-center gap-4 border-b border-white/20 pb-4">
                                <span className="h-3 w-3 bg-white rounded-full"></span>
                                {item}
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Big Quote */}
            <section className="py-40 px-6 border-b-2 border-black text-center overflow-hidden">
                <motion.h2
                    initial={{ scale: 0.9, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="text-[6vw] leading-none font-black uppercase tracking-tighter"
                >
                    "Good design <br /> is obvious. <br /> Great design <br /> is <span className="text-transparent stroke-black stroke-2" style={{ WebkitTextStroke: "2px black" }}>transparent</span>."
                </motion.h2>
                <p className="mt-8 text-xl font-bold">— Joe Sparano</p>
            </section>

            {/* Footer / Contact */}
            <section className="py-24 px-6 text-center bg-[#ff3333] text-white">
                <h2 className="text-[8vw] font-black uppercase tracking-tighter leading-none mb-8">
                    Make Your Mark
                </h2>
                <a
                    href="https://wa.me/919438171771"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-white text-black px-12 py-5 rounded-full text-xl font-bold hover:scale-105 transition-transform inline-block"
                >
                    Consult With Us
                </a>
            </section>
        </main>
    );
}
