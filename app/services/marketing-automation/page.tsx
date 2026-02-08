"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Box, Cog, GitBranch, GitMerge, Layers, Zap, Target, Cloud, Mail, BarChart, ShoppingBag, Hash, Linkedin, Cpu, Database, Server } from "lucide-react";
import Link from "next/link";

export default function AutomationPage() {
    return (
        <main className="min-h-screen bg-[#003366] text-white font-mono selection:bg-white selection:text-[#003366] pt-24 overflow-x-hidden">

            {/* Blueprint Grid Background */}
            <div className="fixed inset-0 pointer-events-none opacity-20"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                    backgroundSize: '40px 40px'
                }}>
            </div>

            <div className="fixed inset-0 pointer-events-none opacity-10"
                style={{
                    backgroundImage: 'linear-gradient(rgba(255,255,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.3) 1px, transparent 1px)',
                    backgroundSize: '200px 200px'
                }}>
            </div>

            {/* Scale/Ruler Borders */}
            <div className="fixed top-0 left-0 w-full h-8 bg-white/10 border-b border-white/30 backdrop-blur-sm z-50 flex justify-between items-center px-4 text-[10px]">
                <div className="flex gap-8">
                    <span>SCALE: 1:1</span>
                    <span>DWG NO. 884-A</span>
                    <span>REV: 4.2</span>
                </div>
                <div className="font-bold">ARCHITECT: SOCIODIGIT</div>
            </div>
            <div className="fixed left-0 top-0 h-full w-8 bg-white/10 border-r border-white/30 backdrop-blur-sm z-40 hidden md:flex flex-col justify-between items-center py-20 text-[10px]">
                <div className="-rotate-90 whitespace-nowrap">ELEVATION A</div>
                <div className="-rotate-90 whitespace-nowrap">SECTION B</div>
                <div className="-rotate-90 whitespace-nowrap">PLAN VIEW</div>
            </div>

            <div className="container mx-auto px-6 md:pl-16 relative z-10">

                {/* Header */}
                <header className="border-2 border-white p-8 md:p-16 mb-20 relative">
                    <div className="absolute -top-3 -left-3 bg-[#003366] px-2 text-xs border border-white">FIG 1.0</div>
                    <div className="absolute bottom-4 right-4 text-right">
                        <div className="text-xs opacity-70">APPROVED FOR CONSTRUCTION</div>
                        <div className="text-sm font-bold border-2 border-white px-2 py-1 inline-block mt-1 -rotate-6 opacity-80">
                            SIGNED
                        </div>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="max-w-4xl"
                    >
                        <h1 className="text-5xl md:text-8xl font-bold uppercase tracking-tighter mb-8 leading-none">
                            Revenue <br />
                            <span className="outline-text text-transparent stroke-white stroke-2" style={{ WebkitTextStroke: "2px white" }}>Architecture</span>
                        </h1>
                        <p className="text-xl md:text-2xl opacity-80 max-w-2xl leading-relaxed border-l-4 border-white pl-6">
                            We engineer invisible factories. Systems that nurture leads, route data, and close deals with mechanical precision.
                        </p>
                    </motion.div>
                </header>

                {/* The Schematic (Services) */}
                <section className="mb-24">
                    <div className="flex items-center gap-4 mb-8">
                        <div className="h-px bg-white/50 flex-1"></div>
                        <h2 className="text-2xl font-bold uppercase">System Components</h2>
                        <div className="h-px bg-white/50 flex-1"></div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Lead Routing", icon: GitBranch, id: "A-01", desc: "Conditional logic to sort prospects by intent." },
                            { title: "CRM Sync", icon: Database, id: "A-02", desc: "Bi-directional data flow between Marketing & Sales." },
                            { title: "Drip Sequences", icon: Mail, id: "A-03", desc: "Automated nurturing based on behavioral triggers." }
                        ].map((item, i) => (
                            <div key={i} className="border border-white/50 p-6 relative group hover:bg-white/5 transition-colors">
                                <div className="absolute top-0 right-0 bg-white text-[#003366] text-xs font-bold px-2 py-1">{item.id}</div>
                                <item.icon className="h-10 w-10 mb-4 stroke-1" />
                                <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                                <p className="text-sm opacity-70 mb-4">{item.desc}</p>

                                <div className="w-full h-32 border border-dashed border-white/30 flex items-center justify-center opacity-50 group-hover:opacity-100 transition-opacity">
                                    <div className="text-[10px] text-center">
                                        [SCHEMATIC DIAGRAM]<br />
                                        SEE DETAIL {item.id}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Workflow Visualization */}
                <section className="mb-24 border-2 border-white p-4 relative overflow-hidden">
                    <div className="absolute top-0 left-0 bg-[#003366] px-2 py-1 text-xs font-bold border-r border-b border-white z-10">
                        OP: LEAD_PROCESS_FLOW
                    </div>

                    <div className="relative h-[400px] w-full flex items-center justify-center">
                        {/* SVG Lines */}
                        <svg className="absolute inset-0 w-full h-full pointer-events-none">
                            <line x1="20%" y1="50%" x2="40%" y2="50%" stroke="white" strokeWidth="2" />
                            <line x1="40%" y1="50%" x2="60%" y2="20%" stroke="white" strokeWidth="2" />
                            <line x1="40%" y1="50%" x2="60%" y2="80%" stroke="white" strokeWidth="2" />
                            <line x1="60%" y1="20%" x2="80%" y2="20%" stroke="white" strokeWidth="2" />
                            <line x1="60%" y1="80%" x2="80%" y2="80%" stroke="white" strokeWidth="2" strokeDasharray="5,5" />
                        </svg>

                        {/* Nodes */}
                        <div className="absolute left-[10%] bg-white text-[#003366] p-4 font-bold border-2 border-white shadow-[4px_4px_0px_white]">INPUT</div>

                        <div className="absolute left-[35%] w-12 h-12 bg-[#003366] border-2 border-white rounded-full flex items-center justify-center z-10">
                            <Cog className="animate-spin-slow h-6 w-6" />
                        </div>

                        <div className="absolute left-[60%] top-[15%] bg-[#003366] border-2 border-white p-4 w-40 text-center">
                            <div className="text-xs font-bold mb-1">QUALIFIED PATH</div>
                            <div className="text-[10px]">Send to Sales</div>
                        </div>

                        <div className="absolute left-[60%] bottom-[15%] bg-[#003366] border-2 border-white border-dashed p-4 w-40 text-center opacity-70">
                            <div className="text-xs font-bold mb-1">NURTURE PATH</div>
                            <div className="text-[10px]">Add to Newsletter</div>
                        </div>
                    </div>
                </section>

                {/* Integration Specs */}
                <section className="mb-24">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {[
                            "HubSpot", "Salesforce", "Zapier", "Marketo", "Pardot", "ActiveCampaign", "Slack", "Looker"
                        ].map((tool, i) => (
                            <div key={i} className="border border-white/30 p-4 flex items-center gap-2 hover:bg-white text-[#003366] font-bold hover:border-white transition-all cursor-crosshair">
                                <div className="w-2 h-2 bg-current rounded-full"></div>
                                <span className="text-white hover:text-[#003366]">{tool}</span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* Footer/CTA */}
                <section className="text-center py-24 mb-12 border-t-2 border-white border-dashed">
                    <h2 className="text-4xl font-bold mb-8 uppercase">Project Status: <span className="text-green-400">Ready</span></h2>
                    <p className="max-w-xl mx-auto mb-12">
                        The architectural plans are drawn. The foundation is set. Establish your automated infrastructure today.
                    </p>
                    <a
                        href="https://wa.me/919438171771"
                        target="_blank"
                        className="inline-block bg-white text-[#003366] font-bold py-4 px-12 text-lg hover:shadow-[8px_8px_0px_rgba(255,255,255,0.5)] transition-all border-2 border-white"
                    >
                        COMMENCE BUILD
                    </a>
                </section>

            </div>
        </main>
    );
}

export const dynamic = "force-static";
