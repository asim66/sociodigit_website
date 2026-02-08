import { Rocket, Heart, Zap, Globe, Users, Trophy, MapPin, Calendar, TrendingUp } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

export default function AboutPage() {
    return (
        <main className="bg-black min-h-screen text-white pt-24 font-sans selection:bg-neon-blue selection:text-black">

            {/* Hero Section */}
            <section className="relative py-24 border-b border-white/10 overflow-hidden">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[120px] -translate-y-1/2 translate-x-1/2"></div>

                <div className="container mx-auto px-6 relative z-10">
                    <div className="max-w-4xl">
                        <div className="inline-flex items-center gap-2 px-3 py-1 border border-white/20 rounded-full text-xs font-bold uppercase tracking-widest mb-6 text-gray-400">
                            <span className="w-2 h-2 rounded-full bg-neon-blue animate-pulse"></span>
                            Est. 2017
                        </div>
                        <h1 className="text-5xl md:text-8xl font-bold font-display mb-8 leading-tight">
                            From Two, <br />
                            To a <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-neon-violet">Movement.</span>
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-400 max-w-2xl leading-relaxed">
                            Sociodigit wasn't built in a boardroom. It started in a small room with 2 engineers and an obsession: to replace "marketing fluff" with engineering precision.
                        </p>
                    </div>
                </div>
            </section>

            {/* The Growth Story */}
            <section className="py-24 relative">
                <div className="container mx-auto px-6">
                    <div className="grid md:grid-cols-2 gap-16 items-center">
                        <div className="space-y-8">
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-4">The Origin Story</h2>
                                <p className="text-gray-400 text-lg leading-relaxed">
                                    Founded in <span className="text-white font-bold">2017</span> in the heart of <span className="text-white font-bold">Bhubaneswar</span>, we started as a two-person dev unit. We didn't have a sales team. We didn't have a fancy office. We just had code that worked and strategies that converted.
                                </p>
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-white mb-4">The Evolution</h2>
                                <p className="text-gray-400 text-lg leading-relaxed">
                                    Today, we are a family of <span className="text-white font-bold">25+ full-time experts</span>—developers, designers, data scientists, and strategists. We've outgrown our first office, but not our day-one mentality: <span className="italic text-white">Results are the only currency that matters.</span>
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-4 mt-8">
                                <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-lg border border-white/10">
                                    <MapPin className="text-neon-blue" />
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase">Headquarters</div>
                                        <div className="font-bold">Bhubaneswar, India</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3 bg-white/5 px-6 py-3 rounded-lg border border-white/10">
                                    <Calendar className="text-neon-violet" />
                                    <div>
                                        <div className="text-xs text-gray-500 uppercase">Founded</div>
                                        <div className="font-bold">2017</div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Visual Timeline / Grid */}
                        <div className="relative">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="bg-[#111] p-8 rounded-2xl border border-white/10 flex flex-col justify-between h-48">
                                    <Users className="w-8 h-8 text-gray-600" />
                                    <div>
                                        <div className="text-4xl font-bold text-white mb-1">02</div>
                                        <div className="text-xs text-gray-500 uppercase">Members (2017)</div>
                                    </div>
                                </div>
                                <div className="bg-[#111] p-8 rounded-2xl border border-white/10 flex flex-col justify-between h-48 mt-8">
                                    <Users className="w-8 h-8 text-neon-blue" />
                                    <div>
                                        <div className="text-4xl font-bold text-white mb-1">25+</div>
                                        <div className="text-xs text-gray-500 uppercase">Members (Now)</div>
                                    </div>
                                </div>
                                <div className="bg-[#111] p-8 rounded-2xl border border-white/10 flex flex-col justify-between h-48 -mt-8">
                                    <Rocket className="w-8 h-8 text-neon-violet" />
                                    <div>
                                        <div className="text-4xl font-bold text-white mb-1">200+</div>
                                        <div className="text-xs text-gray-500 uppercase">Projects Shipped</div>
                                    </div>
                                </div>
                                <div className="bg-gradient-to-br from-neon-blue to-neon-violet p-8 rounded-2xl flex flex-col justify-between h-48">
                                    <Trophy className="w-8 h-8 text-white" />
                                    <div>
                                        <div className="text-4xl font-bold text-white mb-1">100%</div>
                                        <div className="text-xs text-white/80 uppercase">Commitment</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Mission Statement */}
            <section className="py-24 bg-white text-black text-center">
                <div className="container mx-auto px-6 max-w-4xl">
                    <h2 className="text-sm font-bold uppercase tracking-widest mb-6 opacity-60">Our Mission</h2>
                    <p className="text-3xl md:text-5xl font-bold leading-tight mb-12">
                        "To build the digital infrastructure that powers the next generation of global businesses."
                    </p>
                    <Link href="/contact" className="inline-block bg-black text-white px-8 py-4 rounded-full font-bold hover:scale-105 transition-transform">
                        Join Our Journey
                    </Link>
                </div>
            </section>

            <Footer />
        </main>
    );
}
