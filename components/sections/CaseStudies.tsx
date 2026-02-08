"use client";

import { motion } from "framer-motion";
import { ArrowRight, ExternalLink } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

const cases = [
    {
        client: "NeuraLink Systems",
        category: "Web Dev & Branding",
        image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2426&auto=format&fit=crop",
        result: "400% Increase in organic traffic"
    },
    {
        client: "Velocity Motors",
        category: "Paid Ads & Social",
        image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?q=80&w=2370&auto=format&fit=crop",
        result: "2.5x ROI on ad spend"
    },
    {
        client: "EcoSmart Home",
        category: "App Design",
        image: "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=2370&auto=format&fit=crop",
        result: "Featured in App Store"
    }
];

export function CaseStudies() {
    return (
        <section id="case-studies" className="py-24 relative bg-background">
            <div className="container px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-5xl font-bold font-display mb-4">
                            <span className="text-white">Recent </span>
                            <span className="text-gradient">Success Stories</span>
                        </h2>
                        <p className="text-gray-400 text-lg">
                            See how we&apos;ve helped ambitious brands achieve extraordinary results.
                        </p>
                    </div>
                    <Button variant="outline" className="border-neon-blue text-neon-blue hover:bg-neon-blue hover:text-black">
                        View All Projects <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {cases.map((project, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="group relative rounded-2xl overflow-hidden aspect-[4/5] border border-white/10"
                        >
                            <Image
                                src={project.image}
                                alt={project.client}
                                fill
                                className="object-cover transition-transform duration-700 group-hover:scale-110"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                            <div className="absolute bottom-0 left-0 p-6 w-full transform transition-transform duration-300 translate-y-2 group-hover:translate-y-0">
                                <div className="text-neon-cyan text-sm font-medium mb-2">{project.category}</div>
                                <h3 className="text-2xl font-bold text-white mb-2">{project.client}</h3>
                                <p className="text-gray-300 text-sm mb-4 border-l-2 border-neon-blue pl-3">
                                    {project.result}
                                </p>
                                <button className="flex items-center text-sm font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 hover:text-neon-blue">
                                    View Case Study <ExternalLink className="ml-2 h-3 w-3" />
                                </button>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
