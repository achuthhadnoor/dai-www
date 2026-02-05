"use client";

import EventRow, { CalendarEvent } from "./EventRow";
import AllDayEvent from "./AllDayEvent";

interface EventGroup {
    date: string;
    isToday: boolean;
    events: CalendarEvent[];
}

// Mock data
const mockEvents: EventGroup[] = [
    {
        date: "Today",
        isToday: true,
        events: [
            { id: "1", title: "National Holiday", startTime: "", endTime: "", isAllDay: true, calendarColor: "#FF6B6B" },
            { id: "2", title: "Team Standup", startTime: "9:00AM", endTime: "9:30AM", isAllDay: false, calendarColor: "#4ECDC4", isPassed: true },
            { id: "3", title: "Product Design Sync", startTime: "11:00AM", endTime: "12:00PM", isAllDay: false, calendarColor: "#45B7D1", isNow: true, hasMeetingUrl: true, status: "NOW" },
            { id: "4", title: "Lunch with Alex", startTime: "1:00PM", endTime: "2:00PM", isAllDay: false, calendarColor: "#96CEB4" },
            { id: "5", title: "Sprint Planning", startTime: "3:00PM", endTime: "4:00PM", isAllDay: false, calendarColor: "#FFEAA7", hasMeetingUrl: true },
        ],
    },
    {
        date: "Tuesday, February 4",
        isToday: false,
        events: [
            { id: "6", title: "Morning Yoga", startTime: "7:00AM", endTime: "8:00AM", isAllDay: false, calendarColor: "#DDA0DD" },
            { id: "7", title: "Client Call", startTime: "10:00AM", endTime: "11:00AM", isAllDay: false, calendarColor: "#45B7D1", hasMeetingUrl: true },
            { id: "8", title: "Code Review", startTime: "2:00PM", endTime: "3:00PM", isAllDay: false, calendarColor: "#4ECDC4" },
        ],
    },
];

export default function EventsList() {
    return (
        <div className="flex-1 overflow-y-auto">
            {mockEvents.map((group) => (
                <div key={group.date}>
                    {/* Section Header */}
                    <div className="sticky top-0 bg-[#0a0a0a] px-4 pt-4 pb-2 z-10">
                        <h3
                            className={`text-[11px] font-bold tracking-wide ${group.isToday ? "text-accent" : "text-[#888]"
                                }`}
                        >
                            {group.date}
                        </h3>
                    </div>

                    {/* Events */}
                    <div className="px-2 space-y-1">
                        {/* All-day events first */}
                        {group.events
                            .filter((e) => e.isAllDay)
                            .map((event) => (
                                <AllDayEvent
                                    key={event.id}
                                    title={event.title}
                                    calendarColor={event.calendarColor}
                                />
                            ))}

                        {/* Timed events */}
                        {group.events
                            .filter((e) => !e.isAllDay)
                            .map((event) => (
                                <EventRow key={event.id} event={event} />
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
