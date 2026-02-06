"use client";

import { useState } from "react";
import SubpageLayout from "@/components/SubpageLayout";
import { Loader2, Key, Monitor, Trash2, Send } from "lucide-react";

export default function LicensePage() {
    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [licenses, setLicenses] = useState<any[] | null>(null);
    const [error, setError] = useState("");

    const handleLookup = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            const res = await fetch(`/api/license/lookup?email=${encodeURIComponent(email)}`);
            const data = await res.json();

            if (res.ok) {
                setLicenses(data);
            } else {
                setError(data.error || "Failed to lookup licenses");
            }
        } catch (err) {
            setError("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    const handleDeactivate = async (activationId: string) => {
        if (!confirm("Are you sure you want to deactivate this device?")) return;

        try {
            const res = await fetch("/api/license/lookup", {
                method: "DELETE",
                body: JSON.stringify({ activationId }),
                headers: { "Content-Type": "application/json" }
            });

            if (res.ok) {
                // Refresh data
                setLicenses(prev => prev?.map(lic => ({
                    ...lic,
                    activations: lic.activations.filter((a: any) => a.id !== activationId)
                })) || null);
            }
        } catch (err) {
            alert("Failed to deactivate device.");
        }
    };

    return (
        <SubpageLayout
            title="Manage your license"
            subtitle="Look up your license keys and manage your device activations."
        >
            <div className="space-y-12">
                {/* Lookup Form */}
                <section>
                    <h2 className="flex items-center gap-2 mb-4">
                        <Send className="w-6 h-6" />
                        Lookup License
                    </h2>
                    <p>Enter your email address to find all your license keys and manage activations.</p>

                    <form onSubmit={handleLookup} className="mt-6 flex gap-3 max-w-md">
                        <input
                            type="email"
                            placeholder="your@email.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            className="bg-background border border-border/20 rounded-xl px-4 py-3 flex-1 focus:outline-none focus:ring-2 focus:ring-accent/50 transition-all"
                        />
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-foreground text-background px-6 py-3 rounded-xl font-medium hover:opacity-90 transition-opacity disabled:opacity-50 flex items-center gap-2"
                        >
                            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : "Lookup"}
                        </button>
                    </form>
                    {error && <p className="text-red-500 mt-4">{error}</p>}
                </section>

                {/* Results Section */}
                {licenses && (
                    <section className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        {licenses.length === 0 ? (
                            <p className="text-foreground/40 italic">No licenses found for this email.</p>
                        ) : (
                            licenses.map((license) => (
                                <div key={license.id} className="bg-background/50 border border-border/10 rounded-2xl p-6 md:p-8 space-y-6">
                                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                                        <div className="flex items-center gap-3">
                                            <div className="p-3 bg-accent/10 rounded-xl text-accent">
                                                <Key className="w-6 h-6" />
                                            </div>
                                            <div>
                                                <h3 className="text-xl font-bold font-mono">
                                                    {license.key}
                                                </h3>
                                                <p className="text-foreground/40 text-sm">
                                                    Purchased via {license.provider} on {new Date(license.created_at).toLocaleDateString()}
                                                </p>
                                            </div>
                                        </div>
                                        <span className={`px-4 py-1.2 rounded-full text-sm font-medium ${license.status === 'active' ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'
                                            }`}>
                                            {license.status.toUpperCase()}
                                        </span>
                                    </div>

                                    <div className="space-y-4">
                                        <h4 className="font-semibold text-lg flex items-center gap-2">
                                            <Monitor className="w-5 h-5" />
                                            Activations ({license.activations.length}/3)
                                        </h4>
                                        {license.activations.length === 0 ? (
                                            <p className="text-foreground/40 text-sm italic">No devices activated yet.</p>
                                        ) : (
                                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                                {license.activations.map((activation: any) => (
                                                    <div key={activation.id} className="bg-background border border-border/10 rounded-xl p-4 flex items-center justify-between group">
                                                        <div className="overflow-hidden">
                                                            <p className="font-medium truncate">{activation.machine_name}</p>
                                                            <p className="text-xs text-foreground/30 truncate">{activation.machine_id}</p>
                                                        </div>
                                                        <button
                                                            onClick={() => handleDeactivate(activation.id)}
                                                            className="text-foreground/20 hover:text-red-500 transition-colors p-2"
                                                            title="Deactivate device"
                                                        >
                                                            <Trash2 className="w-4 h-4" />
                                                        </button>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            ))
                        )}
                    </section>
                )}

                <section className="pt-12 border-t border-border/10">
                    <h2 className="mb-4">Transfer License</h2>
                    <p className="text-foreground/60 leading-relaxed">
                        Moving to a new Mac? You can have up to 3 active devices per license.
                        If you've reached your limit, simply deactivate an old device above
                        before activating the app on your new one.
                    </p>
                </section>
            </div>
        </SubpageLayout>
    );
}
