"use client";

import AppHeader from "./AppHeader";
import TimeZonesBar from "./TimeZonesBar";
import EventsList from "./EventsList";
import ProgressBar from "./ProgressBar";
import Calendar from "./Calendar";
import TrialBanner from "./TrialBanner";

export default function CalxApp() {
    return (
        <div className="w-[320px] h-[650px] bg-[#0a0a0a] rounded-xl border border-[#1a1a1a] overflow-hidden flex flex-col shadow-2xl">
            {/* App Header */}
            <AppHeader />

            {/* Time Zones Bar */}
            <TimeZonesBar />

            {/* Events List */}
            <EventsList />

            {/* Progress Bar */}
            <ProgressBar />

            {/* Calendar */}
            <Calendar />

            {/* Trial Banner */}
            <TrialBanner daysRemaining={5} />
        </div>
    );
}
