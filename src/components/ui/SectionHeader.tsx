"use client";

import { cn } from "@/lib/utils";

interface SectionHeaderProps {
    title: string;
    subtitle?: string;
    className?: string;
    gradient?: string;
}

export const SectionHeader = ({ title, subtitle, className }: SectionHeaderProps) => {
    return (
        <div className={cn("text-center mb-12", className)}>
            <h2 className="text-3xl md:text-5xl font-extrabold text-slate-100 mb-3 tracking-tight">
                {title}
            </h2>
            {subtitle && (
                <p className="text-slate-500 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
                    {subtitle}
                </p>
            )}
        </div>
    );
};
