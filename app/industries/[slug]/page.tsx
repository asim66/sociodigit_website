import { Rocket, ShoppingCart, Server, Stethoscope, Building, PieChart, ArrowRight, CheckCircle2, TrendingUp, Shield, Users, Globe } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";

// Industry-specific SVG Patterns
const Patterns = {
    Ecommerce: () => (
        <svg className="absolute inset-0 w-full h-full opacity-30" viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
            <defs>
                <pattern id="cart-pattern" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                    <circle cx="2" cy="2" r="1" className="fill-white" />
                    <line x1="0" y1="20" x2="40" y2="20" className="stroke-white/10" strokeWidth="0.5" />
                    <line x1="20" y1="0" x2="20" y2="40" className="stroke-white/10" strokeWidth="0.5" />
                </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#cart-pattern)" />
        </svg>
    ),
    SaaS: () => (
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M0 100 C 20 0 50 0 100 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-neon-cyan opacity-50" />
            <path d="M0 100 C 30 20 70 20 100 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-neon-cyan opacity-30" />
            <path d="M0 100 C 40 50 60 50 100 100 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-neon-cyan opacity-20" />
        </svg>
    ),
    Healthcare: () => (
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="currentColor" strokeWidth="1" className="text-green-400" strokeDasharray="4 4">
                <animateTransform attributeName="transform" type="rotate" from="0 50 50" to="360 50 50" dur="20s" repeatCount="indefinite" />
            </circle>
            <path d="M50 20 L50 80 M20 50 L80 50" stroke="currentColor" strokeWidth="2" className="text-green-500" />
        </svg>
    ),
    RealEstate: () => (
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 40 40">
            <path d="M0 40 L20 0 L40 40 Z" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-yellow-400" />
            <rect x="10" y="20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="0.5" className="text-yellow-400" />
        </svg>
    ),
    Fintech: () => (
        <svg className="absolute inset-0 w-full h-full opacity-20" viewBox="0 0 100 100">
            <polyline points="0,100 20,80 40,90 60,50 80,60 100,20" fill="none" stroke="currentColor" strokeWidth="2" className="text-purple-400" />
            <circle cx="60" cy="50" r="3" className="fill-purple-400 animate-pulse" />
            <circle cx="100" cy="20" r="5" className="fill-purple-300 animate-pulse" />
        </svg>
    )
};

