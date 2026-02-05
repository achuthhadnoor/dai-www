import SubpageLayout from "@/components/SubpageLayout";

export default function ContactPage() {
    return (
        <SubpageLayout
            title="Get in touch"
            subtitle="We're here to help you master your time."
        >
            <h2>Support</h2>
            <p>Have questions or need help? Reach out to us at <a href="mailto:support@dia.app">support@dia.app</a></p>

            <h2>Feedback</h2>
            <p>We love hearing from our users! Feel free to share your ideas and suggestions.</p>
        </SubpageLayout>
    );
}
