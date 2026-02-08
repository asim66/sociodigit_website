import { Rocket, Heart, Code, Coffee, Globe, ArrowRight } from "lucide-react";
import Link from "next/link";
import { Footer } from "@/components/layout/Footer";

const roles = [
    { title: "Senior React Developer", type: "Remote", dept: "Engineering" },
    { title: "Performance Marketer (PPC)", type: "Bhubaneswar", dept: "Marketing" },
    { title: "UX/UI Designer", type: "Remote", dept: "Creative" },
    { title: "Account Manager", type: "Bhubaneswar", dept: "Sales" }
];

export default function CareersPage() {
    return (
        <main className="bg-black min-h-screen text-white pt-24 font-sans">
            <section className="container mx-auto px-6 py-24 text-center">
                <div className="inline-block px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm font-mono mb-6 text-neon-violet">
                    We are hiring
                </div>
                <h1 className="text-5xl md:text-8xl font-bold font-display mb-8">
                    Join the <span className="text-neon-blue">Spaceship.</span>
                </h1>
                <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                    We are building the future of digital marketing. If you love solving hard problems, shipping fast, and having fun, you belong here.
                </p>
            </section>

            {/* Culture Grid */}
            <section className="container mx-auto px-6 py-12">
                <div className="grid md:grid-cols-3 gap-6">
                    <div className="p-8 bg-[#0a0a0a] rounded-2xl border border-white/10 text-center">
                        <Code className="w-12 h-12 text-neon-blue mx-auto mb-6" />
                        <h3 className="text-xl font-bold mb-2">Engineering First</h3>
                        <p className="text-gray-400 text-sm">We use code to automate the boring stuff. Even our marketing team knows Git.</p>
                    </div>
                    <div className="p-8 bg-[#0a0a0a] rounded-2xl border border-white/10 text-center">
                        <Coffee className="w-12 h-12 text-neon-violet mx-auto mb-6" />
                        <h3 className="text-xl font-bold mb-2">Deep Work</h3>
                        <p className="text-gray-400 text-sm">No unnecessary meetings. We value focus time and flow states above all else.</p>
                    </div>
                    <div className="p-8 bg-[#0a0a0a] rounded-2xl border border-white/10 text-center">
                        <Globe className="w-12 h-12 text-neon-cyan mx-auto mb-6" />
                        <h3 className="text-xl font-bold mb-2">Work From Anywhere</h3>
                        <p className="text-gray-400 text-sm">Remote-first culture. As long as you ship quality, we don't care where you are.</p>
                    </div>
                </div>
            </section>

            {/* Open Roles */}
            <section className="container mx-auto px-6 py-24 max-w-4xl">
                <h2 className="text-3xl font-bold mb-12">Open Positions</h2>
                <div className="space-y-4">
                    {roles.map((role, i) => (
                        <div key={i} className="flex flex-col md:flex-row justify-between items-center p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors group cursor-pointer">
                            <div className="mb-4 md:mb-0 text-center md:text-left">
                                <h3 className="text-xl font-bold text-white group-hover:text-neon-blue transition-colors">{role.title}</h3>
                                <div className="flex gap-3 justify-center md:justify-start mt-2 text-sm text-gray-400">
                                    <span className="bg-white/10 px-2 py-0.5 rounded text-xs">{role.dept}</span>
                                    <span className="text-gray-600">•</span>
                                    <span className="bg-white/10 px-2 py-0.5 rounded text-xs">{role.type}</span>
                                </div>
                            </div>
                            <Link
                                href="https://wa.me/919438171771?text=Hi, I'm interested in applying for a role!"
                                className="px-6 py-2 rounded-full border border-white/20 hover:bg-white hover:text-black transition-all text-sm font-bold"
                            >
                                Apply Now
                            </Link>
                        </div>
                    ))}
                </div>
            </section>

            <Footer />
        </main>
    );
}