// Data Map for Industries
const industriesData: Record<string, {
    title: string;
    subtitle: string;
    description: string;
    icon: any;
    color: string;
    pattern: React.FC;
    stats: { label: string; value: string }[];
    challenges: { title: string; desc: string }[];
    solutions: { title: string; desc: string }[];
}> = {
    "ecommerce-retail": {
        title: "E-commerce & Retail",
        subtitle: "Scale Your Store. Dominate the Shelf.",
        description: "From high-conversion Shopify stores to omnichannel marketing strategies, we help retail brands turn traffic into loyal customers.",
        icon: ShoppingCart,
        color: "text-neon-blue",
        pattern: Patterns.Ecommerce,
        stats: [
            { label: "Avg. ROI", value: "450%" },
            { label: "Conversion Lift", value: "3.2x" },
            { label: "Retention Rate", value: "65%" }
        ],
        challenges: [
            { title: "Cart Abandonment", desc: "Users adding items but leaving before checkout." },
            { title: "High CAC", desc: "Rising ad costs eating into profit margins." },
            { title: "Brand Identity", desc: "Getting lost in a sea of generic dropshippers." }
        ],
        solutions: [
            { title: "Automated Recovery", desc: "Email & SMS flows that recover 15-20% of abandoned carts." },
            { title: "CRO Audits", desc: "UX improvements that smooth the path to purchase." },
            { title: "Omnichannel Ads", desc: "Retargeting across FB, IG, and Google for maximum visibility." }
        ]
    },
    "saas-tech": {
        title: "SaaS & Technology",
        subtitle: "Growth Engines for Software Companies.",
        description: "We understand MRR, Churn, and LTV. Our strategies are engineered to acquire qualified leads and reduce user churn.",
        icon: Server,
        color: "text-neon-cyan",
        pattern: Patterns.SaaS,
        stats: [
            { label: "Lead Quality", value: "A+" },
            { label: "Cost Per Lead", value: "-40%" },
            { label: "Pipeline Growth", value: "3x" }
        ],
        challenges: [
            { title: "High Churn Rates", desc: "Users signing up but not sticking around." },
            { title: "Complex Messaging", desc: "Explaining technical products to non-tech buyers." },
            { title: "Long Sales Cycles", desc: "Difficulty keeping leads warm over 3-6 months." }
        ],
        solutions: [
            { title: "Onboarding Flows", desc: "Automated education sequences that drive product adoption." },
            { title: "Content Marketing", desc: "Whitepapers and case studies that establish authority." },
            { title: "Lead Nurturing", desc: "HubSpot workflows that keep your brand top-of-mind." }
        ]
    },
    "healthcare": {
        title: "Healthcare & Medical",
        subtitle: "Trust. Compliance. Patient Care.",
        description: "Digital experiences that build patient trust while strictly adhering to HIPAA and marketing compliance regulations.",
        icon: Stethoscope,
        color: "text-green-400",
        pattern: Patterns.Healthcare,
        stats: [
            { label: "Patient Booking", value: "+85%" },
            { label: "Trust Score", value: "9.8/10" },
            { label: "Local Visibility", value: "#1" }
        ],
        challenges: [
            { title: "Trust Deficit", desc: "Patients are skeptical of online medical claims." },
            { title: "Local Competition", desc: "Fighting for visibility in crowded local markets." },
            { title: "Compliance", desc: "Navigating strict ad policies for medical services." }
        ],
        solutions: [
            { title: "Reputation Management", desc: "Systems to generate and showcase authentic 5-star reviews." },
            { title: "Local SEO", desc: "Dominating the 'near me' search results for specialists." },
            { title: "Educational Video", desc: "Doctor-led content that demystifies procedures." }
        ]
    },
    "real-estate": {
        title: "Real Estate",
        subtitle: "Luxury Listings. Qualified Leads.",
        description: "Visual-first marketing for realtors and developers. We showcase properties in their best light to attract serious buyers.",
        icon: Building,
        color: "text-yellow-400",
        pattern: Patterns.RealEstate,
        stats: [
            { label: "Lead Gen", value: "+120%" },
            { label: "Time on Market", value: "-30%" },
            { label: "Video Views", value: "1M+" }
        ],
        challenges: [
            { title: "Market Saturation", desc: "Standing out in a sea of similar listings." },
            { title: "Lead Quality", desc: "Sifting through tire-kickers to find real buyers." },
            { title: "Visual Impact", desc: "Standard photos don't capture the feeling of a home." }
        ],
        solutions: [
            { title: "Virtual Tours", desc: "Immersive 3D experiences for remote viewing." },
            { title: "Hyper-Local Ads", desc: "Targeting high-net-worth individuals in specific zip codes." },
            { title: "Social Showcases", desc: "Cinematic property tours optimized for Reels and TikTok." }
        ]
    },
    "finance-fintech": {
        title: "Finance & Fintech",
        subtitle: "Secure. Modern. User-Centric.",
        description: "Bridging the gap between traditional banking security and modern app usability. We build trust through clarity.",
        icon: PieChart,
        color: "text-purple-400",
        pattern: Patterns.Fintech,
        stats: [
            { label: "App Installs", value: "50k+" },
            { label: "CAC", value: "$12" },
            { label: "User Trust", value: "High" }
        ],
        challenges: [
            { title: "Security Perception", desc: "Users hesitant to link bank accounts or share data." },
            { title: "Regulatory Tech", desc: "Balancing innovation with financial regulations." },
            { title: "User Education", desc: "Financial literacy is a barrier to adoption." }
        ],
        solutions: [
            { title: "Trust Signals", desc: "Strategic placement of certifications and partnerships." },
            { title: "Educational Hubs", desc: "Blogs and calculators that empower user decisions." },
            { title: "Frictionless Onboarding", desc: "UI/UX design that simplifies KYC processes." }
        ]
    }
};

export function generateStaticParams() {
    return Object.keys(industriesData).map((slug) => ({ slug }));
}

