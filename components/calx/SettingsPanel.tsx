"use client";

import { useState } from "react";
import {
    Settings,
    Menu,
    Paintbrush,
    User,
    Key,
    Info,
} from "lucide-react";

type SettingsTab = "General" | "MenuBar" | "Display" | "Accounts" | "License" | "About";

const tabs: { id: SettingsTab; label: string; icon: React.ReactNode }[] = [
    { id: "General", label: "General", icon: <Settings size={14} /> },
    { id: "MenuBar", label: "Menu Bar", icon: <Menu size={14} /> },
    { id: "Display", label: "Display", icon: <Paintbrush size={14} /> },
    { id: "Accounts", label: "Accounts", icon: <User size={14} /> },
    { id: "License", label: "License", icon: <Key size={14} /> },
    { id: "About", label: "About", icon: <Info size={14} /> },
];

// Accent color presets
const colorPresets = ["#FF4500", "#FF6B6B", "#4ECDC4", "#45B7D1", "#9B59B6", "#F39C12"];

export default function SettingsPanel() {
    const [activeTab, setActiveTab] = useState<SettingsTab>("Display");
    const [accentColor, setAccentColor] = useState("#FF4500");

    return (
        <div className="w-[580px] h-[400px] bg-[#0a0a0a] rounded-xl border border-[#1a1a1a] overflow-hidden flex shadow-2xl">
            {/* Sidebar */}
            <div className="w-[140px] bg-[#0d0d0d] border-r border-[#1a1a1a] p-2 flex flex-col">
                {tabs.map((tab) => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`
              flex items-center gap-2 px-3 py-2 rounded-lg text-left transition-all text-xs font-semibold
              ${activeTab === tab.id
                                ? "bg-white/[0.08] text-white"
                                : "text-[#888] hover:text-white hover:bg-white/[0.04]"
                            }
            `}
                    >
                        <span
                            className={`transition-colors ${activeTab === tab.id ? "text-accent" : ""
                                }`}
                            style={activeTab === tab.id ? { color: accentColor } : {}}
                        >
                            {tab.icon}
                        </span>
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Content */}
            <div className="flex-1 p-4 overflow-y-auto">
                {activeTab === "General" && <GeneralContent />}
                {activeTab === "MenuBar" && <MenuBarContent />}
                {activeTab === "Display" && <DisplayContent accentColor={accentColor} onColorChange={setAccentColor} />}
                {activeTab === "Accounts" && <AccountsContent accentColor={accentColor} />}
                {activeTab === "License" && <LicenseContent accentColor={accentColor} />}
                {activeTab === "About" && <AboutContent />}
            </div>
        </div>
    );
}

// --- Tab Content Components ---

function GeneralContent() {
    return (
        <div className="space-y-4">
            <SectionTitle>Startup</SectionTitle>
            <SettingsRow label="Launch at Login">
                <Toggle defaultChecked />
            </SettingsRow>
            <SettingsRow label="Check for Updates">
                <Toggle defaultChecked />
            </SettingsRow>

            <SectionTitle>Calendar</SectionTitle>
            <SettingsRow label="Calendar Access">
                <span className="text-[10px] font-bold text-green-500 px-2 py-1 bg-green-500/10 rounded">
                    GRANTED
                </span>
            </SettingsRow>
        </div>
    );
}

