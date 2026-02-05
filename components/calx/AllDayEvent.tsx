"use client";

interface AllDayEventProps {
    title: string;
    calendarColor: string;
    isPassed?: boolean;
    onClick?: () => void;
}

export default function AllDayEvent({
    title,
    calendarColor,
    isPassed,
    onClick,
}: AllDayEventProps) {
    return (
        <button
            onClick={onClick}
            className={`
        w-full flex items-center gap-2 px-3 py-1.5 rounded-md transition-all
        bg-white/[0.03] hover:bg-white/[0.06]
        ${isPassed ? "opacity-40" : ""}
      `}
        >
            <span
                className="text-[7px] font-black px-1.5 py-0.5 rounded"
                style={{
                    backgroundColor: `${calendarColor}20`,
                    color: calendarColor,
                }}
            >
                ALL DAY
            </span>
            <span className="text-sm font-medium truncate">{title}</span>
        </button>
    );
}
