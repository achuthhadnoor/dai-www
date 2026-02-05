"use client";

import { useState } from "react";

const faqs = [
    {
        question: "How do I connect my Google or Outlook calendar?",
        answer:
            "Dai reads from your Mac's built-in Calendar app. Go to System Settings → Internet Accounts → click + → sign in to your account. Your calendars will appear in Dai within seconds.",
    },
    {
        question: "Why can't Dai see my calendar entries?",
        answer:
            "First, grant Dai calendar permission (System Settings → Privacy & Security → Calendars). Second, ensure your account is enabled in macOS (System Settings → Internet Accounts). Finally, check that the specific calendars are toggled on in Dai's Preferences.",
    },
    {
        question: "Does it support Zoom, Meet, and Teams?",
        answer:
            "Yes! Dai automatically detects video call links from your event invites. When a meeting is upcoming, a 📹 video icon appears in your agenda and the 'Meeting Pill' allows you to join with a single click.",
    },
    {
        question: "What are High-Impact Reminders?",
        answer:
            "For critical meetings, Dai can show a full-screen alert with animated gradients and a large countdown. You can join the call or snooze the reminder directly from this immersive screen.",
    },
    {
        question: "Is my calendar data private?",
        answer:
            "Absolutely. Dai is a privacy-first application. Your calendar data stays locally on your Mac and is never sent to any external servers or tracking services.",
    },
];

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    return (
        <section id="faq" className="py-24 px-6 bg-[#0d0d0d]">
            <div className="max-w-2xl mx-auto">
                <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
                    Questions?
                </h2>

                <div className="space-y-3">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="border border-[#262626] rounded-xl overflow-hidden"
                        >
                            <button
                                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                                className="w-full px-6 py-4 text-left flex items-center justify-between hover:bg-[#141414] transition-colors"
                            >
                                <span className="font-medium">{faq.question}</span>
                                <span className="text-[#888] text-xl">
                                    {openIndex === index ? "−" : "+"}
                                </span>
                            </button>
                            {openIndex === index && (
                                <div className="px-6 pb-4 text-[#888]">{faq.answer}</div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