function MenuBarContent() {
    const [format, setFormat] = useState("EEE d MMM h:mma");

    return (
        <div className="space-y-4">
            <SectionTitle>Date Format</SectionTitle>
            <select
                value={format}
                onChange={(e) => setFormat(e.target.value)}
                className="w-full px-3 py-2 rounded-lg bg-white/[0.04] border border-[#262626] text-sm focus:outline-none focus:border-accent"
            >
                <option value="EEE d MMM h:mma">Tue 3 Feb 10:47PM</option>
                <option value="EEE, MMM d">Tue, Feb 3</option>
                <option value="h:mma">10:47PM</option>
                <option value="HH:mm">22:47</option>
            </select>

            <SectionTitle>Time Format</SectionTitle>
            <div className="flex gap-2">
                <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-accent text-white">
                    12-hour
                </button>
                <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-white/[0.04] text-[#888]">
                    24-hour
                </button>
            </div>
        </div>
    );
}

function DisplayContent({
    accentColor,
    onColorChange,
}: {
    accentColor: string;
    onColorChange: (color: string) => void;
}) {
    return (
        <div className="space-y-4">
            <SectionTitle>Accent Color</SectionTitle>
            <div className="flex gap-3 flex-wrap">
                {colorPresets.map((color) => (
                    <button
                        key={color}
                        onClick={() => onColorChange(color)}
                        className={`
              w-7 h-7 rounded-full transition-all
              ${accentColor === color ? "ring-2 ring-white ring-offset-2 ring-offset-[#0a0a0a]" : ""}
            `}
                        style={{ backgroundColor: color }}
                    />
                ))}
            </div>

            <SectionTitle>Appearance</SectionTitle>
            <div className="flex gap-2">
                <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-white/[0.04] text-[#888]">
                    System
                </button>
                <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-white/[0.04] text-[#888]">
                    Light
                </button>
                <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-accent text-white" style={{ backgroundColor: accentColor }}>
                    Dark
                </button>
            </div>

            <SectionTitle>Calendar Density</SectionTitle>
            <div className="flex gap-2">
                <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-white/[0.04] text-[#888]">
                    Compact
                </button>
                <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-accent text-white" style={{ backgroundColor: accentColor }}>
                    Cozy
                </button>
                <button className="flex-1 py-2 text-xs font-bold rounded-lg bg-white/[0.04] text-[#888]">
                    Airy
                </button>
            </div>
        </div>
    );
}

function AccountsContent({ accentColor }: { accentColor: string }) {
    const calendars = [
        { name: "Personal", color: "#4ECDC4", enabled: true },
        { name: "Work", color: "#45B7D1", enabled: true },
        { name: "Family", color: "#FF6B6B", enabled: false },
    ];

    return (
        <div className="space-y-4">
            <SectionTitle>Enabled Calendars</SectionTitle>
            <div className="space-y-2">
                {calendars.map((cal) => (
                    <div key={cal.name} className="flex items-center justify-between px-3 py-2 rounded-lg bg-white/[0.03]">
                        <div className="flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: cal.color }} />
                            <span className="text-sm">{cal.name}</span>
                        </div>
                        <Toggle defaultChecked={cal.enabled} accentColor={accentColor} />
                    </div>
                ))}
            </div>
        </div>
    );
}

function LicenseContent({ accentColor }: { accentColor: string }) {
    return (
        <div className="space-y-4">
            <SectionTitle>Trial Status</SectionTitle>
            <div className="p-4 rounded-xl bg-white/[0.03] border border-[#262626] text-center">
                <p className="text-2xl font-bold mb-1" style={{ color: accentColor }}>5 days</p>
                <p className="text-xs text-[#888]">remaining in your trial</p>
            </div>

            <SectionTitle>Activate License</SectionTitle>
            <div className="flex gap-2">
                <input
                    type="text"
                    placeholder="Enter license key..."
                    className="flex-1 px-3 py-2 rounded-lg bg-white/[0.04] border border-[#262626] text-sm focus:outline-none focus:border-accent"
                />
                <button
                    className="px-4 py-2 rounded-lg text-sm font-bold text-white"
                    style={{ backgroundColor: accentColor }}
                >
                    Activate
                </button>
            </div>
        </div>
    );
}

function AboutContent() {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center">
            <div className="text-4xl mb-3">📅</div>
            <h2 className="text-2xl font-light tracking-tight mb-1">Dai</h2>
            <p className="text-sm text-[#888] mb-4">A tiny, beautiful calendar</p>
            <span className="text-[10px] font-bold text-[#666] px-3 py-1 bg-white/[0.04] rounded-full">
                v1.2.1
            </span>
        </div>
    );
}

// --- Utility Components ---

function SectionTitle({ children }: { children: React.ReactNode }) {
    return (
        <h3 className="text-[11px] font-bold text-[#666] uppercase tracking-wider mb-2">
            {children}
        </h3>
    );
}

function SettingsRow({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div className="flex items-center justify-between py-1">
            <span className="text-sm">{label}</span>
            {children}
        </div>
    );
}

function Toggle({ defaultChecked = false, accentColor = "#FF4500" }: { defaultChecked?: boolean; accentColor?: string }) {
    const [checked, setChecked] = useState(defaultChecked);

    return (
        <button
            onClick={() => setChecked(!checked)}
            className={`
        w-9 h-5 rounded-full transition-colors relative
        ${checked ? "" : "bg-[#333]"}
      `}
            style={checked ? { backgroundColor: accentColor } : {}}
        >
            <span
                className={`
          absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform
          ${checked ? "translate-x-4" : "translate-x-0.5"}
        `}
            />
        </button>
    );
}
