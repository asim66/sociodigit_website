"use client";

import Link from "next/link";
import { ServiceCard } from "@/components/ui/ServiceCard";

import {
    BarChart,
    Palette,
    Megaphone,
    Code,
    Share2,
    LineChart,
    Cpu
} from "lucide-react";

const services = [
    {
        title: "SEO & Organic Growth",
        description: "Dominate search rankings with data-backed SEO strategies that drive sustainable organic traffic.",
        icon: BarChart,
    },
    {
        title: "Branding & Identity",
        description: "Craft a memorable brand identity that resonates with your audience and stands out in a crowded market.",
        icon: Palette,
    },
    {
        title: "Paid Ads Management",
        description: "Maximize ROI with precision-targeted campaigns across Google, Meta, and YouTube.",
        icon: Megaphone,
    },
    {
        title: "Web Design & Dev",
        description: "Build high-performance, futuristic websites that convert visitors into loyal customers.",
        icon: Code,
    },
    {
        title: "Social Media Strategy",
        description: "Engage your community with compelling content and data-driven social media management.",
        icon: Share2,
    },
    {
        title: "Marketing Automation",
        description: "Streamline your marketing efforts with intelligent automation and advanced analytics.",
        icon: LineChart,
    },
    {
        title: "AI Solutions",
        description: "Leverage the power of AI to uncover insights and optimize your marketing operations.",
        icon: Cpu,
    },
];



export function Services() {
    return (
        <section id="services" className="py-24 relative overflow-hidden bg-black/40">
            {/* Background Decor */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-neon-blue/5 rounded-full blur-[120px] pointer-events-none" />

            <div className="container px-4 md:px-6 relative z-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <h2 className="text-4xl md:text-6xl font-bold font-display mb-6 tracking-tight">
                        <span className="text-white">Our </span>
                        <span className="text-gradient">Core Services</span>
                    </h2>
                    <p className="text-gray-400 text-xl leading-relaxed">
                        Comprehensive digital solutions designed to propel your business forward in the digital age.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[minmax(250px,auto)]">
                    {services.map((service, index) => (
                        <ServiceCard
                            key={service.title}
                            {...service}
                            delay={index * 0.1}
                            className={
                                index === 0 || index === 3
                                    ? "md:col-span-2"
                                    : ""
                            }
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
