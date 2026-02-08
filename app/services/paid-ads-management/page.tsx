"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, DollarSign, TrendingUp, BarChart2, Activity, PieChart, Target, Globe, Zap, Clock, AlertTriangle } from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function PaidAdsPage() {
    const [time, setTime] = useState("");

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            setTime(now.toLocaleTimeString('en-US', { hour12: false }));
        }, 1000);
        return () => clearInterval(interval);
    }, []);

    return (
        <main className="min-h-screen bg-black text-[#FF9900] font-mono selection:bg-[#FF9900] selection:text-black pt-20">

            {/* Top Bar / Ticker */}
            <div className="fixed top-0 left-0 w-full bg-[#1a1a1a] border-b border-[#FF9900]/30 z-50 h-8 flex items-center justify-between px-2 text-[10px] md:text-xs">
                <div className="flex gap-4">
                    <span className="text-gray-500">SYS.STATUS: <span className="text-green-500">ONLINE</span></span>
                    <span className="text-gray-500">MARKET: <span className="text-green-500">OPEN</span></span>
                    <span className="text-gray-500">UTC: <span className="text-white">{time}</span></span>
                </div>
                <div className="flex gap-4 overflow-hidden w-1/2">
                    <motion.div
                        animate={{ x: "-100%" }}
                        transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
                        className="flex gap-8 whitespace-nowrap"
                    >
                        {["CPC ▼ $0.45", "ROAS ▲ 450%", "CTR ▲ 3.2%", "CONV ▲ 12.5%", "CPC ▼ $0.42", "ROAS ▲ 510%"].map((item, i) => (
                            <span key={i} className={item.includes("▼") ? "text-green-500" : "text-green-500"}>{item}</span>
                        ))}
                    </motion.div>
                </div>
            </div>

            <nav className="p-6 border-b border-[#FF9900]/20 flex justify-between items-center bg-black/90 backdrop-blur-sm sticky top-8 z-40">
                <Link href="/" className="flex items-center gap-2 hover:bg-[#FF9900] hover:text-black px-3 py-1 transition-colors border border-[#FF9900]/50 rounded-sm">
                    <ArrowLeft className="h-4 w-4" />
                    <span className="text-sm font-bold tracking-tighter">TERMINAL.EXIT</span>
                </Link>
                <div className="text-xs text-[#FF9900]/50">SESSION ID: 8X-992A</div>
            </nav>

            <div className="p-6 md:p-12 max-w-[1600px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6">

                {/* Left Column: Main Instrument Panel */}
                <div className="lg:col-span-8 space-y-6">

                    {/* Hero Section */}
                    <header className="border border-[#FF9900]/30 p-8 md:p-12 relative overflow-hidden bg-[#0a0a0a]">
                        <div className="absolute top-0 right-0 p-4 opacity-20">
                            <Activity className="w-32 h-32 text-[#FF9900]" />
                        </div>
                        <div className="inline-block px-2 py-0.5 bg-[#FF9900] text-black text-xs font-bold mb-4">
                            HIGH_FREQUENCY_TRADING
                        </div>
                        <h1 className="text-4xl md:text-7xl font-bold uppercase tracking-tighter mb-6 leading-none">
                            Paid Media <br />
                            <span className="text-white opacity-50">Exchange.</span>
                        </h1>
                        <p className="text-lg md:text-xl text-gray-400 max-w-2xl mb-8 font-sans">
                            We don't launch ads; we manage liquidity. Aggressive arbitrage across Google, Meta, and LinkedIn to maximize your Return on Ad Spend (ROAS).
                        </p>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 border-t border-[#FF9900]/20 pt-8">
                            {[
                                { label: "TOTAL MANAGED", val: "$12M+" },
                                { label: "AVG ROAS", val: "4.5x" },
                                { label: "CONVERSIONS", val: "850k" },
                                { label: "CTR (AVG)", val: "3.2%" }
                            ].map((stat, i) => (
                                <div key={i}>
                                    <div className="text-[10px] text-gray-500 mb-1">{stat.label}</div>
                                    <div className="text-2xl font-bold text-white">{stat.val}</div>
                                </div>
                            ))}
                        </div>
                    </header>

                    {/* Chart Panel */}
                    <div className="border border-[#FF9900]/30 p-6 bg-[#0a0a0a] min-h-[400px] relative">
                        <div className="flex justify-between items-center mb-6 border-b border-[#FF9900]/10 pb-2">
                            <h3 className="text-sm font-bold uppercase flex gap-2 items-center">
                                <TrendingUp className="h-4 w-4" /> Performance Index
                            </h3>
                            <div className="flex gap-2 text-[10px]">
                                <span className="bg-[#FF9900]/10 px-2 py-1 border border-[#FF9900]/30 text-[#FF9900]">1H</span>
                                <span className="bg-[#FF9900] px-2 py-1 text-black font-bold">1D</span>
                                <span className="bg-[#FF9900]/10 px-2 py-1 border border-[#FF9900]/30 text-[#FF9900]">1W</span>
                            </div>
                        </div>

                        {/* Candlestick / Bar Chart Viz */}
                        <div className="flex items-end justify-between h-64 gap-1 px-4">
                            {[40, 35, 55, 60, 45, 78, 90, 85, 95, 120, 110, 135, 125, 150].map((h, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ height: 0 }}
                                    whileInView={{ height: `${(h / 150) * 100}%` }}
                                    transition={{ delay: i * 0.05 }}
                                    className={`w-full ${i % 3 === 0 ? 'bg-[#FF3333]' : 'bg-[#FF9900]'} relative group opacity-80 hover:opacity-100`}
                                >
                                    {/* Candle Wick */}
                                    <div className={`absolute left-1/2 -translate-x-1/2 w-[1px] ${i % 3 === 0 ? 'bg-[#FF3333]' : 'bg-[#FF9900]'} -top-4 -bottom-4 opacity-50`}></div>
                                </motion.div>
                            ))}
                        </div>
                        <div className="flex justify-between text-[10px] text-gray-600 mt-2 px-2 uppercase">
                            <span>09:00</span><span>10:00</span><span>11:00</span><span>12:00</span><span>13:00</span>
                        </div>
                    </div>

                    {/* Order Types (Services) */}
                    <div className="grid md:grid-cols-2 gap-6">
                        {[
                            { name: "PPC Alpha", icon: Target, desc: "High-intent search capture. We bid on profit, not clicks." },
                            { name: "Meta Arbitrage", icon: Globe, desc: "Creative testing at scale. Rapid iteration of hooks and angles." },
                            { name: "Retargeting Net", icon: Clock, desc: "Capturing abandoned liquidity. 7-30-90 day windows." },
                            { name: "B2B Sniper", icon: Globe, desc: "Account-based targeting on LinkedIn. Zero waste." }
                        ].map((s, i) => (
                            <div key={i} className="border border-[#FF9900]/20 p-6 hover:bg-[#FF9900]/5 transition-colors group cursor-crosshair">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="font-bold text-lg text-white group-hover:text-[#FF9900]">{s.name}</h3>
                                    <s.icon className="h-5 w-5 text-gray-500 group-hover:text-[#FF9900]" />
                                </div>
                                <p className="text-sm text-gray-400 font-sans">{s.desc}</p>
                            </div>
                        ))}
                    </div>

                </div>

                {/* Right Column: Order Book & execution */}
                <div className="lg:col-span-4 space-y-6">

                    {/* Order Book */}
                    <div className="border border-[#FF9900]/30 bg-[#0a0a0a]">
                        <div className="bg-[#1a1a1a] p-2 text-xs font-bold border-b border-[#FF9900]/20 flex justify-between">
                            <span>ORDER BOOK (L2)</span>
                            <span className="text-gray-500">LIVE</span>
                        </div>
                        <div className="text-[10px] font-mono">
                            <div className="grid grid-cols-3 p-2 text-gray-500 border-b border-[#FF9900]/10">
                                <span>SIZE</span><span>BID</span><span>SOURCE</span>
                            </div>
                            {[
                                { size: "15.4k", price: "2.45", src: "GOOG" },
                                { size: "8.2k", price: "2.44", src: "GOOG" },
                                { size: "12.1k", price: "2.42", src: "META" },
                                { size: "5.5k", price: "2.40", src: "LI" },
                                { size: "30.0k", price: "2.38", src: "GOOG" },
                            ].map((row, i) => (
                                <div key={i} className="grid grid-cols-3 p-1 px-2 hover:bg-[#FF9900]/10 cursor-pointer text-[#FF9900]">
                                    <span>{row.size}</span>
                                    <span>{row.price}</span>
                                    <span>{row.src}</span>
                                </div>
                            ))}
                            <div className="border-t border-b border-[#FF9900]/20 py-1 bg-[#FF9900]/10 text-center text-[#FF9900] font-bold">
                                2.4350 USD (SPREAD)
                            </div>
                            {[
                                { size: "2.1k", price: "2.46", src: "TIK" },
                                { size: "14.5k", price: "2.48", src: "META" },
                                { size: "9.2k", price: "2.50", src: "GOOG" },
                            ].map((row, i) => (
                                <div key={i} className="grid grid-cols-3 p-1 px-2 hover:bg-[#FF3333]/10 cursor-pointer text-[#FF3333]">
                                    <span>{row.size}</span>
                                    <span>{row.price}</span>
                                    <span>{row.src}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Execution Box */}
                    <div className="border border-[#FF9900] bg-[#111] p-6 relative">
                        <div className="absolute top-0 right-0 bg-[#FF9900] text-black text-[10px] font-bold px-2">EXECUTE</div>
                        <h3 className="text-xl font-bold text-white mb-4">Initialize Campaign</h3>

                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>TYPE</span>
                                <span className="text-white">MARKET ORDER</span>
                            </div>
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>TIMEFRAME</span>
                                <span className="text-white">IMMEDIATE</span>
                            </div>
                            <div className="flex justify-between text-xs text-gray-400">
                                <span>EST. YIELD</span>
                                <span className="text-[#FF9900] font-bold">+450%</span>
                            </div>
                        </div>

                        <a
                            href="https://wa.me/919438171771"
                            target="_blank"
                            className="block w-full bg-[#FF9900] hover:bg-[#ffaa33] text-black font-bold text-center py-4 uppercase tracking-widest text-sm transition-colors"
                        >
                            BUY / LONG
                        </a>
                        <p className="text-[10px] text-center text-gray-600 mt-2">
                            *Past performance does not guarantee future results.
                        </p>
                    </div>

                    {/* News Feed */}
                    <div className="border border-[#FF9900]/30 bg-[#0a0a0a] p-4">
                        <h3 className="text-xs font-bold text-gray-500 mb-3 border-b border-[#FF9900]/20 pb-2">MARKET NEWS</h3>
                        <ul className="space-y-3">
                            {[
                                { time: "09:42", headline: "Q4 CPC Trends: Decrease in Tech Sector." },
                                { time: "08:15", headline: "Meta releases new AI targeting algos." },
                                { time: "07:30", headline: "LinkedIn organic reach falls, ads surge." }
                            ].map((news, i) => (
                                <li key={i} className="text-[11px] text-gray-400 hover:text-white cursor-pointer">
                                    <span className="text-[#FF9900] mr-2">{news.time}</span>
                                    {news.headline}
                                </li>
                            ))}
                        </ul>
                    </div>

                </div>

            </div>
        </main>
    );
}
