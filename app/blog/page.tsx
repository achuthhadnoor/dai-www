import SubpageLayout from "@/components/SubpageLayout";

export default function BlogPage() {
    return (
        <SubpageLayout
            title="Dai Blog"
            subtitle="Productivity tips, app updates, and behind-the-scenes stories."
        >
            <article className="mb-20">
                <h2 className="mb-2">Introducing Dai: The Native Future of Calendars</h2>
                <span className="text-accent text-sm font-bold block mb-4">FEBRUARY 5, 2026</span>
                <p>Today, we're officially rebranding Calx to Dai and introducing a host of new features that make calendar management feel like magic...</p>
            </article>

            <article>
                <h2 className="mb-2">5 Ways to Master Your Agenda with Intelligent Scrolling</h2>
                <span className="text-accent text-sm font-bold block mb-4">JANUARY 28, 2026</span>
                <p>Intelligent scrolling is more than just a fancy animation. It's a fundamental rethink of how you interact with your daily schedule...</p>
            </article>
        </SubpageLayout>
    );
}
