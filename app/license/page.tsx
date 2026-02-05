import SubpageLayout from "@/components/SubpageLayout";

export default function LicensePage() {
    return (
        <SubpageLayout
            title="Manage your license"
            subtitle="Everything you need to manage your Dai subscription."
        >
            <h2>Lookup License</h2>
            <p>Lost your key? Enter your email address to have your license keys sent to you.</p>

            <h2>Transfer License</h2>
            <p>Moving to a new Mac? Learn how to deactivate your license on your old device and activate it on your new one.</p>
        </SubpageLayout>
    );
}
