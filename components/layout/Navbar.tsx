"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X, Rocket, ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
    { name: "Services", href: "/#services" },
    { name: "Process", href: "/#process" },
    { name: "Case Studies", href: "/#case-studies" },
    { name: "About", href: "/#about" },
];

import { usePathname } from "next/navigation";

export function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const pathname = usePathname();
    const isHome = pathname === "/";

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    // Menu Data
    const menuItems = {
        Industries: [
            { name: "E-commerce & Retail", href: "/industries/ecommerce-retail" },
            { name: "SaaS & Tech", href: "/industries/saas-tech" },
            { name: "Healthcare", href: "/industries/healthcare" },
            { name: "Real Estate", href: "/industries/real-estate" },
            { name: "Finance & Fintech", href: "/industries/finance-fintech" }
        ],
        Services: [
            { name: "Web Design & Dev", href: "/services/web-design-dev" },
            { name: "Branding & Identity", href: "/services/branding-identity" },
            { name: "SEO & Growth", href: "/services/seo-organic-growth" },
            { name: "Paid Ads", href: "/services/paid-ads-management" },
            { name: "Social Media", href: "/services/social-media-strategy" },
            { name: "Automation", href: "/services/marketing-automation" },
            { name: "AI Solutions", href: "/services/ai-solutions" }
        ],
        Platforms: [
            { name: "Shopify", href: "/platforms/shopify" },
            { name: "WordPress", href: "/platforms/wordpress" },
            { name: "HubSpot", href: "/platforms/hubspot" },
            { name: "Salesforce", href: "/platforms/salesforce" },
            { name: "React / Next.js", href: "/platforms/react-nextjs" }
        ],
        Company: [
            { name: "About Us", href: "/company/about" },
            { name: "Our Process", href: "/company/process" },
            { name: "Case Studies", href: "/company/case-studies" },
            { name: "Careers", href: "/company/careers" },
            { name: "Contact", href: "https://wa.me/919438171771" }
        ]
    };

    return (
        <>
            <header
                className={cn(
                    "fixed top-0 left-0 right-0 z-[60] transition-all duration-300",
                    isScrolled || isMenuOpen || !isHome
                        ? "py-4 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-white/5"
                        : "py-6 bg-transparent"
                )}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center gap-2 group relative z-[70]" onClick={() => setIsMenuOpen(false)}>
                        {/* Replaced Icon+Text with Image Logo */}
                        <div className="flex items-center">
                            <img
                                src="/logo.png"
                                alt="Sociodigit"
                                className="h-12 md:h-16 w-auto object-contain"
                            />
                        </div>
                    </Link>

                    {/* Actions */}
                    <div className="flex items-center gap-6 z-[70]">
                        <Link
                            href="https://wa.me/919438171771"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hidden md:flex px-6 py-2.5 rounded-full bg-white text-black font-bold hover:bg-neon-blue transition-colors text-sm"
                        >
                            Get Started
                        </Link>

                        {/* Menu Toggle */}
                        <button
                            onClick={() => setIsMenuOpen(!isMenuOpen)}
                            className="flex items-center gap-2 text-white hover:text-neon-blue transition-colors group"
                        >
                            <span className="text-sm font-bold uppercase tracking-widest hidden md:block">
                                {isMenuOpen ? "Close" : "Menu"}
                            </span>
                            <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-neon-blue transition-colors relative bg-black/50 backdrop-blur-sm">
                                <AnimatePresence mode="wait">
                                    {isMenuOpen ? (
                                        <motion.div
                                            key="close"
                                            initial={{ rotate: -90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: 90, opacity: 0 }}
                                        >
                                            <X size={20} />
                                        </motion.div>
                                    ) : (
                                        <motion.div
                                            key="menu"
                                            initial={{ rotate: 90, opacity: 0 }}
                                            animate={{ rotate: 0, opacity: 1 }}
                                            exit={{ rotate: -90, opacity: 0 }}
                                        >
                                            <Menu size={20} />
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </button>
                    </div>
                </div>
            </header>

            {/* Mega Menu Overlay */}
            <AnimatePresence>
                {isMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.4 }}
                        className="fixed inset-0 z-50 bg-[#050505]/95 backdrop-blur-3xl pt-28 pb-10 overflow-y-auto"
                    >
                        {/* Background Elements */}
                        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-blue/10 rounded-full blur-[100px] pointer-events-none" />
                        <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-neon-violet/10 rounded-full blur-[100px] pointer-events-none" />

                        <div className="container mx-auto px-6 h-full flex flex-col justify-between">
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
                                {Object.entries(menuItems).map(([category, items], categoryIndex) => (
                                    <motion.div
                                        key={category}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: 20 }}
                                        transition={{ delay: 0.1 + categoryIndex * 0.1, duration: 0.5 }}
                                    >
                                        <h3 className="text-neon-blue font-mono text-sm uppercase tracking-widest mb-8 border-b border-white/10 pb-4">
                                            {category}
                                        </h3>
                                        <ul className="space-y-4">
                                            {items.map((item, itemIndex) => (
                                                <li key={itemIndex}>
                                                    <Link
                                                        href={item.href}
                                                        onClick={() => setIsMenuOpen(false)}
                                                        className="text-2xl md:text-3xl font-bold text-gray-400 hover:text-white hover:pl-4 transition-all duration-300 block"
                                                    >
                                                        {item.name}
                                                    </Link>
                                                </li>
                                            ))}
                                        </ul>
                                    </motion.div>
                                ))}
                            </div>

                            {/* Menu Footer */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.6 }}
                                className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6 text-gray-500 text-sm"
                            >
                                <div>
                                    <span className="text-white font-bold block mb-1">Bhubaneswar HQ</span>
                                    Odisha, India
                                </div>
                                <div className="flex gap-8">
                                    <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
                                    <a href="#" className="hover:text-white transition-colors">Twitter</a>
                                    <a href="#" className="hover:text-white transition-colors">Instagram</a>
                                </div>
                                <a href="mailto:hello@sociodigit.com" className="hover:text-neon-blue transition-colors">
                                    hello@sociodigit.com
                                </a>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
