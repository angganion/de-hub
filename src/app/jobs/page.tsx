"use client";

import { useState } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    ExternalLink, Search, MapPin, Building2, Clock,
    TrendingUp, Briefcase, Globe, Filter
} from "lucide-react";

interface JobBoard {
    id: string;
    name: string;
    region: string;
    url: string;
    description: string;
    color: string;
    icon: string;
}

interface JobSearchTip {
    title: string;
    tips: string[];
}

const JOB_BOARDS: JobBoard[] = [
    {
        id: "jobstreet-id",
        name: "JobStreet Indonesia",
        region: "🇮🇩 Indonesia",
        url: "https://id.jobstreet.com/data-engineer-jobs?daterange=1",
        description: "Browse the latest Data Engineer openings across Indonesia — posted within the last 24 hours. Major hubs: Jakarta, Bandung, Surabaya.",
        color: "border-blue-500/30 bg-blue-500/5",
        icon: "🔵",
    },
    {
        id: "linkedin-global",
        name: "LinkedIn Jobs",
        region: "🌐 Global",
        url: "https://www.linkedin.com/jobs/search/?f_TPR=r86400&keywords=data%20engineer&origin=JOB_SEARCH_PAGE_JOB_FILTER",
        description: "Data Engineer roles posted in the last 24 hours on LinkedIn. Filter by location, experience level, remote/on-site, and company size.",
        color: "border-sky-500/30 bg-sky-500/5",
        icon: "🔷",
    },
    {
        id: "linkedin-id",
        name: "LinkedIn Indonesia",
        region: "🇮🇩 Indonesia",
        url: "https://www.linkedin.com/jobs/search/?f_TPR=r86400&keywords=data%20engineer&location=Indonesia&origin=JOB_SEARCH_PAGE_JOB_FILTER",
        description: "Data Engineer positions specifically in Indonesia via LinkedIn — great for multinational companies hiring locally.",
        color: "border-sky-500/30 bg-sky-500/5",
        icon: "🔷",
    },
    {
        id: "jobstreet-sg",
        name: "JobStreet Singapore",
        region: "🇸🇬 Singapore",
        url: "https://www.jobstreet.com.sg/data-engineer-jobs?daterange=1",
        description: "Data Engineer openings in Singapore — one of Asia's top tech hubs with competitive salaries and a vibrant data scene.",
        color: "border-blue-500/30 bg-blue-500/5",
        icon: "🔵",
    },
    {
        id: "indeed-us",
        name: "Indeed US",
        region: "🇺🇸 United States",
        url: "https://www.indeed.com/jobs?q=data+engineer&fromage=1",
        description: "Browse US-based Data Engineer roles, including remote positions. Largest job board in the US market.",
        color: "border-purple-500/30 bg-purple-500/5",
        icon: "🟣",
    },
    {
        id: "glassdoor",
        name: "Glassdoor",
        region: "🌐 Global",
        url: "https://www.glassdoor.com/Job/data-engineer-jobs-SRCH_KO0,13.htm?fromAge=1",
        description: "Data Engineer jobs with company reviews, salary data, and interview experiences — invaluable for preparation.",
        color: "border-green-500/30 bg-green-500/5",
        icon: "🟢",
    },
    {
        id: "wellfound",
        name: "Wellfound (AngelList)",
        region: "🌐 Startups",
        url: "https://wellfound.com/jobs?role=Data%20Engineer",
        description: "Data Engineer roles at startups and scale-ups. Often includes equity, remote options, and direct founder contact.",
        color: "border-orange-500/30 bg-orange-500/5",
        icon: "🟠",
    },
    {
        id: "remotive",
        name: "Remotive",
        region: "🌍 Remote",
        url: "https://remotive.com/remote-jobs/data",
        description: "Fully remote data engineering positions from companies worldwide. Perfect for remote-first job seekers.",
        color: "border-teal-500/30 bg-teal-500/5",
        icon: "🌍",
    },
];

const SEARCH_TIPS: JobSearchTip[] = [
    {
        title: "🔍 Search Keywords That Work",
        tips: [
            "\"Data Engineer\" — most direct, highest volume",
            "\"Analytics Engineer\" — dbt/SQL focused, growing demand",
            "\"Platform Engineer Data\" — infrastructure-heavy roles",
            "\"ML Engineer\" or \"MLOps\" — if you lean towards ML pipelines",
            "\"Streaming Engineer\" — Kafka/Flink specialists",
            "\"Data Engineer + [tool]\" (e.g., \"Data Engineer Spark\") — role + skill targeting",
        ]
    },
    {
        title: "🇮🇩 Tips for Indonesia Market",
        tips: [
            "Most DE roles are in Jakarta (Jabodetabek area) — use location filter wisely",
            "Tokopedia, GoTo, Traveloka, Bukalapak, Shopee, Tiket.com are top DE employers",
            "Unicorn/decacorn startups often list on LinkedIn + JobStreet simultaneously",
            "Salary ranges: Junior IDR 8-15M/mo, Mid IDR 15-25M/mo, Senior IDR 25-50M/mo",
            "Remote DE roles from US/SG companies are increasingly available to ID-based engineers",
            "Bahasa Indonesia job titles: \"Data Engineer\", \"Insinyur Data\", \"ETL Developer\"",
        ]
    },
    {
        title: "📋 Resume Tips for DE Roles",
        tips: [
            "Lead with IMPACT, not tools — \"Reduced pipeline latency by 60%\" > \"Used Apache Spark\"",
            "Quantify everything: data volume (TB/day), pipeline count, SLA improvements, cost savings",
            "List tools by category: Orchestration (Airflow), Processing (Spark), Storage (Iceberg/S3)",
            "Include a 'Projects' section if < 2 years experience — GitHub links matter",
            "Mention data quality/testing experience — it's a differentiator in 2026",
            "Keep it to 1 page for < 5 years, 2 pages max for senior roles",
        ]
    },
    {
        title: "🎯 Interview Prep Strategy",
        tips: [
            "Study SQL deeply — 80% of DE interviews include SQL questions",
            "Practice system design: draw architecture diagrams on a whiteboard/Excalidraw",
            "Know your tools: understand WHY you chose a tool, not just how to use it",
            "Prepare for behavioral questions: conflict resolution, project failures, mentoring",
            "Use the Interview Prep Hub on this site for practice questions →",
            "Read 'Designing Data-Intensive Applications' — it's the most referenced book in interviews",
        ]
    },
];

