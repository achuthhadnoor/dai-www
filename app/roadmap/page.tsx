import SubpageLayout from "@/components/SubpageLayout";

export default function RoadmapPage() {
    return (
        <SubpageLayout
            title="Feedback & Roadmap"
            subtitle="Help us build the perfect calendar."
        >
            <h2>Coming Soon</h2>
            <ul>
                <li>iCloud Sync parity (Real-time updates)</li>
                <li>Advanced Natural Language Parsing</li>
                <li>Custom Icon Packs for the Menu Bar</li>
            </ul>

            <h2>Under Consideration</h2>
            <ul>
                <li>Shared Calendars support</li>
                <li>Focus Filter integration</li>
                <li>Menu Bar widget customizations</li>
            </ul>
        </SubpageLayout>
    );
}
