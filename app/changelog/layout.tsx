"use client";

import SubpageLayout from "@/components/SubpageLayout";
import { ReactNode } from "react";

export default function ChangelogLayout({ children }: { children: ReactNode }) {
    return (
        <SubpageLayout title="Changelog" subtitle="Keep up with the latest updates and improvements.">
            <div className="space-y-16">
                {children}
            </div>
        </SubpageLayout>
    );
}