export default async function IndustryPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const data = industriesData[params.slug];
    if (!data) return notFound();

    const Icon = data.icon;
    const Pattern = data.pattern;

    return (
        <main className="bg-black min-h-screen text-white pt-24 font-sans">
            {/* Hero Section */}
            <section className="relative py-32 overflow-hidden border-b border-white/10">
                {/* Background Pattern */}
                <div className="absolute inset-0 z-0 opacity-20">
                    <Pattern />
                </div>
                <div className={`absolute top-0 right-0 w-[800px] h-[800px] ${data.color} opacity-10 rounded-full blur-[120px] pointer-events-none mix-blend-screen`} />

                <div className="container mx-auto px-6 relative z-10">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <div className="inline-flex items-center gap-2 bg-white/5 px-4 py-1.5 rounded-full text-sm font-medium mb-8 backdrop-blur-md border border-white/10">
                                <Icon className={`w-4 h-4 ${data.color}`} />
                                <span className="uppercase tracking-wide text-gray-300">Industry Expertise</span>
                            </div>
                            <h1 className="text-6xl md:text-8xl font-bold font-display leading-tight mb-8">
                                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-500">
                                    {data.title.split(' ')[0]}
                                </span>
                                <span className={data.color}>
                                    {data.title.split(' ').slice(1).join(' ')}
                                </span>
                            </h1>
                            <p className="text-xl md:text-2xl text-gray-400 mb-10 max-w-xl leading-relaxed">
                                {data.subtitle}
                            </p>
                            <div className="flex flex-wrap gap-4">
                                <Link
                                    href="https://wa.me/919438171771"
                                    className={`inline-flex items-center gap-3 ${data.color.replace('text-', 'bg-')} text-black px-8 py-4 rounded-full font-bold text-lg hover:brightness-110 transition-all shadow-[0_0_30px_-5px_rgba(255,255,255,0.3)]`}
                                >
                                    Scale Your Brand <ArrowRight className="w-5 h-5" />
                                </Link>
                                <Link
                                    href="/company/case-studies"
                                    className="inline-flex items-center gap-2 px-8 py-4 rounded-full border border-white/20 hover:bg-white/10 transition-colors font-bold"
                                >
                                    View Results
                                </Link>
                            </div>
                        </div>

                        {/* Visual Stats Card */}
                        <div className="lg:w-1/2 relative">
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent skew-x-12 blur-2xl" />
                            <div className="grid grid-cols-2 gap-4 relative z-10">
                                {data.stats.map((stat, i) => (
                                    <div key={i} className={`bg-[#0a0a0a]/80 backdrop-blur-xl border border-white/10 p-8 rounded-3xl ${i === 0 ? 'col-span-2' : ''}`}>
                                        <div className="flex items-start justify-between mb-4">
                                            <div className="text-sm text-gray-500 uppercase tracking-widest">{stat.label}</div>
                                            {i === 0 && <TrendingUp className={`w-6 h-6 ${data.color}`} />}
                                        </div>
                                        <div className={`text-5xl font-bold ${data.color} font-mono tracking-tighter`}>{stat.value}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Challenges & Solutions */}
            <section className="py-24 bg-black relative">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-20">
                        {/* Challenges */}
                        <div>
                            <div className="inline-flex items-center gap-2 text-red-500 mb-6 font-mono uppercase tracking-widest">
                                <Shield className="w-4 h-4" /> The Problem
                            </div>
                            <h2 className="text-4xl font-bold mb-12">Why Growth Stalls in <span className="text-gray-500">{data.title}</span></h2>
                            <div className="space-y-8">
                                {data.challenges.map((item, i) => (
                                    <div key={i} className="group relative pl-8 border-l border-white/10 hover:border-red-500 transition-colors">
                                        <div className="absolute left-[-5px] top-0 w-2 h-2 rounded-full bg-red-500 opacity-0 group-hover:opacity-100 transition-opacity" />
                                        <h3 className="text-2xl font-bold mb-3 text-white">{item.title}</h3>
                                        <p className="text-gray-400 leading-relaxed text-lg">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Solutions */}
                        <div>
                            <div className="inline-flex items-center gap-2 text-green-500 mb-6 font-mono uppercase tracking-widest">
                                <Rocket className="w-4 h-4" /> The Solution
                            </div>
                            <h2 className="text-4xl font-bold mb-12">Our <span className={data.color}>Engineering</span> Approach</h2>
                            <div className="space-y-6">
                                {data.solutions.map((item, i) => (
                                    <div key={i} className="bg-white/5 p-8 rounded-2xl border border-white/5 hover:border-green-500/50 transition-all hover:-translate-y-1">
                                        <div className="flex items-center gap-4 mb-4">
                                            <div className={`w-10 h-10 rounded-full ${data.color.replace('text-', 'bg-')}/20 flex items-center justify-center`}>
                                                <CheckCircle2 className={`w-5 h-5 ${data.color}`} />
                                            </div>
                                            <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                        </div>
                                        <p className="text-gray-400 pl-14">{item.desc}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Global CTA */}
            <section className="py-32 relative overflow-hidden">
                <div className={`absolute inset-0 ${data.color.replace('text-', 'bg-')} opacity-5`} />
                <div className="container mx-auto px-6 text-center relative z-10">
                    <div className="flex justify-center mb-8">
                        <Users className={`w-16 h-16 ${data.color}`} />
                    </div>
                    <h2 className="text-5xl md:text-7xl font-bold mb-8 tracking-tight">
                        Ready to dominate?
                    </h2>
                    <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                        We are currently accepting new partners in the <span className="text-white font-bold">{data.title}</span> space. Secure your territory before your competitor does.
                    </p>
                    <Link
                        href="https://wa.me/919438171771"
                        className="inline-flex items-center gap-2 bg-white text-black px-12 py-6 rounded-full font-bold text-xl hover:bg-gray-200 transition-colors"
                    >
                        Book Discovery Call <ArrowRight className="w-6 h-6" />
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
