"use client";

import { Video, ChevronRight } from "lucide-react";

export interface CalendarEvent {
    id: string;
    title: string;
    startTime: string;
    endTime: string;
    isAllDay: boolean;
    calendarColor: string;
    isNow?: boolean;
    isPassed?: boolean;
    hasMeetingUrl?: boolean;
    status?: string;
}

interface EventRowProps {
    event: CalendarEvent;
    onClick?: () => void;
}

export default function EventRow({ event, onClick }: EventRowProps) {
    const timeString = `${event.startTime} - ${event.endTime}`;

    return (
        <button
            onClick={onClick}
            className={`
        w-full flex items-center gap-3 px-3 py-2 rounded-lg transition-all
        hover:bg-white/[0.04] group
        ${event.isNow ? "bg-accent/[0.04] border border-accent/10" : ""}
        ${event.isPassed ? "opacity-40" : ""}
      `}
        >
            {/* Color bar */}
            <div
                className="w-[3px] h-10 rounded-full"
                style={{ backgroundColor: event.calendarColor }}
            />

            {/* Time + Title */}
            <div className="flex-1 text-left">
                <p
                    className={`text-xs font-semibold font-mono ${event.isNow ? "text-accent" : "text-[#888]"
                        }`}
                >
                    {timeString}
                </p>
                <p className="text-sm font-medium truncate">{event.title}</p>
            </div>

            {/* Meeting icon */}
            {event.hasMeetingUrl && (
                <Video size={14} className="text-accent" />
            )}

            {/* Status */}
            {event.status && (
                <span className="text-[8px] font-medium text-accent uppercase">
                    {event.status}
                </span>
            )}

            <ChevronRight size={12} className="text-[#666] group-hover:text-[#888]" />
        </button>
    );
}
