"use client";

import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassPanelProps {
    children: ReactNode;
    className?: string;
    accentColor?: string; // e.g., 'border-red-500'
}

export const GlassPanel = ({ children, className, accentColor }: GlassPanelProps) => {
    return (
        <div className={cn(
            "glass-panel p-5 shadow-lg group relative overflow-hidden",
            accentColor,
            className
        )}>
            {children}
        </div>
    );
};
