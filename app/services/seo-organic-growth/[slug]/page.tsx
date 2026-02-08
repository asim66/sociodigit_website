"use client";

import { motion } from "framer-motion";
import { ArrowLeft, CheckCircle, AlertTriangle, BarChart, Server, Search, FileText, Link as LinkIcon, MapPin, Database } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

// Data for all sub-services
const serviceData: Record<string, {
    title: string;
    subtitle: string;
    description: string;
    icon: any;
    stats: { label: string; value: string }[];
    process: { title: string; desc: string }[];
    details: string[];
}> = {
    "technical-audits": {
        title: "Technical Audits",
        subtitle: "Architecture & Health Check",
        description: "Diagnosing the invisible errors that kill your rankings. We crawl, analyze, and fix site speed, mobile usability, indexation issues, and schema markup to ensure Google loves your infrastructure.",
        icon: Server,
        stats: [
            { label: "Crawl Efficiency", value: "+40%" },
            { label: "Load Speed", value: "<1.2s" },
            { label: "Error Reduction", value: "99%" }
        ],
        process: [
            { title: "Deep Crawl", desc: "Scanning 10,000+ pages for broken links, redirects, and 404s." },
            { title: "Core Web Vitals", desc: "Optimizing LCP, FID, and CLS for superior UX." },
            { title: "Schema Implementation", desc: "Adding structured data for rich snippet eligibility." }
        ],
        details: [
            "JavaScript rendering analysis",
            "XML Sitemap optimization",
            "Robots.txt configuration",
            "Canonical tag validation",
            "Hreflang implementation for international SEO"
        ]
    },
    "keyword-strategy": {
        title: "Keyword Strategy",
        subtitle: "Intent & Opportunity Analysis",
        description: "Targeting the terms that drive revenue, not just vanity traffic. We identify high-intent keywords with low competition and map them to your buyer's journey.",
        icon: Search,
        stats: [
            { label: "Ranking Value", value: "$50k/mo" },
            { label: "Click-Through Rate", value: "8.5%" },
            { label: "Keyword Spread", value: "500+" }
        ],
        process: [
            { title: "Competitor Gap", desc: "Finding keywords your rivals rank for but you don't." },
            { title: "Intent Mapping", desc: "Sorting keywords by informational, commercial, and transactional intent." },
            { title: "Long-Tail Mining", desc: "Uncovering specific queries with high conversion probability." }
        ],
        details: [
            "Search volume vs. difficulty analysis",
            "SERP feature opportunity identification",
            "Semantic keyword clustering",
            "Seasonal trend forecasting",
            "Voice search optimization"
        ]
    },
    "on-page-optimization": {
        title: "On-Page Optimization",
        subtitle: "Content & HTML Enhancement",
        description: "Fine-tuning every page for maximum relevance. We optimize title tags, headers, meta descriptions, and internal linking structures to signal clear topical authority to search engines.",
        icon: FileText,
        stats: [
            { label: "Relevance Score", value: "10/10" },
            { label: "Dwell Time", value: "+2m" },
            { label: "Bounce Rate", value: "-15%" }
        ],
        process: [
            { title: "Meta Optimization", desc: "Writing click-worthy titles and descriptions." },
            { title: "Header Structure", desc: "Logical H1-H6 hierarchy for readability and SEO." },
            { title: "Internal Linking", desc: "Building a web of relevance between your pages." }
        ],
        details: [
            "Image alt text optimization",
            "URL structure refinement",
            "Content freshness updates",
            "Keyword density balancing",
            "Mobile-friendly formatting"
        ]
    },
    "link-building": {
        title: "Link Building",
        subtitle: "Authority & Trust Building",
        description: "Earning 'votes' from other reputable websites. We use ethical, white-hat outreach strategies to acquire high-quality backlinks that boost your domain authority and search visibility.",
        icon: LinkIcon,
        stats: [
            { label: "Domain Rating", value: "+25" },
            { label: "Referring Domains", value: "100+" },
            { label: "Toxic Links", value: "0%" }
        ],
        process: [
            { title: "Digital PR", desc: "Getting your brand featured in news and industry publications." },
            { title: "Guest Posting", desc: "Publishing expert content on relevant blogs." },
            { title: "Broken Link Building", desc: "Helping webmasters fix dead links with your resources." }
        ],
        details: [
            "Competitor backlink replication",
            "Unlinked brand mention reclamation",
            "Anchor text diversity management",
            "Local citation building",
            "Influencer outreach campaigns"
        ]
    },
    "content-marketing": {
        title: "Content Marketing",
        subtitle: "Assets That Rank & Convert",
        description: "Creating content that solves problems and builds trust. From detailed guides to data-driven case studies, we produce assets that earn links and drive qualified traffic.",
        icon: Database,
        stats: [
            { label: "Organic Traffic", value: "+200%" },
            { label: "Social Shares", value: "1k+" },
            { label: "Lead Gen", value: "+45%" }
        ],
        process: [
            { title: "Topic Clusters", desc: "Covering a subject comprehensively to own the niche." },
            { title: "Content Calendar", desc: "Strategic publishing schedule aligned with trends." },
            { title: "Distribution", desc: "Amplifying content across social and email channels." }
        ],
        details: [
            "Blog post creation & optimization",
            "Whitepaper & E-book design",
            "Infographic development",
            "Video script writing",
            "Content performance auditing"
        ]
    },
    "local-seo": {
        title: "Local SEO",
        subtitle: "Dominate Your Neighborhood",
        description: "Ensuring you show up when customers search 'near me'. We optimize your Google My Business profile, build local citations, and manage reviews to capture high-intent local traffic.",
        icon: MapPin,
        stats: [
            { label: "Map Views", value: "+300%" },
            { label: "Calls Generated", value: "+50%" },
            { label: "Directions", value: "+120%" }
        ],
        process: [
            { title: "GMB Optimization", desc: "Fully filling out and regularly posting to your profile." },
            { title: "Citation Building", desc: "Consistent NAP (Name, Address, Phone) across directories." },
            { title: "Review Management", desc: "Strategies to get more 5-star reviews and respond to feedback." }
        ],
        details: [
            "Local keyword targeting",
            "Location page creation",
            "Google Maps optimization",
            "Localized content strategy",
            "Competitor local analysis"
        ]
    }
};

