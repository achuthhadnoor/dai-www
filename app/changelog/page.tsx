import SubpageLayout from "@/components/SubpageLayout";

export default function ChangelogPage() {
    return (
        <SubpageLayout
            title="Changelog"
            subtitle="See what's new in Dai."
        >
            <h2>v1.2.0 — Feb 5, 2026</h2>
            <ul>
                <li>Added Intelligent Scrolling to the agenda view.</li>
                <li>Improved bento-grid layout for high-density monitors.</li>
                <li>Optimized video playback performance.</li>
            </ul>

            <h2>v1.1.0 — Jan 20, 2026</h2>
            <ul>
                <li>Initial release of the new MacOS native interface.</li>
                <li>Support for multiple timezones in the footer bar.</li>
            </ul>
        </SubpageLayout>
    );
}
