"use client";

import CountUp from "react-countup";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Zap, TrendingUp, Users, Award } from "lucide-react";

const stats = [
    {
        icon: Zap,
        value: 98,
        suffix: "%",
        label: "Client Satisfaction",
    },
    {
        icon: TrendingUp,
        value: 350,
        suffix: "%",
        label: "Avg. ROI Increase",
    },
    {
        icon: Users,
        value: 120,
        suffix: "+",
        label: "Active Clients",
    },
    {
        icon: Award,
        value: 15,
        suffix: "+",
        label: "Industry Awards",
    },
];

export function Benefits() {
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-100px" });

    return (
        <section ref={ref} className="py-20 bg-white/5 border-y border-white/10 relative overflow-hidden">
            {/* Background Gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-neon-blue/5 via-transparent to-neon-violet/5 animate-pulse" />

            <div className="container px-4 md:px-6 relative z-10">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="flex flex-col items-center group">
                                <div className="mb-4 inline-flex items-center justify-center p-3 rounded-full bg-white/5 border border-white/10 text-neon-blue group-hover:text-white group-hover:bg-neon-blue/20 transition-all duration-300 transform group-hover:scale-110">
                                    <Icon className="h-6 w-6" />
                                </div>

                                <h3 className="text-4xl md:text-5xl font-bold font-display text-white mb-2">
                                    {isInView ? (
                                        <CountUp
                                            end={stat.value}
                                            duration={2.5}
                                            separator=","
                                            suffix={stat.suffix}
                                        />
                                    ) : (
                                        <span>0{stat.suffix}</span>
                                    )}
                                </h3>

                                <p className="text-sm md:text-base text-gray-400 font-medium">
                                    {stat.label}
                                </p>
                            </div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
