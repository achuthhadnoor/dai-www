"use client";

import { useState, useMemo } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const DAYS_SHORT = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

interface CalendarProps {
    selectedDate?: Date;
    onSelectDate?: (date: Date) => void;
}

export default function Calendar({ selectedDate, onSelectDate }: CalendarProps) {
    const [currentMonth, setCurrentMonth] = useState(new Date());
    const [selected, setSelected] = useState(selectedDate || new Date());
    const [isExpanded, setIsExpanded] = useState(true);

    const today = useMemo(() => new Date(), []);

    const calendarDays = useMemo(() => {
        const year = currentMonth.getFullYear();
        const month = currentMonth.getMonth();

        // First day of month
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);

        const days: (Date | null)[] = [];

        // Padding for first week
        for (let i = 0; i < firstDay.getDay(); i++) {
            days.push(null);
        }

        // Days of month
        for (let d = 1; d <= lastDay.getDate(); d++) {
            days.push(new Date(year, month, d));
        }

        return days;
    }, [currentMonth]);

    const weekDays = useMemo(() => {
        if (!isExpanded) {
            // Show only current week
            const weekStart = new Date(selected);
            weekStart.setDate(weekStart.getDate() - weekStart.getDay());

            const week: Date[] = [];
            for (let i = 0; i < 7; i++) {
                const d = new Date(weekStart);
                d.setDate(d.getDate() + i);
                week.push(d);
            }
            return week;
        }
        return null;
    }, [selected, isExpanded]);

    const isToday = (date: Date) =>
        date.getDate() === today.getDate() &&
        date.getMonth() === today.getMonth() &&
        date.getFullYear() === today.getFullYear();

    const isSelected = (date: Date) =>
        date.getDate() === selected.getDate() &&
        date.getMonth() === selected.getMonth() &&
        date.getFullYear() === selected.getFullYear();

    const handleSelect = (date: Date) => {
        setSelected(date);
        onSelectDate?.(date);
    };

    const prevMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() - 1, 1));
    };

    const nextMonth = () => {
        setCurrentMonth(new Date(currentMonth.getFullYear(), currentMonth.getMonth() + 1, 1));
    };

    const goToToday = () => {
        setCurrentMonth(new Date());
        setSelected(new Date());
    };

    const monthYearLabel = currentMonth.toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
    });

    const daysToRender = isExpanded ? calendarDays : weekDays || [];

    return (
        <div className="p-3">
            {/* Header */}
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <button
                        onClick={goToToday}
                        className="text-[10px] font-bold text-accent px-2 py-1 rounded-md bg-accent/10 hover:bg-accent/20 transition-colors"
                    >
                        Today
                    </button>
                    <button onClick={() => setIsExpanded(!isExpanded)} className="text-[#666] hover:text-white transition-colors">
                        <span className="text-[10px] font-bold">{isExpanded ? "Week" : "Month"}</span>
                    </button>
                </div>

                <div className="flex items-center gap-1">
                    <button onClick={prevMonth} className="p-1 text-[#666] hover:text-white transition-colors">
                        <ChevronLeft size={14} />
                    </button>
                    <span className="text-xs font-semibold min-w-[110px] text-center">{monthYearLabel}</span>
                    <button onClick={nextMonth} className="p-1 text-[#666] hover:text-white transition-colors">
                        <ChevronRight size={14} />
                    </button>
                </div>
            </div>

            {/* Day labels */}
            <div className="grid grid-cols-7 gap-1 mb-1">
                {DAYS_SHORT.map((day) => (
                    <div key={day} className="text-[9px] font-bold text-[#666] text-center py-1">
                        {day}
                    </div>
                ))}
            </div>

            {/* Calendar grid */}
            <div className="grid grid-cols-7 gap-1">
                {daysToRender.map((day, idx) => {
                    if (!day) {
                        return <div key={`empty-${idx}`} className="h-7" />;
                    }

                    const dayIsToday = isToday(day);
                    const dayIsSelected = isSelected(day);
                    const isWeekend = day.getDay() === 0 || day.getDay() === 6;

                    return (
                        <button
                            key={day.toISOString()}
                            onClick={() => handleSelect(day)}
                            className={`
                h-7 rounded-md text-xs font-medium transition-all
                ${dayIsSelected
                                    ? "bg-accent text-white"
                                    : dayIsToday
                                        ? "text-accent border border-accent/30"
                                        : isWeekend
                                            ? "text-[#555] hover:bg-white/[0.04]"
                                            : "text-white hover:bg-white/[0.04]"
                                }
              `}
                        >
                            {day.getDate()}
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
