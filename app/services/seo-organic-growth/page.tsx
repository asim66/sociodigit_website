"use client";

import { motion } from "framer-motion";
import { ArrowLeft, ArrowUp, BarChart, LineChart, PieChart, Search, TrendingUp, CheckCircle2, Globe, FileText, Link as LinkIcon, MapPin } from "lucide-react";
import Link from "next/link";

export default function SEOPage() {
    return (
        <main className="min-h-screen bg-[#F8FAFC] text-slate-900 font-sans pt-24 selection:bg-blue-100 selection:text-blue-900">

            {/* Nav Breadcrumb */}
            <div className="container mx-auto px-6 mb-8">
                <Link href="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors text-sm font-medium">
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to Overview</span>
                </Link>
            </div>

            <div className="container mx-auto px-6 pb-20">
                {/* Header Section: "The Analyst Report" look */}
                <header className="bg-white rounded-2xl border border-slate-200 shadow-sm p-8 md:p-12 mb-12 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-64 h-64 bg-blue-50 rounded-bl-full -mr-10 -mt-10 opacity-50"></div>

                    <div className="relative z-10 max-w-4xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 bg-blue-50 text-blue-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6">
                            <Search className="h-3 w-3" />
                            <span>Search Intelligence Unit</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-900 mb-6">
                            Organic <span className="text-blue-600">Growth.</span>
                        </h1>
                        <p className="text-xl text-slate-600 leading-relaxed max-w-2xl">
                            We don't guess. We reverse-engineer search algorithms to position your brand exactly where your customers are looking. Data-driven, white-hat, and scalable.
                        </p>
                    </div>

                    {/* Report Stats (Top Right on Desktop) */}
                    <div className="hidden lg:block absolute top-12 right-12 text-right">
                        <div className="mb-4">
                            <div className="text-sm text-slate-500 font-medium">Traffic Growth</div>
                            <div className="text-3xl font-bold text-emerald-600 flex items-center gap-1 justify-end">
                                <TrendingUp className="h-5 w-5" /> +145%
                            </div>
                        </div>
                        <div>
                            <div className="text-sm text-slate-500 font-medium">Avg. Vision Score</div>
                            <div className="text-3xl font-bold text-blue-600">92/100</div>
                        </div>
                    </div>
                </header>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    {/* Sidebar / Menu */}
                    <div className="lg:col-span-3 space-y-8">
                        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm sticky top-32">
                            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Service Modules</h3>
                            <nav className="space-y-1">
                                {[
                                    { name: "Technical Audits", icon: FileText, slug: "technical-audits" },
                                    { name: "Keyword Strategy", icon: Search, slug: "keyword-strategy" },
                                    { name: "On-Page Opt", icon: Globe, slug: "on-page-optimization" },
                                    { name: "Link Building", icon: LinkIcon, slug: "link-building" },
                                    { name: "Content Marketing", icon: BarChart, slug: "content-marketing" },
                                    { name: "Local SEO", icon: MapPin, slug: "local-seo" }
                                ].map((item, i) => (
                                    <Link
                                        key={i}
                                        href={`/services/seo-organic-growth/${item.slug}`}
                                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-slate-600 hover:bg-blue-50 hover:text-blue-700 transition-colors group"
                                    >
                                        <item.icon className="h-4 w-4 text-slate-400 group-hover:text-blue-500" />
                                        <span className="font-medium text-sm">{item.name}</span>
                                    </Link>
                                ))}
                            </nav>

                            <div className="mt-8 pt-8 border-t border-slate-100">
                                <a
                                    href="https://wa.me/919438171771"
                                    className="block w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg text-center transition-colors shadow-lg shadow-blue-200"
                                >
                                    Get Free Audit
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Main Content Area */}
                    <div className="lg:col-span-9 space-y-12">

                        {/* 1. The Strategy Graph */}
                        <section className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
                            <div className="flex justify-between items-center mb-8">
                                <h2 className="text-2xl font-bold text-slate-800">Traffic Projection Model</h2>
                                <div className="flex gap-2 text-xs">
                                    <span className="flex items-center gap-1 text-slate-500"><div className="w-2 h-2 rounded-full bg-slate-200"></div> Current Trend</span>
                                    <span className="flex items-center gap-1 text-slate-900 font-bold"><div className="w-2 h-2 rounded-full bg-blue-500"></div> Projected</span>
                                </div>
                            </div>

                            {/* CSS Graph */}
                            <div className="relative h-64 w-full flex items-end gap-1 sm:gap-4 pb-8 border-b border-slate-100">
                                {[35, 38, 42, 40, 45, 50, 58, 65, 75, 82, 90, 85].map((h, i) => (
                                    <div key={i} className="flex-1 flex flex-col justify-end group relative">
                                        <div
                                            className={`w-full rounded-t-sm transition-all duration-500 ${i > 5 ? 'bg-blue-600' : 'bg-slate-200'} group-hover:opacity-80`}
                                            style={{ height: `${h}%` }}
                                        ></div>
                                        {/* Tooltip */}
                                        <div className="opacity-0 group-hover:opacity-100 absolute bottom-full mb-2 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded whitespace-nowrap z-10 pointer-events-none transition-opacity">
                                            {h * 100} Visits
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="flex justify-between text-xs text-slate-400 mt-2 font-mono uppercase">
                                <span>Jan</span><span>Dec</span>
                            </div>
                        </section>

                        {/* 2. Process / Keyword Grid */}
                        <section>
                            <h2 className="text-2xl font-bold text-slate-800 mb-6">Keyword Domination Strategy</h2>
                            <div className="grid md:grid-cols-2 gap-6">
                                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-blue-400 transition-colors">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                            <Search className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900">Intent Analysis</h3>
                                            <p className="text-xs text-slate-500">Understanding "Why"</p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-slate-600 mb-4">
                                        We differentiate between info-seekers and buyers. We optimize for high-intent keywords that drive revenue, not just vanity traffic.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {["Transactional", "Commercial", "Informational"].map((tag, i) => (
                                            <span key={i} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded border border-slate-200 font-mono">{tag}</span>
                                        ))}
                                    </div>
                                </div>

                                <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:border-emerald-400 transition-colors">
                                    <div className="flex items-center gap-4 mb-4">
                                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                            <LinkIcon className="h-5 w-5" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-slate-900">Authority Building</h3>
                                            <p className="text-xs text-slate-500">Digital PR</p>
                                        </div>
                                    </div>
                                    <p className="text-sm text-slate-600 mb-4">
                                        High-quality backlinks from reputable industry domains. No spam, no PBNs. Just genuine relationship-based link acquisition.
                                    </p>
                                    <div className="flex flex-wrap gap-2">
                                        {["Guest Posts", "Digital PR", "Broken Link"].map((tag, i) => (
                                            <span key={i} className="px-2 py-1 bg-slate-50 text-slate-600 text-xs rounded border border-slate-200 font-mono">{tag}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </section>

                        {/* 3. The Growth Roadmap */}
                        <section className="bg-slate-50 rounded-xl p-8 border border-slate-200">
                            <h2 className="text-2xl font-bold text-slate-800 mb-8 text-center">Execution Roadmap</h2>
                            <div className="relative">
                                {/* Line */}
                                <div className="absolute top-1/2 left-0 w-full h-0.5 bg-slate-200 -translate-y-1/2 hidden md:block"></div>

                                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative z-10">
                                    {[
                                        { step: "01", title: "Audit", desc: "Technical Health Check" },
                                        { step: "02", title: "Fix", desc: "Core Web Vitals" },
                                        { step: "03", title: "Content", desc: "Topic Clusters" },
                                        { step: "04", title: "Scale", desc: "Authority & Reach" }
                                    ].map((phase, i) => (
                                        <div key={i} className="bg-white p-6 rounded-lg border border-slate-200 text-center shadow-sm">
                                            <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center mx-auto mb-4 text-sm ring-4 ring-white">
                                                {phase.step}
                                            </div>
                                            <h3 className="font-bold text-slate-900 mb-1">{phase.title}</h3>
                                            <p className="text-xs text-slate-500 uppercase tracking-wide">{phase.desc}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </section>

                        {/* 4. FAQ / Logic Section */}
                        <section>
                            <h2 className="text-xl font-bold text-slate-800 mb-6">Common Questions</h2>
                            <div className="space-y-4">
                                {[
                                    { q: "How long does SEO take?", a: "It's a compound interest game. You'll see technical wins in month 1, traffic movement in months 3-6." },
                                    { q: "Do you guarantee #1 rankings?", a: "No ethical agency can. The algorithm is third-party. We guarantee best practices and consistent upward trends." },
                                    { q: "What about AI content?", a: "We use AI for research, but humans for writing. Google rewards unique insights, not regurgitated text." }
                                ].map((faq, i) => (
                                    <div key={i} className="border-b border-slate-200 pb-4 last:border-0">
                                        <h3 className="font-bold text-slate-900 text-sm mb-2">{faq.q}</h3>
                                        <p className="text-slate-600 text-sm">{faq.a}</p>
                                    </div>
                                ))}
                            </div>
                        </section>

                    </div>
                </div>
            </div>
        </main>
    );
}

export const dynamic = "force-static";
