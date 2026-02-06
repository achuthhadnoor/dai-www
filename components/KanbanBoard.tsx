"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Circle, Clock } from "lucide-react";

interface StatusItem {
    id: string;
    title: string;
    description: string;
    status: 'backlog' | 'in-progress' | 'done';
}

const roadmapData: StatusItem[] = [
    {
        id: "1",
        title: "iCloud Sync parity",
        description: "Real-time updates across all your devices using native iCloud sync.",
        status: 'in-progress',
    },
    {
        id: "2",
        title: "Advanced NLP",
        description: "Create events even faster with smarter text recognition and quick-actions.",
        status: 'in-progress',
    },
    {
        id: "3",
        title: "Custom Icon Packs",
        description: "Personalize the Menu Bar icon to match your desktop aesthetic.",
        status: 'backlog',
    },
    {
        id: "4",
        title: "Focus Filter integration",
        description: "Automatically hide specific calendars during macOS Focus modes.",
        status: 'backlog',
    },
    {
        id: "5",
        title: "Bento Features Redesign",
        description: "High-end, dynamic feature showcase with dual-view toggle.",
        status: 'done',
    },
    {
        id: "6",
        title: "Polar.sh Integration",
        description: "Native license distribution and developer-first checkout flow.",
        status: 'done',
    },
];

const columns = [
    { id: 'backlog', title: 'Backlog', icon: Circle, color: 'text-foreground/40' },
    { id: 'in-progress', title: 'In Progress', icon: Clock, color: 'text-accent' },
    { id: 'done', title: 'Done', icon: CheckCircle2, color: 'text-green-500' },
];

export default function KanbanBoard() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12 mb-20">
            {columns.map((column) => (
                <div key={column.id} className="flex flex-col space-y-4">
                    <div className="flex items-center gap-2 px-2 pb-2">
                        <column.icon className={`w-4 h-4 ${column.color}`} />
                        <h3 className="text-sm font-bold tracking-wider uppercase text-foreground/50">
                            {column.title}
                        </h3>
                        <span className="ml-auto text-xs font-medium text-foreground/20 bg-foreground/5 px-2 py-0.5 rounded-full">
                            {roadmapData.filter(item => item.status === column.id).length}
                        </span>
                    </div>

                    <div className="flex flex-col gap-3">
                        {roadmapData
                            .filter((item) => item.status === column.id)
                            .map((item, idx) => (
                                <motion.div
                                    key={item.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="p-5 rounded-2xl bg-foreground/[0.02] border border-border/10 hover:border-accent/20 transition-all group backdrop-blur-sm"
                                >
                                    <h4 className="text-base font-bold text-foreground mb-1 group-hover:text-accent transition-colors">
                                        {item.title}
                                    </h4>
                                    <p className="text-sm text-foreground/40 leading-relaxed">
                                        {item.description}
                                    </p>
                                </motion.div>
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}
