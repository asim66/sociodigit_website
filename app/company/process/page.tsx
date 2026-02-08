import { Search, Zap, Rocket, BarChart2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export default function ProcessPage() {
    const steps = [
        {
            num: "01",
            title: "Discovery & Audit",
            desc: "We don't guess. We analyze. We dive deep into your analytics, competitors, and market positioning to find the gaps.",
            icon: Search,
            color: "text-blue-400",
            bg: "bg-blue-400/10"
        },
        {
            num: "02",
            title: "Strategy & Engineering",
            desc: "We build the roadmap. Whether it's a new tech stack or a funnel architecture, we design the system before we write a line of code.",
            icon: Zap,
            color: "text-yellow-400",
            bg: "bg-yellow-400/10"
        },
        {
            num: "03",
            title: "Execution & Launch",
            desc: "Sprints, not marathons. We ship fast and iterate. Our dev and content teams work in parallel to bring the vision to life.",
            icon: Rocket,
            color: "text-red-400",
            bg: "bg-red-400/10"
        },
        {
            num: "04",
            title: "Scale & Optimize",
            desc: "Launch is just day one. We monitor real-time data to tweak conversion rates, lower CAC, and scale what works.",
            icon: BarChart2,
            color: "text-green-400",
            bg: "bg-green-400/10"
        }
    ];

    return (
        <main className="bg-black min-h-screen text-white pt-24 font-sans">
            <section className="container mx-auto px-6 py-20 text-center">
                <h1 className="text-5xl md:text-7xl font-bold font-display mb-8">The <span className="text-neon-blue">Sociodigit</span> Method</h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                    A scientific approach to creative problems. Predictable, scalable, and transparent.
                </p>
            </section>

            <section className="container mx-auto px-6 pb-32 relative">
                {/* Connecting Line (Desktop) */}
                <div className="hidden lg:block absolute top-[180px] left-[10%] right-[10%] h-1 bg-gradient-to-r from-blue-900 via-purple-900 to-green-900 -z-10" />

                <div className="grid lg:grid-cols-4 gap-8">
                    {steps.map((step, i) => (
                        <div key={i} className="relative bg-[#0a0a0a] border border-white/10 p-8 rounded-2xl hover:-translate-y-2 transition-transform duration-300">
                            <div className={`w-16 h-16 ${step.bg} ${step.color} rounded-xl flex items-center justify-center mb-6 text-2xl font-bold mx-auto lg:mx-0`}>
                                <step.icon className="w-8 h-8" />
                            </div>
                            <div className="text-5xl font-black text-white/5 absolute top-4 right-6 pointer-events-none">
                                {step.num}
                            </div>
                            <h3 className="text-2xl font-bold mb-4">{step.title}</h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {step.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>

            <section className="py-24 bg-white/5 border-t border-white/10 text-center">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold mb-8">Ready to start the process?</h2>
                    <Link
                        href="https://wa.me/919438171771"
                        className="inline-flex items-center gap-2 bg-neon-blue text-black px-10 py-4 rounded-full font-bold text-lg hover:bg-neon-cyan transition-colors"
                    >
                        Book Discovery Call <ArrowRight className="w-5 h-5" />
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