export default function ServiceSubPage() {
    const params = useParams();
    const slug = params.slug as string;
    const data = serviceData[slug];

    if (!data) {
        return (
            <div className="min-h-screen bg-slate-950 flex items-center justify-center text-white">
                <div className="text-center">
                    <AlertTriangle className="h-12 w-12 text-yellow-500 mx-auto mb-4" />
                    <h1 className="text-2xl font-bold">Service Not Found</h1>
                    <Link href="/services/seo-organic-growth" className="text-blue-500 hover:underline mt-4 block">Return to Dashboard</Link>
                </div>
            </div>
        );
    }

    return (
        <main className="min-h-screen bg-slate-950 text-slate-200 font-sans selection:bg-blue-500/30 pt-24">
            {/* Nav */}
            <nav className="border-b border-slate-800 bg-slate-900/50 backdrop-blur-md relative z-40">
                <div className="container mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/services/seo-organic-growth" className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
                        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
                        <span className="font-mono text-xs uppercase">Return to Overview</span>
                    </Link>
                    <div className="flex items-center gap-2">
                        <div className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></div>
                        <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Sub-Module Active</span>
                    </div>
                </div>
            </nav>

            <div className="container mx-auto px-6 py-16">
                {/* Header */}
                <header className="mb-16">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex items-start gap-6"
                    >
                        <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 hidden md:block">
                            <data.icon className="h-10 w-10 text-blue-500" />
                        </div>
                        <div>
                            <div className="text-blue-500 font-mono text-sm mb-2 uppercase tracking-widest">{data.subtitle}</div>
                            <h1 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight max-w-4xl">{data.title}</h1>
                            <p className="text-xl text-slate-400 max-w-3xl leading-relaxed">{data.description}</p>
                        </div>
                    </motion.div>
                </header>

                {/* Metrics Grid */}
                <section className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
                    {data.stats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, scale: 0.95 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-slate-900 border border-slate-800 p-8 rounded-xl relative overflow-hidden group hover:border-blue-500/30 transition-colors"
                        >
                            <div className="absolute top-0 right-0 p-4 opacity-10">
                                <BarChart className="h-24 w-24 text-slate-500 transform rotate-12" />
                            </div>
                            <h3 className="text-5xl font-black text-white mb-2 relative z-10">{stat.value}</h3>
                            <p className="text-sm font-mono text-blue-400 uppercase tracking-widest relative z-10">{stat.label}</p>
                        </motion.div>
                    ))}
                </section>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
                    {/* Process / How it Works */}
                    <div className="lg:col-span-2 space-y-12">
                        <section>
                            <h2 className="text-2xl font-bold text-white mb-8 border-b border-slate-800 pb-4">Operational Protocol</h2>
                            <div className="space-y-6">
                                {data.process.map((step, i) => (
                                    <div key={i} className="flex gap-6 group">
                                        <div className="flex flex-col items-center">
                                            <div className="w-10 h-10 rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center font-bold text-blue-500 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                                {i + 1}
                                            </div>
                                            {i !== data.process.length - 1 && <div className="w-0.5 h-full bg-slate-800 my-2 group-hover:bg-slate-700 transition-colors"></div>}
                                        </div>
                                        <div className="pb-8">
                                            <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                            <p className="text-slate-400 leading-relaxed">{step.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </section>
                    </div>

                    {/* Sidebar Details */}
                    <div>
                        <div className="bg-slate-900 border border-slate-800 rounded-xl p-8 sticky top-24">
                            <h3 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                                <CheckCircle className="h-5 w-5 text-emerald-500" />
                                Coverage Scope
                            </h3>
                            <ul className="space-y-4">
                                {data.details.map((detail, i) => (
                                    <li key={i} className="flex items-start gap-3 text-slate-300 text-sm">
                                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-2 shrink-0"></div>
                                        {detail}
                                    </li>
                                ))}
                            </ul>
                            <div className="mt-8 pt-6 border-t border-slate-800">
                                <a
                                    href="https://wa.me/919438171771"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="w-full bg-blue-600 hover:bg-blue-500 text-white font-bold py-3 rounded-lg transition-colors shadow-lg shadow-blue-900/20 block text-center"
                                >
                                    Initiate Scan
                                </a>
                                <p className="text-xs text-center text-slate-500 mt-3">Usually responds in 2 hours</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
}
