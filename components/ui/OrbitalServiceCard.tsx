"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { type LucideIcon } from "lucide-react";
import { useRef } from "react";

interface OrbitalServiceCardProps {
    title: string;
    description: string;
    icon: LucideIcon;
}

export function OrbitalServiceCard({ title, description, icon: Icon }: OrbitalServiceCardProps) {
    const ref = useRef<HTMLDivElement>(null);

    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 150, damping: 15, mass: 0.1 });
    const mouseY = useSpring(y, { stiffness: 150, damping: 15, mass: 0.1 });

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const { clientX, clientY } = e;
        const { left, top, width, height } = ref.current!.getBoundingClientRect();

        const centerX = left + width / 2;
        const centerY = top + height / 2;

        const distanceX = clientX - centerX;
        const distanceY = clientY - centerY;

        x.set(distanceX / 4); // Magnetic pull strength
        y.set(distanceY / 4);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    return (
        <motion.div
            ref={ref}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: mouseX, y: mouseY }}
            initial={{ scale: 0.9 }}
            whileHover={{ scale: 1.1 }}
            className="group relative flex items-center justify-center w-20 h-20 bg-black/80 border border-white/20 rounded-full backdrop-blur-md hover:w-64 hover:h-auto hover:rounded-2xl hover:px-6 hover:py-4 hover:justify-start transition-all duration-300 z-30 shadow-[0_0_20px_rgba(0,243,255,0.15)] hover:bg-black/95 hover:border-neon-blue/50"
        >
            <div className="absolute inset-0 rounded-full group-hover:rounded-2xl bg-gradient-to-br from-neon-blue/20 to-neon-violet/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            <div className="flex items-center gap-4 relative z-10 w-full">
                <div className="shrink-0">
                    <Icon className="h-8 w-8 text-neon-blue group-hover:text-white transition-colors" />
                </div>

                <div className="hidden group-hover:block w-full overflow-hidden whitespace-normal">
                    <h3 className="font-bold text-white text-sm leading-tight mb-1">{title}</h3>
                    <p className="text-[10px] text-gray-400 leading-tight line-clamp-2">{description}</p>
                </div>
            </div>
        </motion.div>
    );
}
