"use client";

import { motion } from "framer-motion";
import { ArrowLeft, Heart, MessageCircle, Share2, MoreHorizontal, Bookmark, User, Search } from "lucide-react";
import Link from "next/link";

export default function SocialMediaPage() {
    return (
        <main className="min-h-screen bg-gray-50 text-black font-sans selection:bg-pink-500 selection:text-white pt-24">

            {/* Hero Section */}
            <section className="container mx-auto px-6 py-12 lg:py-20 grid lg:grid-cols-2 gap-16 items-center">
                <div className="space-y-8">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-block bg-pink-100 text-pink-600 px-4 py-1.5 rounded-full font-bold text-sm"
                    >
                        🚀 Trending #1 Strategy
                    </motion.div>
                    <h1 className="text-5xl md:text-7xl font-black leading-tight tracking-tighter">
                        We turn <br />
                        <span className="bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent">Followers</span>
                        <br /> into Fans.
                    </h1>
                    <p className="text-xl text-gray-500 max-w-lg leading-relaxed">
                        Stop posting into the void. We engineer content that hooks, engages, and converts. It's not magic, it's psychology.
                    </p>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-8 py-8 border-y border-gray-100">
                        <div>
                            <div className="text-3xl font-black">10M+</div>
                            <div className="text-sm text-gray-400 font-medium">Monthly Reach</div>
                        </div>
                        <div>
                            <div className="text-3xl font-black">300%</div>
                            <div className="text-sm text-gray-400 font-medium">Engagement Rate</div>
                        </div>
                        <div>
                            <div className="text-3xl font-black">No.1</div>
                            <div className="text-sm text-gray-400 font-medium">Viral Agency</div>
                        </div>
                    </div>
                </div>

                {/* The Graphic (Mobile App Mockup) */}
                <div className="relative flex justify-center lg:justify-end">
                    {/* Background Blobs */}
                    <div className="absolute top-10 right-10 w-72 h-72 bg-purple-300 rounded-full blur-3xl opacity-30 animate-pulse"></div>
                    <div className="absolute bottom-10 left-10 w-72 h-72 bg-pink-300 rounded-full blur-3xl opacity-30 animate-pulse delay-1000"></div>

                    {/* Phone Frame */}
                    <motion.div
                        initial={{ y: 50, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ duration: 0.8 }}
                        className="w-full max-w-md bg-white rounded-[40px] shadow-2xl overflow-hidden relative border-8 border-gray-900 z-10"
                    >
                        {/* Notch */}
                        <div className="bg-gray-900 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-40">
                            <span className="font-bold">9:41</span>
                            <span className="font-bold tracking-widest text-xs">SOCIO.APP</span>
                            <div className="flex gap-1">
                                <div className="w-1.5 h-1.5 rounded-full bg-green-400"></div>
                                <div className="w-4 h-4 rounded-full bg-gray-600"></div>
                            </div>
                        </div>

                        {/* Profile/Feed Content (Simplified from previous) */}
                        <div className="p-6 border-b">
                            <div className="flex items-center gap-4 mb-6">
                                <div className="h-16 w-16 rounded-full bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600 p-1">
                                    <div className="w-full h-full bg-white rounded-full p-0.5">
                                        <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center">
                                            <User className="h-6 w-6 text-gray-400" />
                                        </div>
                                    </div>
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg">Your Brand</h3>
                                    <p className="text-xs text-gray-500">Digital Creator • NYC</p>
                                    <div className="flex gap-4 mt-2 text-xs font-bold">
                                        <span><span className="text-black">54.2k</span> Followers</span>
                                        <span><span className="text-black">1.2k</span> Following</span>
                                    </div>
                                </div>
                            </div>

                            {/* Stories */}
                            <div className="flex gap-3 overflow-x-auto no-scrollbar pb-2">
                                {["Launch", "BTS", "Q&A", "Tips"].map((s, i) => (
                                    <div key={i} className="flex flex-col items-center gap-1 shrink-0">
                                        <div className="w-14 h-14 rounded-full border-2 border-pink-500 p-0.5">
                                            <div className="w-full h-full bg-gray-100 rounded-full"></div>
                                        </div>
                                        <span className="text-[10px] text-gray-500">{s}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Feed Simulation */}
                        <div className="bg-gray-50 h-[400px] overflow-y-auto no-scrollbar pb-20 p-2 space-y-3">
                            {[1, 2, 3].map((i) => (
                                <div key={i} className="bg-white rounded-xl p-3 shadow-sm">
                                    <div className="flex items-center gap-2 mb-2">
                                        <div className="w-6 h-6 bg-gray-200 rounded-full"></div>
                                        <div className="text-xs font-bold">Your Brand</div>
                                    </div>
                                    <div className="aspect-square bg-gray-100 rounded-lg mb-2 relative overflow-hidden group">
                                        {i === 1 && <div className="absolute inset-0 flex items-center justify-center font-black text-2xl text-gray-300 uppercase rotate-[-10deg]">Viral Post</div>}
                                    </div>
                                    <div className="flex justify-between px-1">
                                        <div className="flex gap-3">
                                            <Heart className="w-5 h-5" />
                                            <MessageCircle className="w-5 h-5" />
                                        </div>
                                        <Bookmark className="w-5 h-5" />
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Floating Action Button */}
                        <div className="absolute bottom-6 right-6 z-50">
                            <div className="h-14 w-14 bg-black rounded-full flex items-center justify-center shadow-lg cursor-pointer hover:scale-110 transition-transform">
                                <b className="text-white text-2xl">+</b>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Content Pillars */}
            <section className="bg-white py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-black mb-4 uppercase tracking-tight">The Content Mix</h2>
                        <p className="text-gray-500 max-w-xl mx-auto">We balance your feed to educate, entertain, and sell without being pushy.</p>
                    </div>
                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            { title: "Educational", icon: "📚", color: "bg-blue-50 text-blue-600", desc: "Positioning you as the authority. Tips, How-to's, and Industry Insights." },
                            { title: "Entertaining", icon: "🎭", color: "bg-pink-50 text-pink-600", desc: "Memes, Trends, and Relatable content that gets shared furiously." },
                            { title: "Promotional", icon: "💎", color: "bg-yellow-50 text-yellow-600", desc: "High-conversion offers, Testimonials, and clear CTAs to drive revenue." }
                        ].map((card, i) => (
                            <div key={i} className="p-8 rounded-3xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 hover:shadow-xl transition-all group">
                                <div className={`w-14 h-14 rounded-2xl ${card.color} flex items-center justify-center text-2xl mb-6 group-hover:scale-110 transition-transform`}>
                                    {card.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{card.title}</h3>
                                <p className="text-gray-500 leading-relaxed">{card.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Viral Formula */}
            <section className="py-24 overflow-hidden relative">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row gap-16">
                        <div className="md:w-1/2">
                            <h2 className="text-4xl font-black mb-8 leading-tight">
                                The <span className="bg-black text-white px-2">Viral</span> <br />
                                Formula.
                            </h2>
                            <div className="space-y-8">
                                {[
                                    { step: "01", title: "The Hook", desc: "First 3 seconds are do or die. We use pattern interrupts." },
                                    { step: "02", title: "The Story", desc: "Retaining attention with narrative loops and visual changes." },
                                    { step: "03", title: "The Payoff", desc: "High-value conclusion that triggers the save/share impulse." }
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-6">
                                        <div className="font-mono text-xl font-bold text-gray-300 mt-1">/{item.step}</div>
                                        <div>
                                            <h3 className="font-bold text-lg mb-1">{item.title}</h3>
                                            <p className="text-gray-500">{item.desc}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <div className="md:w-1/2 bg-black rounded-3xl p-10 text-white relative flex items-center justify-center">
                            <div className="text-center relative z-10">
                                <div className="text-6xl mb-4">🧪</div>
                                <h3 className="text-2xl font-bold mb-2">Lab Testing</h3>
                                <p className="text-gray-400">We A/B test hooks, sounds, and captions daily.</p>
                            </div>
                            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        </div>
                    </div>
                </div>
            </section>
            {/* Platform Intelligence */}
            <section className="bg-gray-50 py-24">
                <div className="container mx-auto px-6">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-black mb-4 uppercase tracking-tight">Platform Intelligence</h2>
                        <p className="text-gray-500 max-w-xl mx-auto">Native content strategies tailored for each ecosystem.</p>
                    </div>
                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { name: "LinkedIn", icon: <User className="w-8 h-8" />, color: "bg-[#0077b5]", desc: "Thought leadership & B2B networking. We turn your CEO into an industry voice." },
                            { name: "Instagram", icon: <Share2 className="w-8 h-8" />, color: "bg-gradient-to-tr from-yellow-400 via-pink-500 to-purple-600", desc: "Visual storytelling & Reels. High-fidelity aesthetics meet algorithm-friendly formats." },
                            { name: "Twitter (X)", icon: <MessageCircle className="w-8 h-8" />, color: "bg-black", desc: "Real-time engagement. We insert your brand into trending conversations instantly." },
                            { name: "TikTok", icon: <Heart className="w-8 h-8" />, color: "bg-[#000000]", desc: "Raw authenticity & Trendjacking. Capturing Gen Z attention with lo-fi viral hits." }
                        ].map((platform, i) => (
                            <div key={i} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-shadow border border-gray-100 group">
                                <div className={`w-16 h-16 rounded-2xl ${platform.color} text-white flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                                    {platform.icon}
                                </div>
                                <h3 className="text-xl font-bold mb-3">{platform.name}</h3>
                                <p className="text-gray-500 text-sm leading-relaxed">{platform.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Analytics Dashboard */}
            <section className="bg-black text-white py-24 overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col lg:flex-row items-center gap-16">
                        <div className="lg:w-1/2">
                            <h2 className="text-4xl font-black mb-6">
                                The <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-blue-500">Truth</span> Data.
                            </h2>
                            <p className="text-gray-400 text-lg mb-8 leading-relaxed">
                                Vanity metrics (likes) feel good. Business metrics (conversations, leads) pay the bills. We track what actually matters to your bottom line.
                            </p>
                            <ul className="space-y-6">
                                {[
                                    { label: "Engagement Rate (ER)", desc: "The true measure of community health." },
                                    { label: "Click-Through Rate (CTR)", desc: "How effectively we drive traffic." },
                                    { label: "Sentiment Analysis", desc: "Understanding the emotional response." },
                                    { label: "Conversion Value", desc: "Direct revenue attribution." }
                                ].map((item, i) => (
                                    <li key={i} className="flex gap-4">
                                        <div className="w-1.5 h-1.5 rounded-full bg-green-500 mt-2.5"></div>
                                        <div>
                                            <h4 className="font-bold text-lg">{item.label}</h4>
                                            <p className="text-gray-500 text-sm">{item.desc}</p>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        <div className="lg:w-1/2 w-full">
                            <div className="bg-gray-900 rounded-2xl p-6 border border-gray-800 shadow-2xl relative">
                                {/* Simulated Graph */}
                                <div className="flex justify-between items-end h-64 gap-2 mb-6 px-4">
                                    {[30, 45, 35, 60, 50, 80, 75, 95, 85, 100].map((h, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ height: 0 }}
                                            whileInView={{ height: `${h}%` }}
                                            transition={{ delay: i * 0.05 }}
                                            className="w-full bg-gradient-to-t from-green-900 to-green-500 rounded-t-sm opacity-80"
                                        ></motion.div>
                                    ))}
                                </div>
                                <div className="flex justify-between text-xs text-gray-500 border-t border-gray-800 pt-4 px-4">
                                    <span>Jan</span><span>Feb</span><span>Mar</span><span>Apr</span><span>May</span>
                                </div>
                                {/* Floating Stats */}
                                <div className="absolute top-10 left-10 bg-gray-800 p-4 rounded-xl border border-gray-700 shadow-lg">
                                    <div className="text-xs text-gray-400 uppercase tracking-widest mb-1">Total Reach</div>
                                    <div className="text-2xl font-bold text-white">2.4M <span className="text-green-500 text-sm">↑ 12%</span></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Community Management */}
            <section className="py-24 bg-white relative">
                <div className="container mx-auto px-6 text-center">
                    <div className="inline-block bg-pink-50 text-pink-600 px-4 py-1.5 rounded-full font-bold text-sm mb-6">
                        ❤️ Community First
                    </div>
                    <h2 className="text-4xl font-black mb-8">We Don't Just Post. <br /> We <span className="text-pink-600">Interact.</span></h2>
                    <p className="text-gray-500 max-w-2xl mx-auto mb-12 text-lg">
                        Comments, DMs, Stories, Reviews. We manage the chaos so you can focus on your business. Turning passive scrollers into active advocates.
                    </p>
                    <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                        {[
                            { user: "@super_fan", comment: "This brand literally changed my life! 😍", reply: "We love to hear it! Keep crushing it! 🔥" },
                            { user: "@tech_guru", comment: "Does this integrate with custom APIs?", reply: "Absolutely! Check your DMs for the docs. 💻" },
                            { user: "@happy_client", comment: "Best investment we made this year.", reply: "Thank you! We're just getting started. 🚀" }
                        ].map((item, i) => (
                            <div key={i} className="bg-gray-50 p-6 rounded-2xl text-left border border-gray-100">
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-8 h-8 bg-gray-200 rounded-full"></div>
                                    <div className="text-sm font-bold">{item.user}</div>
                                </div>
                                <p className="text-gray-800 text-sm mb-4">"{item.comment}"</p>
                                <div className="pl-4 border-l-2 border-pink-200">
                                    <p className="text-xs text-pink-600 font-bold mb-1">Sociodigit Reply</p>
                                    <p className="text-gray-500 text-xs">{item.reply}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ */}
            <section className="py-24 bg-gray-50">
                <div className="container mx-auto px-6 max-w-3xl">
                    <h2 className="text-3xl font-black mb-12 text-center">Frequently Asked Questions</h2>
                    <div className="space-y-4">
                        {[
                            { q: "How fast will we go viral?", a: "Virality is a probability game. We increase your odds with data-driven hooks, but sustainable growth comes from consistency. Expect significant traction in months 1-3." },
                            { q: "Do you handle content creation?", a: "Yes. From scriptwriting to editing and graphic design, we handle the entire production pipeline." },
                            { q: "Which platforms should we be on?", a: "We audit your audience first. B2B usually means LinkedIn/Twitter. B2C lives on Instagram/TikTok. We don't guess." },
                            { q: "How do you measure ROI?", a: "We track conversions, leads generated, and traffic driven to your site alongside standard engagement metrics." }
                        ].map((faq, i) => (
                            <div key={i} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
                                <h3 className="font-bold text-lg mb-2">{faq.q}</h3>
                                <p className="text-gray-500 leading-relaxed">{faq.a}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
