"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Send, CheckCircle2, Loader2 } from "lucide-react";

export default function FeedbackForm() {
    const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const response = await fetch("/api/feedback", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            });

            if (!response.ok) throw new Error("Failed to submit feedback");

            setStatus("success");
            setFormData({ name: "", email: "", message: "" });
        } catch (error) {
            console.error("Feedback error:", error);
            setStatus("idle");
            alert("Something went wrong. Please try again.");
        } finally {
            setTimeout(() => {
                if (status === "success") setStatus("idle");
            }, 3000);
        }
    };

    return (
        <section className="mt-20 pt-20 border-t border-border/10">
            <div className="max-w-2xl">
                <h2 className="text-3xl font-bold text-foreground tracking-tight mb-2">
                    Submit a Feature Request
                </h2>
                <p className="text-foreground/40 text-lg mb-8 leading-relaxed">
                    Help us shape the future of Dai. We read every single request.
                </p>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <input
                            required
                            type="text"
                            placeholder="Your Name"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            className="w-full px-5 py-4 rounded-2xl bg-foreground/[0.03] border border-border/10 focus:border-accent/30 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all text-foreground placeholder:text-foreground/20"
                        />
                        <input
                            required
                            type="email"
                            placeholder="Email Address"
                            value={formData.email}
                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            className="w-full px-5 py-4 rounded-2xl bg-foreground/[0.03] border border-border/10 focus:border-accent/30 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all text-foreground placeholder:text-foreground/20"
                        />
                    </div>
                    <textarea
                        required
                        rows={4}
                        placeholder="Tell us what you'd like to see in Dai..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full px-5 py-4 rounded-2xl bg-foreground/[0.03] border border-border/10 focus:border-accent/30 focus:outline-none focus:ring-1 focus:ring-accent/30 transition-all text-foreground placeholder:text-foreground/20 resize-none"
                    />

                    <button
                        disabled={status !== "idle"}
                        type="submit"
                        className="relative w-full md:w-auto px-8 py-4 bg-foreground text-background font-bold rounded-2xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:hover:scale-100 flex items-center justify-center gap-2 group overflow-hidden"
                    >
                        <AnimatePresence mode="wait">
                            {status === "loading" ? (
                                <motion.div
                                    key="loading"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex items-center gap-2"
                                >
                                    <Loader2 className="w-5 h-5 animate-spin" />
                                    <span>Sending...</span>
                                </motion.div>
                            ) : status === "success" ? (
                                <motion.div
                                    key="success"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex items-center gap-2 text-green-500"
                                >
                                    <CheckCircle2 className="w-5 h-5" />
                                    <span>Thank you!</span>
                                </motion.div>
                            ) : (
                                <motion.div
                                    key="idle"
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -10 }}
                                    className="flex items-center gap-2"
                                >
                                    <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                    <span>Submit Request</span>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </button>
                </form>
            </div>
        </section>
    );
}
