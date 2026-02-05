"use client";

import SubpageLayout from "@/components/SubpageLayout";
import { ReactNode } from "react";

export default function BlogLayout({ children }: { children: ReactNode }) {
    // Blog posts will also use the SubpageLayout but we might want to differentiate them later
    return (
        <SubpageLayout title="Blog" subtitle="Stories about Dai, productivity, and design.">
            {children}
        </SubpageLayout>
    );
}
