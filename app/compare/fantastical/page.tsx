import SubpageLayout from "@/components/SubpageLayout";

export default function FantasticalComparePage() {
    return (
        <SubpageLayout
            title="Dai vs Fantastical"
            subtitle="Why Dai is the better choice for local-first power users."
        >
            <h2>Native Feel</h2>
            <p>While Fantastical is great, Dai is built from the ground up to feel like a native part of macOS Sequoia. No heavy web tech, just pure Swift performance.</p>

            <h2>Privacy First</h2>
            <p>Unlike other calendars, Dai doesn't need your data on our servers to give you smart features. Everything stays on your Mac.</p>
        </SubpageLayout>
    );
}
