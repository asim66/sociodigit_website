import { Rocket, ShoppingBag, Globe, Database, Cloud, Code2, Check, ArrowRight, Server, Box, Layers, Cpu, Terminal, LayoutTemplate, Braces, Sparkles, Zap, GitBranch } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/layout/Footer";

// --- Data & Theme Configuration ---

const platformsData: Record<string, {
    title: string;
    subtitle: string;
    description: string;
    icon: any;
    color: string;
    theme: "shopify" | "wordpress" | "hubspot" | "salesforce" | "react";
    features: { title: string; desc: string }[];
    capabilities: string[];
    techStack: string[];
}> = {
    "shopify": {
        title: "Shopify Plus",
        subtitle: "Enterprise E-commerce at Scale.",
        description: "We push Shopify to its absolute limits. Custom themes, headless builds, and high-performance apps that handle millions in GMV.",
        icon: ShoppingBag,
        color: "text-[#95BF47]",
        theme: "shopify",
        features: [
            { title: "Custom Theme dev", desc: "Pixel-perfect Liquid coding that matches your brand guidelines exactly." },
            { title: "App Integration", desc: "Seamless connections with Klaviyo, Yotpo, and diverse ERPs." },
            { title: "Speed Optimization", desc: "Core Web Vitals optimization for sub-second load times." }
        ],
        capabilities: ["Headless Commerce", "Checkout Extensibility", "B2B Wholesale", "Migration Services"],
        techStack: ["Liquid", "Hydrogen", "Remix", "GraphQL"]
    },
    "wordpress": {
        title: "WordPress VIP",
        subtitle: "The Operating System of the Web.",
        description: "Secure, scalable, and custom WordPress development. We build publishing powerhouses and corporate sites that are easy to manage but hard to break.",
        icon: Globe,
        color: "text-[#21759B]",
        theme: "wordpress",
        features: [
            { title: "Custom Blocks (Gutenberg)", desc: "Drag-and-drop editing experiences tailored to your content team." },
            { title: "Enterprise Security", desc: "Hardened installations suitable for high-compliance industries." },
            { title: "API Integrations", desc: "Connecting WP to your CRM, LMS, or proprietary data sources." }
        ],
        capabilities: ["Custom Plugin Dev", "Multisite Networks", "Performance Tuning", "Content Migration"],
        techStack: ["PHP", "React", "Rest API", "MySQL"]
    },
    "hubspot": {
        title: "HubSpot CMS",
        subtitle: "Marketing & Dev in Perfect Sync.",
        description: "We build websites that sales teams love. Tightly integrated with your CRM for personalization and closed-loop reporting.",
        icon: Database,
        color: "text-[#FF7A59]",
        theme: "hubspot",
        features: [
            { title: "Smart Content", desc: "Personalize page content based on visitor lifecycle stage." },
            { title: "Custom Modules", desc: "Reusable design components that empower your marketing team." },
            { title: "CRM Data Binding", desc: "Displaying real-time data from your HubDB tables." }
        ],
        capabilities: ["Theme Development", "Migration to HubSpot", "Programmable Email", "Workflow Automation"],
        techStack: ["HubL", "HTML/CSS", "Severless Functions", "React"]
    },
    "salesforce": {
        title: "Salesforce Cloud",
        subtitle: "The Customer 360 Ecosystem.",
        description: "Complex implementations of Marketing Cloud and Commerce Cloud. We unify your data to create single-view customer journeys.",
        icon: Cloud,
        color: "text-[#00A1E0]",
        theme: "salesforce",
        features: [
            { title: "Journey Builder", desc: "Architecting complex, multi-touch automated customer journeys." },
            { title: "Lightning Components", desc: "Custom UI development for internal Salesforce dashboards." },
            { title: "Data Cloud", desc: "Unifying trapped data for actionable AI insights." }
        ],
        capabilities: ["Marketing Cloud", "Commerce Cloud", "Apex Development", "System Integration"],
        techStack: ["Apex", "LWC", "SOQL", "AMPScript"]
    },
    "react-nextjs": {
        title: "React / Next.js",
        subtitle: "The Modern Web Framework.",
        description: "Blazing fast, SEO-optimized web applications. For brands that need more than a template—total control over the experience.",
        icon: Code2,
        color: "text-white",
        theme: "react",
        features: [
            { title: "Server Side Rendering", desc: "Perfect SEO and instant initial page loads." },
            { title: "Interactive UI", desc: "Complex 3D animations, dashboards, and app-like experiences." },
            { title: "Edge Computing", desc: "Delivering content from the server closest to your user." }
        ],
        capabilities: ["SaaS Product Dev in Next.js", "Headless Frontends", "PWA Development", "Static Site Gen"],
        techStack: ["TypeScript", "Tailwind CSS", "Framer Motion", "Vercel"]
    }
};

