import SubpageLayout from "@/components/SubpageLayout";

export default function DownloadPage() {
    return (
        <SubpageLayout
            title="Download Dai"
            subtitle="Experience the most native calendar for macOS."
        >
            <h2>System Requirements</h2>
            <p>Dai requires macOS Monterey (12.0) or later. Optimized for Apple Silicon and Intel Macs.</p>

            <div className="flex justify-center py-12">
                <button className="bg-accent text-white px-12 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform">
                    Download for Mac
                </button>
            </div>

            <h2>Installation</h2>
            <ol>
                <li>Download the .dmg file</li>
                <li>Drag Dai.app to your Applications folder</li>
                <li>Launch and enjoy!</li>
            </ol>
        </SubpageLayout>
    );
}
