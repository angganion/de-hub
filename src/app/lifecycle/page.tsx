"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion } from "framer-motion";
import { useState } from "react";
import {
    Database, Cloud, ArrowDownToLine, Cog, BarChart3, Shield,
    Search as SearchIcon, Activity, GitBranch, Code2, ChevronRight
} from "lucide-react";
import { cn } from "@/lib/utils";

const STAGES = [
    {
        id: "generation",
        title: "Generation",
        subtitle: "Source Systems",
        description: "Where data originates: application databases, APIs, IoT sensors, third-party SaaS, user events, logs. Understanding source systems (OLTP, CDC, file exports) is the first step.",
        icon: Database,
        color: "from-blue-500 to-blue-600",
        bgColor: "blue",
        bestPractices: [
            "Understand source schema before building pipelines",
            "Negotiate data contracts with source owners",
            "Monitor source system health and schema changes",
            "Prefer CDC over full table extracts for efficiency"
        ],
        technologies: ["PostgreSQL", "MySQL", "MongoDB", "REST APIs", "Webhooks", "Debezium"],
        pitfalls: ["Assuming source schema won't change", "Not handling source system downtime", "Ignoring rate limits on APIs"]
    },
    {
        id: "storage",
        title: "Storage",
        subtitle: "Persistence Layer",
        description: "Where data lives: object storage (S3, GCS), data lakes, cloud warehouses, databases. Key decisions: row vs columnar, hot vs cold, managed vs self-hosted.",
        icon: Cloud,
        color: "from-slate-500 to-slate-600",
        bgColor: "slate",
        bestPractices: [
            "Use columnar formats (Parquet, ORC) for analytics",
            "Implement data lifecycle policies (hot → warm → cold → archive)",
            "Choose open table formats (Iceberg, Delta) for flexibility",
            "Separate compute from storage for cost optimization"
        ],
        technologies: ["Amazon S3", "Google GCS", "Apache Iceberg", "Delta Lake", "Snowflake", "BigQuery"],
        pitfalls: ["Storing everything in CSV/JSON", "No data retention policy", "Vendor lock-in with proprietary formats"]
    },
    {
        id: "ingestion",
        title: "Ingestion",
        subtitle: "Moving Data",
        description: "Moving data from source to storage: batch ingestion (scheduled full/incremental loads), streaming ingestion (real-time event capture via Kafka, Pub/Sub), or CDC (change data capture).",
        icon: ArrowDownToLine,
        color: "from-green-500 to-emerald-600",
        bgColor: "green",
        bestPractices: [
            "Use incremental loads over full extracts when possible",
            "Implement exactly-once semantics for critical data",
            "Handle schema evolution gracefully",
            "Monitor ingestion lag and data freshness"
        ],
        technologies: ["Apache Kafka", "Debezium", "Fivetran", "Airbyte", "AWS Kinesis", "Google Pub/Sub"],
        pitfalls: ["No idempotency — re-runs create duplicates", "Ignoring late-arriving data", "Not handling encoding/serialization properly"]
    },
    {
        id: "transformation",
        title: "Transformation",
        subtitle: "Processing & Shaping",
        description: "Converting raw data into analytics-ready models: cleaning, joining, aggregating, enriching. Approaches: SQL-first (dbt), code-first (Spark/Python), or hybrid. The T in ELT.",
        icon: Cog,
        color: "from-violet-500 to-purple-600",
        bgColor: "violet",
        bestPractices: [
            "Use dbt for SQL transformations with version control",
            "Follow Medallion pattern: Bronze → Silver → Gold",
            "Write idempotent, well-tested transformations",
            "Use data quality tests at each layer boundary"
        ],
        technologies: ["dbt", "Apache Spark", "Python/Pandas", "SQL", "Great Expectations", "Dataform"],
        pitfalls: ["Transforming without understanding business logic", "No data quality tests", "Monolithic SQL files vs modular models"]
    },
    {
        id: "serving",
        title: "Serving",
        subtitle: "Delivering Value",
        description: "Delivering processed data to consumers: BI dashboards, ML models, APIs, operational systems (Reverse ETL). The ultimate goal — data has no value until it's consumed.",
        icon: BarChart3,
        color: "from-amber-500 to-orange-600",
        bgColor: "amber",
        bestPractices: [
            "Understand consumer access patterns before modeling",
            "Use semantic layers for consistent metric definitions",
            "Implement row/column-level security for sensitive data",
            "Monitor query performance and dashboard load times"
        ],
        technologies: ["Looker", "Tableau", "Power BI", "Metabase", "Census (Reverse ETL)", "FastAPI"],
        pitfalls: ["Building transform models without knowing consumer needs", "No access control", "Dashboard sprawl — 100 dashboards nobody uses"]
    }
];

