import Link from "next/link";
import Image from "next/image";
import { Rocket, Twitter, Linkedin, Instagram, Github } from "lucide-react";

export function Footer() {
    return (
        <footer className="bg-background border-t border-white/10 pt-16 pb-8 relative z-10">
            <div className="container px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
                    <div className="col-span-1 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6 group">
                            <div className="flex items-center bg-white/95 backdrop-blur-sm rounded-lg px-4 py-2 w-fit">
                                <img
                                    src="/logo.png"
                                    alt="Sociodigit"
                                    className="h-8 w-auto object-contain"
                                />
                            </div>
                        </Link>
                        <p className="text-gray-400 text-sm leading-relaxed mb-6">
                            A full-stack digital marketing agency engineered for growth, scalability, and measurable impact.
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Linkedin, Instagram, Github].map((Icon, i) => (
                                <Link key={i} href="#" className="h-8 w-8 flex items-center justify-center rounded-full bg-white/5 text-gray-400 hover:bg-neon-blue hover:text-black transition-all">
                                    <Icon className="h-4 w-4" />
                                </Link>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Services</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            {["SEO Optimization", "Paid Advertising", "Web Development", "Content Strategy", "Social Media", "Analytics & Data"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="hover:text-neon-blue transition-colors">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Company</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            {["About Us", "Case Studies", "Blog", "Careers", "Contact"].map((item) => (
                                <li key={item}>
                                    <Link href="#" className="hover:text-neon-blue transition-colors">{item}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-white mb-6">Contact</h4>
                        <ul className="space-y-3 text-sm text-gray-400">
                            <li><a href="mailto:hello@sociodigit.com" className="hover:text-neon-blue transition-colors">hello@sociodigit.com</a></li>
                            <li><a href="https://wa.me/919438171771" className="hover:text-neon-blue transition-colors text-white font-medium">+91 9438171771</a></li>
                            <li>Bhubaneswar, Odisha, India</li>
                        </ul>
                    </div>
                </div>

                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-xs text-gray-500">
                        &copy; {new Date().getFullYear()} Sociodigit Agency. All rights reserved.
                    </p>
                    <div className="flex gap-6 text-xs text-gray-500">
                        <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}
