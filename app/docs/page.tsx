import SubpageLayout from "@/components/SubpageLayout";

export default function DocsPage() {
    return (
        <SubpageLayout
            title="Documentation"
            subtitle="Everything you need to know about using Dai."
        >
            <h2>Getting Started</h2>
            <p>New to Dai? Start here to learn the basics of setting up your first calendar and customizing your view.</p>

            <h2>Keyboard Shortcuts</h2>
            <p>Master Dai with powerful keyboard shortcuts that keep you in the flow.</p>

            <h2>Troubleshooting</h2>
            <p>Common questions and solutions for sync issues, permissions, and more.</p>
        </SubpageLayout>
    );
}
