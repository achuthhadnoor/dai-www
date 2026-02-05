"use client";

import { useState, useEffect, useMemo } from "react";

type ProgressMode = "Y" | "M" | "T";

function getProgress(mode: ProgressMode): number {
    const now = new Date();

    switch (mode) {
        case "Y": {
            const startOfYear = new Date(now.getFullYear(), 0, 1);
            const endOfYear = new Date(now.getFullYear() + 1, 0, 1);
            const elapsed = now.getTime() - startOfYear.getTime();
            const total = endOfYear.getTime() - startOfYear.getTime();
            return (elapsed / total) * 100;
        }
        case "M": {
            const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
            const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 1);
            const elapsed = now.getTime() - startOfMonth.getTime();
            const total = endOfMonth.getTime() - startOfMonth.getTime();
            return (elapsed / total) * 100;
        }
        case "T": {
            const startOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate());
            const endOfDay = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1);
            const elapsed = now.getTime() - startOfDay.getTime();
            const total = endOfDay.getTime() - startOfDay.getTime();
            return (elapsed / total) * 100;
        }
    }
}

export default function ProgressBar() {
    const [mode, setMode] = useState<ProgressMode>("Y");
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        const updateProgress = () => setProgress(getProgress(mode));
        updateProgress();
        const interval = setInterval(updateProgress, 60000); // Update every minute
        return () => clearInterval(interval);
    }, [mode]);

    const label = useMemo(() => {
        switch (mode) {
            case "Y": return `${progress.toFixed(1)}% of ${new Date().getFullYear()}`;
            case "M": {
                const monthName = new Date().toLocaleDateString("en-US", { month: "long" });
                return `${progress.toFixed(1)}% of ${monthName}`;
            }
            case "T": return `${progress.toFixed(1)}% of Today`;
        }
    }, [mode, progress]);

    return (
        <div className="px-3 py-2">
            <div className="flex items-center gap-2">
                {/* Mode Toggle */}
                <div className="flex bg-white/[0.04] rounded-md p-0.5">
                    {(["Y", "M", "T"] as ProgressMode[]).map((m) => (
                        <button
                            key={m}
                            onClick={() => setMode(m)}
                            className={`
                px-2 py-0.5 text-[10px] font-bold rounded transition-colors
                ${mode === m
                                    ? "bg-accent text-white"
                                    : "text-[#666] hover:text-white"
                                }
              `}
                        >
                            {m}
                        </button>
                    ))}
                </div>

                {/* Progress Bar */}
                <div className="flex-1 h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                    <div
                        className="h-full rounded-full bg-gradient-to-r from-accent to-accent/80 transition-all duration-500"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                {/* Label */}
                <span className="text-[10px] font-bold text-[#888] tabular-nums min-w-[90px] text-right">
                    {label}
                </span>
            </div>
        </div>
    );
}
