"use client";

import { Plus, Settings } from "lucide-react";

interface AppHeaderProps {
    onCreateEvent?: () => void;
    onSettings?: () => void;
}

export default function AppHeader({ onCreateEvent, onSettings }: AppHeaderProps) {
    return (
        <div className="flex items-center justify-between px-4 py-2">
            <button
                onClick={onCreateEvent}
                className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-[#888] hover:text-white"
                aria-label="Create event"
            >
                <Plus size={16} strokeWidth={2.5} />
            </button>

            <span className="text-sm font-medium tracking-tight text-[#888]">Dai</span>

            <button
                onClick={onSettings}
                className="p-1.5 rounded-lg hover:bg-white/5 transition-colors text-[#888] hover:text-white"
                aria-label="Settings"
            >
                <Settings size={16} strokeWidth={2.5} />
            </button>
        </div>
    );
}