export function generateStaticParams() {
    return Object.keys(platformsData).map((slug) => ({ slug }));
}

// --- Theme Components ---

// 1. Shopify Theme: "Store Tech" - Green, Clean, Product-focused code
const ShopifyTheme = ({ data }: { data: typeof platformsData[string] }) => (
    <div className="min-h-screen bg-[#002e25] text-white pt-24 font-sans">
        <section className="relative py-24">
            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
                <div>
                    <div className="flex items-center gap-2 mb-6">
                        <div className="w-12 h-12 bg-[#95BF47] rounded-lg flex items-center justify-center text-[#002e25]">
                            <ShoppingBag size={24} />
                        </div>
                        <span className="text-[#95BF47] font-bold tracking-widest uppercase">Shopify Plus Partner</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-bold mb-6">
                        Commerce <br /> Without <span className="text-[#95BF47]">Limits.</span>
                    </h1>
                    <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                        {data.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                        {data.techStack.map(tech => (
                            <div key={tech} className="flex items-center gap-2 text-[#95BF47]">
                                <Check size={16} /> <span>{tech}</span>
                            </div>
                        ))}
                    </div>

                    <Link href="https://wa.me/919438171771" className="bg-[#95BF47] text-[#002e25] px-8 py-4 rounded-lg font-bold hover:bg-white transition-colors inline-block">
                        Hire Shopify Experts
                    </Link>
                </div>

                <div className="relative">
                    {/* Liquid Code Visual */}
                    <div className="bg-[#001e18] rounded-xl border border-[#95BF47]/20 p-6 shadow-2xl font-mono text-sm overflow-hidden">
                        <div className="flex items-center gap-2 mb-4 border-b border-white/5 pb-4">
                            <div className="w-3 h-3 rounded-full bg-red-500" />
                            <div className="w-3 h-3 rounded-full bg-yellow-500" />
                            <div className="w-3 h-3 rounded-full bg-green-500" />
                            <span className="ml-4 text-gray-500">product-template.liquid</span>
                        </div>
                        <div className="space-y-1 text-gray-400">
                            <div><span className="text-blue-400">{'{{'}</span> <span className="text-[#95BF47]">product.title</span> <span className="text-blue-400">{'}}'}</span></div>
                            <div><span className="text-purple-400">{'{%'}</span> <span className="text-yellow-400">if</span> product.available <span className="text-purple-400">{'%}'}</span></div>
                            <div className="pl-4"><span className="text-blue-400">{'<button'}</span> <span className="text-orange-400">class</span>=<span className="text-green-300">"btn-add"</span><span className="text-blue-400">{'>'}</span></div>
                            <div className="pl-8">Add to Cart - <span className="text-blue-400">{'{{'}</span> <span className="text-[#95BF47]">product.price</span> | money <span className="text-blue-400">{'}}'}</span></div>
                            <div className="pl-4"><span className="text-blue-400">{'</button>'}</span></div>
                            <div><span className="text-purple-400">{'{%'}</span> <span className="text-yellow-400">else</span> <span className="text-purple-400">{'%}'}</span></div>
                            <div className="pl-4"><span className="text-gray-500">Out of Stock</span></div>
                            <div><span className="text-purple-400">{'{%'}</span> <span className="text-yellow-400">endif</span> <span className="text-purple-400">{'%}'}</span></div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
);

// 2. WordPress Theme: "Publisher" - Blue, Blocky, Content-focused
const WordpressTheme = ({ data }: { data: typeof platformsData[string] }) => (
    <div className="min-h-screen bg-[#f0f5fa] text-[#1d2327] pt-24 font-serif">
        <section className="py-24">
            <div className="container mx-auto px-6 max-w-5xl text-center">
                <div className="inline-block p-4 bg-white rounded-full shadow-lg mb-8">
                    <Globe size={40} className="text-[#21759B]" />
                </div>
                <h1 className="text-6xl md:text-8xl font-black mb-8 text-[#1d2327]">
                    Publishing <span className="text-[#21759B]">Powerhouse.</span>
                </h1>
                <p className="text-2xl text-[#646970] mb-12 font-sans max-w-2xl mx-auto">
                    {data.description}
                </p>

                <div className="grid md:grid-cols-3 gap-8 text-left max-w-4xl mx-auto">
                    {data.features.map((feature, i) => (
                        <div key={i} className="bg-white p-8 border-t-4 border-[#21759B] shadow-sm hover:shadow-md transition-shadow">
                            <h3 className="text-xl font-bold mb-3 font-sans">{feature.title}</h3>
                            <p className="text-[#646970] text-sm font-sans">{feature.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
);

// 3. HubSpot Theme: "CRM Pipeline" - Orange, Flowchart, Connected
const HubspotTheme = ({ data }: { data: typeof platformsData[string] }) => (
    <div className="min-h-screen bg-slate-900 text-white pt-24 font-sans">
        <section className="py-24 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-1/2 h-full bg-[#FF7A59]/10 skew-x-12 origin-top-right transform translate-x-32" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="flex flex-col lg:flex-row gap-16">
                    <div className="lg:w-1/2 pt-12">
                        <div className="flex items-center gap-3 mb-6 text-[#FF7A59] font-bold">
                            <Database /> HubSpot Solutions Partner
                        </div>
                        <h1 className="text-6xl font-black mb-6">
                            Connect Your <br /> Revenue <span className="text-[#FF7A59]">Engine</span>
                        </h1>
                        <p className="text-lg text-slate-300 mb-8 border-l-4 border-[#FF7A59] pl-6">
                            {data.description}
                        </p>

                        <div className="space-y-4">
                            {data.capabilities.map(cap => (
                                <div key={cap} className="flex items-center gap-3 bg-white/5 p-4 rounded-lg">
                                    <div className="w-2 h-2 bg-[#FF7A59] rounded-full" />
                                    <span>{cap}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className="lg:w-1/2 flex items-center justify-center">
                        {/* Flowchart Visual */}
                        <div className="relative w-full max-w-sm">
                            <div className="bg-white text-slate-900 p-6 rounded-lg shadow-xl mb-12 relative z-10 text-center font-bold">
                                Visitor Lands
                            </div>
                            <div className="absolute left-1/2 -ml-0.5 top-16 w-1 h-12 bg-slate-700" />
                            <ArrowRight className="absolute left-1/2 -ml-3 top-28 bg-slate-900 text-slate-500 rotate-90" />

                            <div className="bg-[#FF7A59] text-white p-6 rounded-lg shadow-xl mb-12 relative z-10 text-center font-bold">
                                Smart Content Personalizes
                            </div>

                            <div className="absolute left-1/2 -ml-0.5 top-52 w-1 h-12 bg-slate-700" />
                            <ArrowRight className="absolute left-1/2 -ml-3 top-64 bg-slate-900 text-slate-500 rotate-90" />

                            <div className="bg-slate-800 border border-[#FF7A59] text-[#FF7A59] p-6 rounded-lg shadow-xl relative z-10 text-center font-bold">
                                Deal Created in CRM
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </div>
);

// 4. Salesforce Theme: "Enterprise Cloud" - Blue, Professional, Scalable
const SalesforceTheme = ({ data }: { data: typeof platformsData[string] }) => (
    <div className="min-h-screen bg-white text-slate-900 pt-24 font-sans">
        <section className="bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-fixed py-32">
            <div className="container mx-auto px-6 text-center">
                <Cloud size={64} className="text-[#00A1E0] mx-auto mb-8" />
                <h1 className="text-5xl md:text-7xl font-bold mb-6 text-[#032d60]">
                    The Customer <span className="text-[#00A1E0]">360.</span>
                </h1>
                <p className="text-xl text-slate-600 mb-12 max-w-3xl mx-auto">
                    {data.description}
                </p>

                <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                    {data.features.map((feat, i) => (
                        <div key={i} className="bg-slate-50 p-8 rounded-xl hover:-translate-y-2 transition-transform duration-300 shadow-xl shadow-[#00A1E0]/10 border border-slate-100">
                            <div className="text-[#00A1E0] mb-4">
                                <LayoutTemplate size={32} />
                            </div>
                            <h3 className="text-xl font-bold mb-3 text-[#032d60]">{feat.title}</h3>
                            <p className="text-slate-500 text-sm">{feat.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    </div>
);

// 5. React Theme: "Modern Stack" - Dark, Code-centric, Animated
const ReactTheme = ({ data }: { data: typeof platformsData[string] }) => (
    <div className="min-h-screen bg-[#000] text-white pt-24 font-mono selection:bg-blue-500/30">

        {/* Hero Section */}
        <section className="relative py-24 mb-12">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="max-w-4xl">
                    <div className="flex items-center gap-2 mb-8 animate-fade-in-up">
                        <div className="px-3 py-1 bg-white/5 rounded border border-white/10 text-xs text-blue-400 font-bold">NEXT.JS 14</div>
                        <div className="h-px w-8 bg-white/10" />
                        <span className="text-gray-500 text-xs">APP ROUTER ENABLED</span>
                    </div>

                    <h1 className="text-6xl md:text-8xl font-bold mb-8 tracking-tighter leading-none">
                        {'<'}FullStack <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 animate-pulse-slow">Excellence</span> {'/>'}
                    </h1>

                    <p className="text-xl text-gray-400 max-w-2xl mb-12 font-sans border-l-2 border-blue-500/50 pl-6">
                        We build high-performance web applications that feel instantaneous. No page reloads. No waiting. Just pure speed.
                    </p>

                    {/* Terminal Visual */}
                    <div className="bg-[#050505] border border-white/10 rounded-xl p-6 mb-12 max-w-2xl shadow-2xl relative group">
                        <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl blur opacity-20 group-hover:opacity-40 transition duration-1000"></div>
                        <div className="relative bg-[#050505] rounded-xl p-4">
                            <div className="flex gap-4 text-xs text-gray-500 mb-4 border-b border-white/5 pb-4 font-sans">
                                <div className="flex gap-2">
                                    <div className="w-3 h-3 rounded-full bg-red-500/20 border border-red-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-yellow-500/20 border border-yellow-500/50"></div>
                                    <div className="w-3 h-3 rounded-full bg-green-500/20 border border-green-500/50"></div>
                                </div>
                                <span className="ml-auto">bash — 80x24</span>
                            </div>
                            <div className="space-y-2 font-mono text-sm leading-relaxed">
                                <div><span className="text-pink-400">➜</span>  <span className="text-cyan-400">~</span>  <span className="text-yellow-300">npx</span> create-sociodigit-app@latest</div>
                                <div className="text-gray-500 pl-4">✔ Project name: <span className="text-white">market-dominator</span></div>
                                <div className="text-gray-500 pl-4">✔ TypeScript: <span className="text-green-400">Yes</span></div>
                                <div className="text-gray-500 pl-4">✔ Tailwind CSS: <span className="text-green-400">Yes</span></div>
                                <div className="text-gray-500 pl-4">✔ App Router: <span className="text-green-400">Yes</span></div>
                                <div className="text-blue-400 mt-4 animate-pulse">Installing dependencies (react, frame-motion, lucide)...</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        {/* Architecture Grid */}
        <section className="py-24 border-y border-white/5 bg-[#050505]">
            <div className="container mx-auto px-6">
                <div className="flex items-end justify-between mb-12">
                    <div>
                        <h2 className="text-3xl font-bold mb-2">System Architecture</h2>
                        <p className="text-gray-500 text-sm">How we engineer speed.</p>
                    </div>
                    <div className="text-xs text-gray-600 font-mono">
                        STATUS: OPTIMIZED
                    </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                    {[
                        { title: "Server Components", icon: Server, code: "async function Page()", desc: "Logic runs on the server. Zero bundle size for users." },
                        { title: "Edge Caching", icon: Zap, code: "revalidate: 60", desc: "Static content served from global CDN nodes instantly." },
                        { title: "Streaming UI", icon: Layers, code: "<Suspense fallback={...}>", desc: "Instant loading states. No staring at blank screens." },
                    ].map((item, i) => (
                        <div key={i} className="border border-white/10 p-8 rounded-lg hover:border-blue-500/50 transition-colors group">
                            <item.icon className="w-8 h-8 text-gray-400 group-hover:text-blue-400 mb-6" />
                            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                            <div className="bg-black/50 p-2 rounded text-xs text-gray-500 font-mono mb-4 border border-white/5">
                                {item.code}
                            </div>
                            <p className="text-gray-400 text-sm leading-relaxed">{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Vital Metrics */}
        <section className="py-24">
            <div className="container mx-auto px-6">
                <h2 className="text-3xl font-bold mb-12 text-center">Core Web Vitals</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {[
                        { label: "LCP", val: "0.8s", color: "text-green-400", desc: "Largest Content Paint" },
                        { label: "FID", val: "12ms", color: "text-green-400", desc: "First Input Delay" },
                        { label: "CLS", val: "0.00", color: "text-green-400", desc: "Layout Shift" },
                        { label: "SEO", val: "100", color: "text-blue-400", desc: "Lighthouse Score" }
                    ].map((stat, i) => (
                        <div key={i} className="text-center p-8 bg-white/5 rounded-2xl">
                            <div className={`text-5xl font-bold mb-2 ${stat.color}`}>{stat.val}</div>
                            <div className="font-bold text-white mb-1">{stat.label}</div>
                            <div className="text-xs text-gray-500">{stat.desc}</div>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* Tech Stack Marquee */}
        <section className="py-24 border-t border-white/10 overflow-hidden">
            <div className="container mx-auto px-6">
                <h2 className="text-xl text-gray-500 text-center mb-12 uppercase tracking-widest">The Modern Stack</h2>
                <div className="flex flex-wrap justify-center gap-4 max-w-4xl mx-auto">
                    {[
                        "React", "TypeScript", "Tailwind CSS", "Framer Motion", "Zustand", "TanStack Query", "Prisma", "PostgreSQL", "Vercel", "Turborepo", "Storybook", "Jest"
                    ].map((tech, i) => (
                        <div key={i} className="px-4 py-2 bg-[#111] border border-white/10 rounded text-sm text-gray-300 hover:text-white hover:border-blue-500/50 cursor-pointer transition-colors">
                            {tech}
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* CTA */}
        <section className="py-24 text-center">
            <h2 className="text-4xl md:text-5xl font-bold mb-8">Ready to Scale?</h2>
            <Link
                href="https://wa.me/919438171771"
                className="inline-block bg-white text-black px-8 py-4 rounded-full font-bold hover:bg-blue-50 transition-colors"
            >
                Initialize Project
            </Link>
        </section>
    </div>
);

// --- Main Page Component ---

export default async function PlatformPage(props: { params: Promise<{ slug: string }> }) {
    const params = await props.params;
    const data = platformsData[params.slug];
    if (!data) return notFound();

    // Render the specific theme based on the data configuration
    switch (data.theme) {
        case "shopify":
            return <ShopifyTheme data={data} />;
        case "wordpress":
            return <WordpressTheme data={data} />;
        case "hubspot":
            return <HubspotTheme data={data} />;
        case "salesforce":
            return <SalesforceTheme data={data} />;
        case "react":
            return <ReactTheme data={data} />;
        default:
            return <ReactTheme data={data} />;
    }
}
