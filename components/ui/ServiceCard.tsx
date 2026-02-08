"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type LucideIcon } from "lucide-react";
import { useRef, useState } from "react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
    delay?: number;
    className?: string;
}

export function ServiceCard({ title, description, icon: Icon, delay = 0, className }: ServiceCardProps) {
    const divRef = useRef<HTMLDivElement>(null);
    const [isFocused, setIsFocused] = useState(false);
    const [position, setPosition] = useState({ x: 0, y: 0 });

    // Magnetic Effect
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!divRef.current) return;

        const rect = divRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const distanceX = e.clientX - centerX;
        const distanceY = e.clientY - centerY;

        x.set(distanceX / 5); // Pull strength
        y.set(distanceY / 5);

        // Spotlight update
        setPosition({
            x: e.clientX - rect.left,
            y: e.clientY - rect.top,
        });
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
        setIsFocused(false);
    };

    const handleFocus = () => {
        setIsFocused(true);
    };

    return (
        <motion.div
            ref={divRef}
            onMouseMove={handleMouseMove}
            onMouseEnter={handleFocus}
            onMouseLeave={handleMouseLeave}
            style={{ x: mouseX, y: mouseY }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={cn(
                "group relative h-full rounded-3xl border border-white/10 bg-white/5 p-8 overflow-hidden transition-all duration-300 hover:shadow-2xl",
                className
            )}
        >
            {/* Glow Edge Tracking (Border only) */}
            <div
                className="pointer-events-none absolute -inset-px opacity-0 transition duration-300 group-hover:opacity-100 rounded-3xl z-10"
                style={{
                    background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(0, 243, 255, 0.6), transparent 40%)`,
                    maskImage: "linear-gradient(black, black) content-box, linear-gradient(black, black)",
                    WebkitMaskImage: "linear-gradient(black, black) content-box, linear-gradient(black, black)",
                    maskComposite: "exclude",
                    WebkitMaskComposite: "xor",
                    padding: "1px",
                }}
            />

            <div className="relative z-20 h-full flex flex-col">
                <div className="mb-6 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/5 border border-white/10 text-neon-blue group-hover:text-white group-hover:scale-110 group-hover:bg-neon-blue transition-all duration-300 shadow-[0_0_20px_rgba(0,0,0,0.2)]">
                    <Icon className="h-7 w-7" />
                </div>

                <h3 className="mb-4 text-2xl font-bold text-white group-hover:text-neon-cyan transition-colors">
                    {title}
                </h3>

                <p className="text-gray-400 group-hover:text-gray-200 transition-colors leading-relaxed flex-grow">
                    {description}
                </p>
            </div>
        </motion.div>
    );
}
