import SubpageLayout from "@/components/SubpageLayout";

export default function PrivacyPage() {
    return (
        <SubpageLayout
            title="Privacy Policy"
            subtitle="Your data stays on your Mac. Period."
        >
            <h2>Data Collection</h2>
            <p>Dai does not collect, store, or transmit your calendar data to our servers. All processing happens locally on your device.</p>

            <h2>Analytics</h2>
            <p>We use anonymous telemetry to improve the app. No personally identifiable information is ever collected.</p>
        </SubpageLayout>
    );
}
