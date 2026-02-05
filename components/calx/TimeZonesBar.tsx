"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useMemo } from "react";

interface TimeZone {
    id: string;
    city: string;
}

const timeZones: TimeZone[] = [
    { id: "America/New_York", city: "New York" },
    { id: "Europe/London", city: "London" },
    { id: "Asia/Tokyo", city: "Tokyo" },
    { id: "Australia/Sydney", city: "Sydney" },
];

function getTimeOfDayIcon(hour: number): { icon: string; color: string } {
    if (hour >= 5 && hour < 12) return { icon: "🌅", color: "text-orange-400" };
    if (hour >= 12 && hour < 17) return { icon: "☀️", color: "text-yellow-400" };
    if (hour >= 17 && hour < 21) return { icon: "🌇", color: "text-orange-400" };
    return { icon: "🌙", color: "text-indigo-400" };
}

function formatTimeInZone(tzId: string, use24Hour: boolean = false): string {
    const now = new Date();
    return now.toLocaleTimeString("en-US", {
        timeZone: tzId,
        hour: "numeric",
        minute: "2-digit",
        hour12: !use24Hour,
    }).trim();
}

function getHourInZone(tzId: string): number {
    const now = new Date();
    return parseInt(
        now.toLocaleString("en-US", { timeZone: tzId, hour: "numeric", hour12: false })
    );
}

export default function TimeZonesBar() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const visibleZones = useMemo(() => {
        return timeZones.slice(currentIndex, currentIndex + 3);
    }, [currentIndex]);

    const canGoLeft = currentIndex > 0;
    const canGoRight = currentIndex < timeZones.length - 3;

    return (
        <div className="flex items-center gap-1 px-2 py-1.5 border-t border-b border-[#1a1a1a]">
            {canGoLeft && (
                <button
                    onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                    className="p-1 text-[#666] hover:text-white transition-colors"
                >
                    <ChevronLeft size={14} />
                </button>
            )}

            <div className="flex-1 flex items-center justify-center gap-3 overflow-hidden">
                {visibleZones.map((tz) => {
                    const hour = getHourInZone(tz.id);
                    const { icon, color } = getTimeOfDayIcon(hour);
                    const time = formatTimeInZone(tz.id);

                    return (
                        <div
                            key={tz.id}
                            className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.05]"
                        >
                            <span className="text-xs">{icon}</span>
                            <span className="text-[10px] font-semibold text-accent">{tz.city}</span>
                            <span className="w-px h-2.5 bg-white/20" />
                            <span className="text-[11px] font-semibold font-mono">{time}</span>
                        </div>
                    );
                })}
            </div>

            {canGoRight && (
                <button
                    onClick={() => setCurrentIndex((i) => Math.min(timeZones.length - 3, i + 1))}
                    className="p-1 text-[#666] hover:text-white transition-colors"
                >
                    <ChevronRight size={14} />
                </button>
            )}
        </div>
    );
}