const MARKET_STATS = [
    { label: "Avg. New Postings/Day", value: "2,500+", icon: TrendingUp, color: "text-green-400" },
    { label: "Remote-Friendly", value: "~40%", icon: Globe, color: "text-blue-400" },
    { label: "Median US Salary", value: "$145K", icon: Briefcase, color: "text-amber-400" },
    { label: "Avg. Time to Fill", value: "28 days", icon: Clock, color: "text-violet-400" },
];

export default function JobsPage() {
    const [regionFilter, setRegionFilter] = useState<string>("All");

    const regions = ["All", ...Array.from(new Set(JOB_BOARDS.map(j => j.region)))];
    const filteredBoards = regionFilter === "All"
        ? JOB_BOARDS
        : JOB_BOARDS.filter(j => j.region === regionFilter);

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Data Engineer Job Board"
                subtitle="Live links to the latest Data Engineer openings across major job platforms — updated daily. Click any board to browse real-time listings."
                gradient="from-sky-400 to-blue-600"
            />

            {/* Market Stats */}
            <div className="max-w-5xl mx-auto mb-10 grid grid-cols-2 md:grid-cols-4 gap-3">
                {MARKET_STATS.map((stat, i) => (
                    <motion.div
                        key={stat.label}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                    >
                        <GlassPanel className="text-center p-4">
                            <stat.icon className={cn("w-5 h-5 mx-auto mb-2", stat.color)} />
                            <p className={cn("text-xl font-bold", stat.color)}>{stat.value}</p>
                            <p className="text-[10px] text-slate-500 mt-1">{stat.label}</p>
                        </GlassPanel>
                    </motion.div>
                ))}
            </div>

            {/* Region Filter */}
            <div className="max-w-5xl mx-auto mb-6">
                <div className="flex flex-wrap items-center gap-2">
                    <Filter className="w-4 h-4 text-slate-500" />
                    {regions.map(r => (
                        <button
                            key={r}
                            onClick={() => setRegionFilter(r)}
                            className={cn(
                                "px-3 py-1.5 rounded-full text-[10px] font-bold transition-all border",
                                regionFilter === r
                                    ? "bg-sky-900/30 border-sky-700 text-sky-300"
                                    : "bg-slate-900/50 border-slate-700 text-slate-500 hover:border-slate-500"
                            )}
                        >
                            {r}
                        </button>
                    ))}
                </div>
            </div>

            {/* Job Boards Grid */}
            <div className="max-w-5xl mx-auto mb-16 grid md:grid-cols-2 gap-4">
                {filteredBoards.map((board, i) => (
                    <motion.div
                        key={board.id}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.06 }}
                    >
                        <a
                            href={board.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="block h-full"
                        >
                            <GlassPanel className={cn(
                                "p-5 h-full transition-all hover:scale-[1.02] hover:shadow-xl cursor-pointer group",
                                board.color
                            )}>
                                <div className="flex items-start justify-between mb-3">
                                    <div>
                                        <span className="text-lg mr-2">{board.icon}</span>
                                        <h3 className="text-sm font-bold text-slate-100 inline">{board.name}</h3>
                                    </div>
                                    <ExternalLink className="w-4 h-4 text-slate-600 group-hover:text-slate-300 transition-colors flex-shrink-0" />
                                </div>
                                <div className="flex items-center gap-2 mb-2">
                                    <MapPin className="w-3 h-3 text-slate-500" />
                                    <span className="text-[10px] text-slate-400">{board.region}</span>
                                </div>
                                <p className="text-[11px] text-slate-400 leading-relaxed">{board.description}</p>
                            </GlassPanel>
                        </a>
                    </motion.div>
                ))}
            </div>

            {/* Job Search & Interview Tips */}
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-2 mb-6">
                    <Search className="w-5 h-5 text-slate-400" />
                    <h2 className="text-lg font-bold text-slate-100">Job Search Playbook</h2>
                </div>
                <div className="grid md:grid-cols-2 gap-4">
                    {SEARCH_TIPS.map((section, i) => (
                        <motion.div
                            key={section.title}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.3 + i * 0.1 }}
                        >
                            <GlassPanel className="h-full">
                                <h3 className="text-xs font-bold text-slate-200 mb-3">{section.title}</h3>
                                <ul className="space-y-2">
                                    {section.tips.map((tip, j) => (
                                        <li key={j} className="text-[11px] text-slate-400 flex items-start gap-2">
                                            <span className="mt-1.5 w-1 h-1 rounded-full bg-sky-500 flex-shrink-0" />
                                            {tip}
                                        </li>
                                    ))}
                                </ul>
                            </GlassPanel>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
