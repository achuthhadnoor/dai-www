"use client";

import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const features = [
    {
        title: "Quick Create",
        description: "One-tap \"+\" button to open the event creation HUD.",
        category: "App Header",
    },
    {
        title: "Settings Access",
        description: "Gear icon for quick access to app preferences and customization.",
        category: "App Header",
    },
    {
        title: "Intelligent Scrolling",
        description: "Automatically scrolls to the next upcoming event on app launch.",
        category: "Smart Agenda",
    },
    {
        title: "Meeting Integration",
        description: "One-click video icon to join Zoom, Teams, or Google Meet calls directly.",
        category: "Smart Agenda",
    },
    {
        title: "Event Density",
        description: "Ability to switch between Compact, Cozy, and Airy views.",
        category: "Smart Agenda",
    },
    {
        title: "All-Day Summary",
        description: "Dedicated banner for all-day events at the top of each day.",
        category: "Smart Agenda",
    },
    {
        title: "Quick Jump to Today",
        description: "Floating \"Today\" button that appears when scrolling away from the current date.",
        category: "Smart Agenda",
    },
    {
        title: "Multi-Scale Progress",
        description: "Toggleable progress bars for Year (Y), Month (M), and Today (T).",
        category: "Year & Time Progress",
    },
    {
        title: "Event Countdown",
        description: "Live countdown to your next meeting directly in the progress section.",
        category: "Year & Time Progress",
    },
    {
        title: "Week/Month Toggle",
        description: "Expandable/collapsible grid to switch between weekly and monthly overview.",
        category: "Interactive Calendar",
    },
    {
        title: "Event Indicators",
        description: "Subtle dots under dates representing scheduled activities.",
        category: "Interactive Calendar",
    },
    {
        title: "Week Numbers",
        description: "Optional ISO week number display on the left margin.",
        category: "Interactive Calendar",
    },
    {
        title: "Horizontal TZ Bar",
        description: "Scrollable bar showing multiple configured secondary time zones.",
        category: "Global Time Zones",
    },
    {
        title: "Time-of-Day Icons",
        description: "Adaptive sun/moon icons based on the local time of each city.",
        category: "Global Time Zones",
    },
    {
        title: "Meeting Bar",
        description: "Persistent countdown timer in the macOS Menu Bar.",
        category: "Pro Features",
    },
    {
        title: "Work Hours Guard",
        description: "Option to hide meeting reminders outside of work hours.",
        category: "Pro Features",
    },
    {
        title: "Accent Theming",
        description: "Custom hex color support to match your personality.",
        category: "Pro Features",
    },
    {
        title: "Meeting Snooze",
        description: "Right-click menu actions to snooze meetings.",
        category: "Pro Features",
    },
];

export default function Features() {
    const scrollRef = useRef<HTMLDivElement>(null);

    const scroll = (direction: "left" | "right") => {
        if (scrollRef.current) {
            const { scrollLeft, clientWidth } = scrollRef.current;
            const scrollTo = direction === "left" ? scrollLeft - clientWidth / 2 : scrollLeft + clientWidth / 2;
            scrollRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
        }
    };

    return (
        <section className="py-24 px-6 max-w-7xl mx-auto overflow-hidden">
            <div className="flex items-end justify-between mb-12">
                <div>
                    <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Features</h2>
                    <h3 className="text-4xl md:text-5xl font-bold text-white">Built for productivity</h3>
                </div>
                <div className="hidden md:flex gap-3">
                    <button
                        onClick={() => scroll("left")}
                        className="p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all"
                    >
                        <ChevronLeft size={24} />
                    </button>
                    <button
                        onClick={() => scroll("right")}
                        className="p-3 rounded-full border border-white/10 bg-white/5 hover:bg-white/10 text-white transition-all"
                    >
                        <ChevronRight size={24} />
                    </button>
                </div>
            </div>

            <div
                ref={scrollRef}
                className="flex gap-6 overflow-x-auto pb-8 scrollbar-hide snap-x snap-mandatory"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className="flex-shrink-0 w-[300px] md:w-[400px] snap-start"
                    >
                        <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300 group h-full flex flex-col">
                            <div className="aspect-[4/3] bg-neutral-900 rounded-2xl mb-8 flex items-center justify-center text-white/5 border border-white/5 overflow-hidden relative">
                                <span className="text-lg font-medium tracking-widest uppercase">Preview Placeholder</span>
                                <div className="absolute inset-0 bg-gradient-to-br from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                            </div>
                            <div className="mt-auto">
                                <span className="text-accent/60 text-xs font-bold uppercase tracking-wider mb-2 block">{feature.category}</span>
                                <h4 className="text-xl font-bold text-white mb-3">{feature.title}</h4>
                                <p className="text-white/40 leading-relaxed">{feature.description}</p>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