const UNDERCURRENTS = [
    { id: "security", title: "Security", icon: Shield, description: "Encryption, access control, data masking, RBAC, compliance (GDPR, HIPAA)" },
    { id: "data-mgmt", title: "Data Management", icon: SearchIcon, description: "Data quality, governance, data contracts, cataloging, lineage" },
    { id: "dataops", title: "DataOps", icon: Activity, description: "Monitoring, observability, incident response, CI/CD for data pipelines" },
    { id: "orchestration", title: "Orchestration", icon: GitBranch, description: "Workflow scheduling, dependency management, DAG design, retries" },
    { id: "software-eng", title: "Software Engineering", icon: Code2, description: "Testing, version control, code review, CI/CD, containerization" },
];

export default function LifecyclePage() {
    const [activeStage, setActiveStage] = useState<string | null>(null);

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Data Engineering Lifecycle"
                subtitle="The core framework from 'Fundamentals of Data Engineering' — every DE project maps to this lifecycle."
                gradient="from-slate-400 to-blue-600"
            />

            {/* Lifecycle Flow — Interactive Stages */}
            <div className="max-w-5xl mx-auto mb-16">
                <div className="flex flex-row items-stretch justify-start md:justify-center gap-3 overflow-x-auto pb-2 -mx-4 px-4 sm:mx-0 sm:px-0 scrollbar-none">
                    {STAGES.map((stage, idx) => {
                        const Icon = stage.icon;
                        const isActive = activeStage === stage.id;
                        return (
                            <motion.button
                                key={stage.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                onClick={() => setActiveStage(isActive ? null : stage.id)}
                                className={cn(
                                    "relative flex-shrink-0 md:flex-1 rounded-xl p-3 sm:p-4 border transition-all cursor-pointer group text-left min-w-[120px] sm:min-w-[140px]",
                                    isActive
                                        ? "bg-slate-800/80 border-slate-600"
                                        : "bg-slate-900/50 border-slate-800 hover:border-slate-600 hover:bg-slate-800/30"
                                )}
                            >
                                <div className={cn(
                                    "w-10 h-10 rounded-lg bg-gradient-to-br flex items-center justify-center mb-3",
                                    stage.color
                                )}>
                                    <Icon className="w-5 h-5 text-white" />
                                </div>
                                <h3 className="text-sm font-bold text-slate-100 mb-0.5">{stage.title}</h3>
                                <p className="text-[10px] text-slate-500">{stage.subtitle}</p>
                                {idx < STAGES.length - 1 && (
                                    <ChevronRight className="hidden md:block absolute -right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-700 z-10" />
                                )}
                            </motion.button>
                        );
                    })}
                </div>
            </div>

            {/* Expanded Stage Detail */}
            {activeStage && (() => {
                const stage = STAGES.find(s => s.id === activeStage)!;
                return (
                    <motion.div
                        key={activeStage}
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-5xl mx-auto mb-16"
                    >
                        <GlassPanel className="p-8 border-slate-800">
                            <h3 className="text-2xl font-bold text-slate-100 mb-2">{stage.title}: {stage.subtitle}</h3>
                            <p className="text-sm text-slate-400 leading-relaxed mb-8">{stage.description}</p>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Best Practices</h4>
                                    <ul className="space-y-2">
                                        {stage.bestPractices.map((bp, i) => (
                                            <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                                                <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-500 flex-shrink-0" />
                                                {bp}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Key Technologies</h4>
                                    <div className="flex flex-wrap gap-1.5">
                                        {stage.technologies.map(t => (
                                            <span key={t} className="text-[10px] text-slate-300 bg-slate-800 px-2 py-1 rounded border border-slate-700">
                                                {t}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <div>
                                    <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3">Common Pitfalls</h4>
                                    <ul className="space-y-2">
                                        {stage.pitfalls.map((p, i) => (
                                            <li key={i} className="text-xs text-slate-400 flex items-start gap-2">
                                                <span className="mt-1.5 w-1 h-1 rounded-full bg-slate-500 flex-shrink-0" />
                                                {p}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </GlassPanel>
                    </motion.div>
                );
            })()}

            {/* Undercurrents */}
            <div className="max-w-5xl mx-auto">
                <div className="flex items-center gap-4 mb-8">
                    <div className="h-px flex-1 bg-slate-800" />
                    <h2 className="text-lg font-bold text-slate-100 font-mono tracking-tight">THE UNDERCURRENTS</h2>
                    <div className="h-px flex-1 bg-slate-800" />
                </div>
                <p className="text-center text-sm text-slate-500 mb-8 max-w-2xl mx-auto">
                    Cross-cutting concerns that flow beneath every stage. Neglecting these is the #1 cause of pipeline failures.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                    {UNDERCURRENTS.map((uc, idx) => {
                        const Icon = uc.icon;
                        return (
                            <motion.div
                                key={uc.id}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08 }}
                            >
                                <GlassPanel className="p-5 border-slate-800 h-full hover:bg-slate-800/20 transition-all group">
                                    <Icon className="w-6 h-6 text-slate-500 group-hover:text-slate-200 transition-colors mb-3" />
                                    <h4 className="text-sm font-bold text-slate-200 mb-2">{uc.title}</h4>
                                    <p className="text-[11px] text-slate-500 leading-relaxed">{uc.description}</p>
                                </GlassPanel>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
