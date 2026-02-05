"use client";

import SubpageLayout from "@/components/SubpageLayout";
import { ReactNode } from "react";

export default function InfoLayout({ children }: { children: ReactNode }) {
    // We use SubpageLayout but the children will be the MDX content
    // We can't easily pass title/subtitle here because MDX might have frontmatter or its own H1
    // For now, let's just wrap it in a simple container that uses the SubpageLayout style
    return (
        <SubpageLayout title="Information" subtitle="Legal and policy details.">
            {children}
        </SubpageLayout>
    );
}
