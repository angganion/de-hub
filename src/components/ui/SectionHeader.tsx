"use client";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
    gradient?: string; // e.g., 'from-cyan-400 to-blue-500'
}

export const SectionHeader = ({ title, subtitle, className, gradient = "from-cyan-400 to-blue-500" }: SectionHeaderProps) => {
    return (
        <div className={cn("text-center mb-12", className)}>
            <h2 className={cn(
                "text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r mb-3 tracking-tight",
                gradient
            )}>
                {title}
            </h2>
            {subtitle && (
                <p className="text-slate-400 font-mono text-sm md:text-base max-w-2xl mx-auto">
                    {subtitle}
                </p>
            )}
        </div>
    );
};
