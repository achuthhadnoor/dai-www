const features = [
    {
        icon: "📅",
        title: "All Your Calendars",
        description: "iCloud, Google, Outlook, Exchange—anything in macOS Calendar appears in Dai within seconds.",
    },
    {
        icon: "💊",
        title: "The Meeting Pill",
        description: "A high-visibility pill appears in your menu bar for upcoming appointments. Join with one click.",
    },
    {
        icon: "🔔",
        title: "High-Impact Alerts",
        description: "Immersive full-screen reminders with animated gradients and smart countdowns so you're never late.",
    },
    {
        icon: "🌍",
        title: "World Clock Bar",
        description: "Horizontal carousel tracking multiple time zones with smart day/night indicators and city sorting.",
    },
    {
        icon: "⌨️",
        title: "Keyboard Shortcuts",
        description: "Fully customizable global hotkeys to toggle the calendar, join meetings, or create events from anywhere.",
    },
    {
        icon: "📊",
        title: "Progress Visualization",
        description: "See time passing with elegant progress bars for Year, Month, or your current Day.",
    },
    {
        icon: "🎨",
        title: "Infinite Customization",
        description: "Adjust density (Compact/Cozy/Airy), accent colors, week start days, and date formats to make it yours.",
    },
    {
        icon: "🔒",
        title: "Privacy by Design",
        description: "No servers, no tracking. Your calendar data never leaves your Mac and follows direct system permissions.",
    },
    {
        icon: "🚀",
        title: "Native Performance",
        description: "Built with pure SwiftUI for Apple Silicon. Lean memory footprint and instant responsiveness.",
    },
    {
        icon: "🌙",
        title: "Light & Dark Mode",
        description: "Beautifully adapt to your macOS appearance or force a specific theme with high-fidelity visuals.",
    },
    {
        icon: "📌",
        title: "Menu Bar Centric",
        description: "Quickly toggle the agenda, browse months, and navigate days without leaving your active app.",
    },
    {
        icon: "📹",
        title: "Smart Link Detection",
        description: "Automatically detects Zoom, Google Meet, Teams, and Webex links from your invites.",
    },
];

export default function Features() {
    return (
        <section id="features" className="py-24 px-6">
            <div className="max-w-5xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-3xl md:text-4xl font-bold mb-4">
                        Everything you need.
                        <br />
                        <span className="text-[#888]">Nothing you don&apos;t.</span>
                    </h2>
                    <p className="text-[#888] text-lg max-w-xl mx-auto">
                        Designed for founders, makers, and people with places to be.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {features.map((feature, index) => (
                        <div key={index} className="feature-card">
                            <div className="text-2xl mb-3">{feature.icon}</div>
                            <h3 className="font-semibold text-lg mb-2">{feature.title}</h3>
                            <p className="text-[#888] text-sm">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
