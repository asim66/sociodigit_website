import { ArrowUpRight, BarChart, Trophy, Target, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

const caseStudies = [
    {
        client: "TechFlow SaaS",
        category: "B2B Lead Gen",
        title: "Scaling MRR from $10k to $100k in 6 Months",
        desc: "How we used LinkedIn Ads and a HubSpot nurturing sequence to 10x revenue for a project management tool.",
        stats: [
            { label: "Pipeline Value", value: "$1.2M" },
            { label: "CAC Reduction", value: "40%" }
        ],
        tags: ["SaaS", "Paid Ads", "Automation"],
        color: "text-blue-400",
        border: "border-blue-400/20"
    },
    {
        client: "Urban Threads",
        category: "E-commerce",
        title: "The Viral TikTok Strategy That Sold Out Inventory",
        desc: "A raw, lo-fi content strategy that generated 5M+ views and crashed the Shopify store (in a good way).",
        stats: [
            { label: "ROAS", value: "8.5x" },
            { label: "New Customers", value: "12k" }
        ],
        tags: ["Retail", "Social Media", "Viral"],
        color: "text-pink-400",
        border: "border-pink-400/20"
    },
    {
        client: "Apex Realty",
        category: "Local SEO",
        title: "Dominating the Luxury Market in Dubai",
        desc: "A technical SEO overhaul and high-end video production that put Apex at #1 for 'Luxury Villas Dubai'.",
        stats: [
            { label: "Organic Traffic", value: "+300%" },
            { label: "Leads/Mo", value: "150+" }
        ],
        tags: ["Real Estate", "SEO", "Video"],
        color: "text-yellow-400",
        border: "border-yellow-400/20"
    },
    {
        client: "FinSecure App",
        category: "Mobile App Growth",
        title: "50,000 Installs in 30 Days",
        desc: "A precise Google UAC campaign combined with influencer partnerships in the finance niche.",
        stats: [
            { label: "CPI", value: "$0.80" },
            { label: "Retention D30", value: "45%" }
        ],
        tags: ["Fintech", "App Marketing", "Influencer"],
        color: "text-green-400",
        border: "border-green-400/20"
    }
];

export default function CaseStudiesPage() {
    return (
        <main className="bg-black min-h-screen text-white pt-24 font-sans">
            <section className="container mx-auto px-6 py-20">
                <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
                    <div>
                        <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-mono mb-6 text-neon-blue">
                            Our Work
                        </div>
                        <h1 className="text-5xl md:text-7xl font-bold font-display leading-tight">
                            Results <br />
                            <span className="text-gray-500">Not Promises.</span>
                        </h1>
                    </div>
                    <p className="text-xl text-gray-400 max-w-xl md:text-right">
                        We don't hide behind vanity metrics. Here is the hard data from our most successful campaigns.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    {caseStudies.map((study, i) => (
                        <div key={i} className={`group relative bg-[#0a0a0a] border border-white/10 p-8 rounded-3xl hover:border-gray-600 transition-colors`}>
                            <div className="flex justify-between items-start mb-8">
                                <div>
                                    <div className={`text-sm font-bold uppercase tracking-widest mb-2 ${study.color}`}>{study.category}</div>
                                    <div className="text-2xl font-bold">{study.client}</div>
                                </div>
                                <ArrowUpRight className="w-6 h-6 text-gray-500 group-hover:text-white transition-colors" />
                            </div>

                            <h3 className="text-3xl font-bold mb-4 group-hover:underline decoration-1 underline-offset-4">{study.title}</h3>
                            <p className="text-gray-400 mb-8 leading-relaxed">
                                {study.desc}
                            </p>

                            <div className="grid grid-cols-2 gap-4 mb-8">
                                {study.stats.map((stat, j) => (
                                    <div key={j} className="bg-white/5 p-4 rounded-xl border border-white/5">
                                        <div className="text-3xl font-bold text-white mb-1">{stat.value}</div>
                                        <div className="text-xs text-gray-500 uppercase">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {study.tags.map((tag) => (
                                    <span key={tag} className="px-3 py-1 bg-white/5 rounded-full text-xs text-gray-400 border border-white/5">
                                        #{tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-24 text-center">
                    <h2 className="text-3xl font-bold mb-8">Want results like these?</h2>
                    <Link
                        href="https://wa.me/919438171771"
                        className="inline-flex items-center gap-2 bg-white text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-gray-200 transition-colors"
                    >
                        Start Your Project <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
