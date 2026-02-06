"use client";

import { useState } from "react";
import {
    Calendar,
    Video,
    MousePointer2,
    Layers,
    Clock,
    Plus,
    Settings,
    BarChart3,
    ChevronDown,
    Globe,
    Sun,
    Bell,
    Palette,
    Coffee,
    LayoutGrid,
    Search,
    List
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const highlightFeatures = [
    {
        title: "Smart Reminders",
        description: "Beautiful fullscreen alerts and subtle overlays that keep you context-aware without being intrusive.",
        category: "Alerts",
        icon: Bell,
        className: "md:col-span-2 md:row-span-1",
        color: "bg-blue-500/10",
        accent: "text-blue-400"
    },
    {
        title: "Y/M/T Progress",
        description: "Stay mindful of your time with Year, Month, and Today progress bars right in your menu bar.",
        category: "Insights",
        icon: BarChart3,
        className: "md:col-span-1 md:row-span-2",
        color: "bg-purple-500/10",
        accent: "text-purple-400"
    },
    {
        title: "Meeting Bar",
        description: "A persistent countdown in your macOS Menu Bar. The most elegant way to track your session.",
        category: "Status",
        icon: Video,
        className: "md:col-span-1 md:row-span-1",
        color: "bg-amber-500/10",
        accent: "text-amber-400"
    },
    {
        title: "Event Details",
        description: "Rich context at a glance. Meeting links, participants, and locations, all perfectly formatted.",
        category: "Agenda",
        icon: List,
        className: "md:col-span-1 md:row-span-1",
        color: "bg-emerald-500/10",
        accent: "text-emerald-400"
    },
    {
        title: "Secondary Timezones",
        description: "Seamlessly track global teams with a horizontal scrollbar and real-time solar indicators.",
        category: "Global",
        icon: Globe,
        className: "md:col-span-2 md:row-span-1",
        color: "bg-cyan-500/10",
        accent: "text-cyan-400"
    },
    {
        title: "Total Customization",
        description: "Personalize every detail. From accent themes to icon styles, Dai adapts to your unique aesthetic.",
        category: "UI",
        icon: Palette,
        className: "md:col-span-1 md:row-span-1",
        color: "bg-pink-500/10",
        accent: "text-pink-400"
    }
];

const allFeatures = [
    { title: "Meeting Integration", icon: Video, category: "Automation" },
    { title: "Week/Month Toggle", icon: Calendar, category: "View" },
    { title: "Intelligent Scrolling", icon: MousePointer2, category: "Smart" },
    { title: "All-Day Summary", icon: Layers, category: "Organization" },
    { title: "Quick Jump to Today", icon: Clock, category: "Nav" },
    { title: "Quick Create HUD", icon: Plus, category: "Creation" },
    { title: "Settings HUD", icon: Settings, category: "System" },
    { title: "Y/M/T Progress", icon: BarChart3, category: "Status" },
    { title: "Meeting Countdown", icon: Bell, category: "Status" },
    { title: "Event Indicators", icon: ChevronDown, category: "Detail" },
    { title: "Week Numbers", icon: LayoutGrid, category: "View" },
    { title: "Horizontal TZ Bar", icon: Globe, category: "Global" },
    { title: "Day/Night Icons", icon: Sun, category: "Visual" },
    { title: "Work Hours Guard", icon: Coffee, category: "Privacy" },
    { title: "Accent Theming", icon: Palette, category: "UI" },
    { title: "Meeting Snooze", icon: Bell, category: "Utility" },
    { title: "Global Search", icon: Search, category: "Nav" },
    { title: "Smart Reminders", icon: Bell, category: "Alerts" },
    { title: "Y/M/T Progress", icon: BarChart3, category: "Insights" },
    { title: "Meeting Bar", icon: Video, category: "Status" },
    { title: "Event Details", icon: List, category: "Agenda" },
    { title: "Secondary Timezones", icon: Globe, category: "Global" },
    { title: "Total Customization", icon: Palette, category: "UI" },
];

export default function Features() {
    const [view, setView] = useState<"highlights" | "all">("highlights");

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto" id="features">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
                <div>
                    <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Features</h2>
                    <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
                        Everything you need <br />
                        <span className="text-foreground/40 font-medium">to stay on top of your day.</span>
                    </h3>
                </div>

                {/* View Toggle */}
                <div className="inline-flex p-1.5 bg-foreground/[0.03] border border-border backdrop-blur-xl rounded-2xl self-start md:self-end">
                    <button
                        onClick={() => setView("highlights")}
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${view === "highlights"
                            ? "bg-foreground text-background shadow-lg"
                            : "text-foreground/40 hover:text-foreground/60"
                            }`}
                    >
                        Highlights
                    </button>
                    <button
                        onClick={() => setView("all")}
                        className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${view === "all"
                            ? "bg-foreground text-background shadow-lg"
                            : "text-foreground/40 hover:text-foreground/60"
                            }`}
                    >
                        Show all
                    </button>
                </div>
            </div>

            <motion.div
                layout
                className="relative"
            >
                <AnimatePresence mode="wait">
                    {view === "highlights" ? (
                        <motion.div
                            key="highlights"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                            className="grid grid-cols-1 md:grid-cols-3 gap-6"
                        >
                            {highlightFeatures.map((feature, index) => (
                                <div
                                    key={index}
                                    className={`relative group bg-card border border-border rounded-[3rem] p-10 overflow-hidden transition-all duration-500 hover:bg-foreground/[0.02] hover:border-foreground/10 ${feature.className}`}
                                >
                                    <div className="relative z-10 flex flex-col h-full">
                                        <div className={`w-14 h-14 rounded-2xl ${feature.color} flex items-center justify-center mb-10 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-3`}>
                                            <feature.icon className={`w-7 h-7 ${feature.accent}`} />
                                        </div>

                                        <div>
                                            <span className="text-accent/60 text-[10px] font-bold uppercase tracking-widest mb-4 block">{feature.category}</span>
                                            <h4 className="text-2xl md:text-3xl font-bold text-foreground mb-4 tracking-tight leading-tight">{feature.title}</h4>
                                            <p className="text-foreground/40 leading-relaxed font-medium text-[16px] max-w-xs">{feature.description}</p>
                                        </div>
                                    </div>

                                    {/* Glass Overlay Glow */}
                                    <div className="absolute top-0 right-0 w-64 h-64 bg-accent/5 blur-[80px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-0" />
                                    <div className="absolute bottom-[-10%] left-[-10%] w-48 h-48 bg-foreground/5 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700 -z-0" />
                                </div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div
                            key="all"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4"
                        >
                            {allFeatures.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    transition={{ delay: index * 0.02 }}
                                    className="bg-card border border-border rounded-[2rem] p-6 hover:bg-foreground/[0.03] transition-all duration-300 group flex items-start gap-4"
                                >
                                    <div className="w-10 h-10 rounded-xl bg-foreground/5 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/10 transition-colors">
                                        <feature.icon size={18} className="text-foreground/40 group-hover:text-accent transition-colors" />
                                    </div>
                                    <div>
                                        <h4 className="text-[15px] font-bold text-foreground tracking-tight leading-tight mb-1">{feature.title}</h4>
                                        <span className="text-[10px] text-foreground/20 font-bold uppercase tracking-wider">{feature.category}</span>
                                    </div>
                                </motion.div>
                            ))}
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </section>
    );
}
