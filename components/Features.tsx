"use client";

const features = [
    {
        title: "Intelligent Scrolling",
        description: "Automatically scrolls to the next upcoming event on app launch.",
        category: "Smart Agenda",
        className: "md:col-span-1 md:row-span-2",
    },
    {
        title: "Meeting Integration",
        description: "One-click video icon to join Zoom, Teams, or Google Meet calls directly.",
        category: "Smart Agenda",
        className: "md:col-span-2 md:row-span-1",
    },
    {
        title: "Event Density",
        description: "Switch between Compact, Cozy, and Airy views.",
        category: "Smart Agenda",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "All-Day Summary",
        description: "Dedicated banner for all-day events at the top of each day.",
        category: "Smart Agenda",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Quick Jump to Today",
        description: "Floating \"Today\" button that appears when scrolling away.",
        category: "Smart Agenda",
        className: "md:col-span-2 md:row-span-1",
    },
    {
        title: "Quick Create",
        description: "One-tap \"+\" button to open the event creation HUD.",
        category: "App Header",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Settings Access",
        description: "Quick access to app preferences and customization.",
        category: "App Header",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Multi-Scale Progress",
        description: "Toggleable progress bars for Year (Y), Month (M), and Today (T).",
        category: "Year & Time Progress",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Event Countdown",
        description: "Live countdown to your next meeting directly in the progress section.",
        category: "Year & Time Progress",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Week/Month Toggle",
        description: "Expandable/collapsible grid to switch between weekly and monthly overview.",
        category: "Interactive Calendar",
        className: "md:col-span-2 md:row-span-2",
    },
    {
        title: "Event Indicators",
        description: "Subtle dots under dates representing scheduled activities.",
        category: "Interactive Calendar",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Week Numbers",
        description: "Optional ISO week number display on the left margin.",
        category: "Interactive Calendar",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Horizontal TZ Bar",
        description: "Scrollable bar showing multiple configured secondary time zones.",
        category: "Global Time Zones",
        className: "md:col-span-2 md:row-span-1",
    },
    {
        title: "Time-of-Day Icons",
        description: "Adaptive sun/moon icons based on the local time of each city.",
        category: "Global Time Zones",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Meeting Bar",
        description: "Persistent countdown timer in the macOS Menu Bar.",
        category: "Pro Features",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Work Hours Guard",
        description: "Option to hide meeting reminders outside of work hours.",
        category: "Pro Features",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Accent Theming",
        description: "Custom hex color support to match your personality.",
        category: "Pro Features",
        className: "md:col-span-1 md:row-span-1",
    },
    {
        title: "Meeting Snooze",
        description: "Right-click menu actions to snooze meetings.",
        category: "Pro Features",
        className: "md:col-span-1 md:row-span-1",
    },
];

export default function Features() {
    return (
        <section className="py-24 px-6 max-w-7xl mx-auto">
            <div className="mb-16">
                <h2 className="text-accent font-bold uppercase tracking-widest text-sm mb-4">Features</h2>
                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground tracking-tight">
                    Everything you need <br />
                    <span className="text-foreground/40 font-medium">to stay on top of your day.</span>
                </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {features.map((feature, index) => (
                    <div
                        key={index}
                        className={`bg-card border border-border rounded-[2rem] p-8 hover:bg-foreground/[0.03] transition-all duration-300 group flex flex-col justify-between overflow-hidden relative ${feature.className}`}
                    >
                        <div className="relative z-10">
                            <span className="text-accent/60 text-[10px] font-bold uppercase tracking-widest mb-4 block">{feature.category}</span>
                            <h4 className="text-xl md:text-2xl font-bold text-foreground mb-3 tracking-tight">{feature.title}</h4>
                            <p className="text-foreground/40 leading-relaxed font-medium text-[15px]">{feature.description}</p>
                        </div>

                        {/* Subtle background glow on hover */}
                        <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 blur-[60px] rounded-full group-hover:bg-accent/10 transition-all duration-500 -z-10" />
                        <div className="absolute bottom-0 left-0 w-32 h-32 bg-foreground/5 blur-[40px] rounded-full group-hover:bg-foreground/10 transition-all duration-500 -z-10" />
                    </div>
                ))}
            </div>
        </section>
    );
}
