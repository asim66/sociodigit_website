"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const testimonials = [
    {
        quote: "Sociodigit transformed our digital presence completely. The new branding and website have doubled our leads in just 3 months.",
        author: "Sarah Jenkins",
        role: "CMO, TechFlow",
        company: "TechFlow"
    },
    {
        quote: "Their data-driven approach is a game changer. We finally know exactly where our budget is going and the ROI is incredible.",
        author: "Michael Chen",
        role: "Founder, Apex Solutions",
        company: "Apex"
    },
    {
        quote: "A true partner in growth. The team went above and beyond to understand the nuances of our industry.",
        author: "Elena Rodriguez",
        role: "Director of Marketing, GreenSpace",
        company: "GreenSpace"
    }
];

export function Testimonials() {
    return (
        <section className="py-24 relative bg-white/5 border-y border-white/10">
            <div className="container px-4 md:px-6">
                <h2 className="text-3xl md:text-5xl font-bold font-display text-center mb-16">
                    <span className="text-white">Trusted by </span>
                    <span className="text-gradient">Innovators</span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((t, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.2 }}
                            className="p-8 rounded-2xl glass-panel relative hover:border-neon-blue/30 transition-all duration-300 group hover:shadow-[0_0_20px_rgba(0,243,255,0.1)]"
                        >
                            <div className="absolute top-0 right-0 p-8 opacity-20 group-hover:opacity-40 transition-opacity">
                                <Quote className="h-10 w-10 text-neon-blue" />
                            </div>

                            <p className="text-gray-300 mb-8 relative z-10 leading-relaxed text-lg italic">
                                &quot;{t.quote}&quot;
                            </p>

                            <div className="flex items-center gap-4">
                                <div className="h-10 w-10 rounded-full bg-gradient-to-tr from-neon-blue to-neon-violet flex items-center justify-center text-black font-bold text-sm">
                                    {t.author.charAt(0)}
                                </div>
                                <div>
                                    <div className="font-bold text-white group-hover:text-neon-cyan transition-colors">{t.author}</div>
                                    <div className="text-sm text-neon-blue/80">{t.role}</div>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
