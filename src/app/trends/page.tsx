"use client";

import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";
import {
    Bot, FileText, Network, DollarSign, Waves, BarChart3,
    Cloud, Shield, Cpu, ArrowRight
} from "lucide-react";

type TrendStatus = "Adopt" | "Trial" | "Assess" | "Hold";

interface Trend {
    id: string;
    title: string;
    category: string;
    status: TrendStatus;
    description: string;
    impact: "High" | "Very High" | "Medium";
    tools: string[];
    resources: { title: string; url: string }[];
}

const STATUS_CONFIG: Record<TrendStatus, { color: string; bg: string; label: string }> = {
    Adopt: { color: "text-emerald-500", bg: "bg-emerald-950/30 border-emerald-900/50", label: "Ready for production" },
    Trial: { color: "text-slate-300", bg: "bg-slate-900/40 border-slate-700/50", label: "Worth experimenting" },
    Assess: { color: "text-amber-500", bg: "bg-amber-950/30 border-amber-900/50", label: "Evaluate feasibility" },
    Hold: { color: "text-slate-400", bg: "bg-slate-800/50 border-slate-700", label: "Wait for maturity" },
};

const TRENDS: Trend[] = [
    {
        id: "lakehouse",
        title: "Data Lakehouse (Iceberg/Delta)",
        category: "Architecture",
        status: "Adopt",
        description: "Open table formats on object storage with ACID transactions, time travel, and multi-engine support. The default architecture for new data platforms in 2026.",
        impact: "Very High",
        tools: ["Apache Iceberg", "Delta Lake", "Databricks", "Snowflake Open Catalog"],
        resources: [
            { title: "Apache Iceberg Spec", url: "https://iceberg.apache.org/" },
            { title: "Delta Lake Docs", url: "https://delta.io/" }
        ]
    },
    {
        id: "data-contracts",
        title: "Data Contracts (ODCS)",
        category: "Governance",
        status: "Adopt",
        description: "Formal producer-consumer agreements for schema, quality, and SLAs. The ODCS standard is emerging. Shifts quality responsibility upstream to producers.",
        impact: "Very High",
        tools: ["Soda", "Great Expectations", "DataHub", "ODCS"],
        resources: [
            { title: "ODCS Standard", url: "https://github.com/bitol-io/open-data-contract-standard" },
            { title: "Data Contracts Guide", url: "https://datacontract.com/" }
        ]
    },
    {
        id: "streaming-first",
        title: "Streaming-First Lakehouse",
        category: "Architecture",
        status: "Trial",
        description: "Real-time streaming ingestion as the default, not an add-on. Kafka/Flink → Iceberg with continuous compaction and auto-optimization.",
        impact: "High",
        tools: ["Apache Flink", "Kafka", "Apache Paimon", "Tableflow"],
        resources: [
            { title: "Flink + Iceberg", url: "https://nightlies.apache.org/flink/flink-docs-stable/" }
        ]
    },
    {
        id: "data-observability",
        title: "Data Observability",
        category: "Governance",
        status: "Adopt",
        description: "Proactive monitoring of the five pillars: freshness, volume, schema, distribution, and lineage. Essential for production data platforms.",
        impact: "Very High",
        tools: ["Monte Carlo", "Soda", "Elementary", "OpenMetadata"],
        resources: [
            { title: "Data Observability Guide", url: "https://www.montecarlodata.com/blog-what-is-data-observability/" }
        ]
    },
    {
        id: "ai-copilots",
        title: "AI Copilots for Data Engineering",
        category: "AI & Automation",
        status: "Adopt",
        description: "LLMs as pair programmers for SQL generation, pipeline debugging, documentation, and code review. Dramatically accelerates development velocity.",
        impact: "High",
        tools: ["GitHub Copilot", "Gemini", "ChatGPT", "Cursor"],
        resources: []
    },
    {
        id: "agentic-ai",
        title: "Agentic AI for Data Ops",
        category: "AI & Automation",
        status: "Assess",
        description: "Autonomous AI agents that monitor, diagnose, and self-heal data pipelines without human intervention. Moving beyond copilots to autonomous operations.",
        impact: "Very High",
        tools: ["LangChain/LangGraph", "CrewAI", "AutoGen"],
        resources: [
            { title: "LangGraph Docs", url: "https://langchain-ai.github.io/langgraph/" }
        ]
    },
    {
        id: "context-engineering",
        title: "Context Engineering",
        category: "AI & Automation",
        status: "Trial",
        description: "Designing data systems to embed rich, machine-readable context for AI agents and LLMs. Building context pipelines alongside data pipelines.",
        impact: "High",
        tools: ["LangChain", "Vector DBs", "Knowledge Graphs"],
        resources: []
    },
    {
        id: "data-mesh",
        title: "Data Mesh",
        category: "Architecture",
        status: "Trial",
        description: "Decentralized, domain-oriented data ownership with federated governance. Requires organizational maturity. Works best at scale (100+ engineers).",
        impact: "High",
        tools: ["DataHub", "Unity Catalog", "Atlan"],
        resources: [
            { title: "Data Mesh Principles", url: "https://www.datamesh-architecture.com/" }
        ]
    },
    {
        id: "finops",
        title: "FinOps / Cost-Aware Engineering",
        category: "Economics",
        status: "Adopt",
        description: "Systematic optimization of cloud data platform spending. Right-sizing compute, intelligent storage tiering, query cost monitoring, and auto-scaling.",
        impact: "High",
        tools: ["Kubecost", "Snowflake Cost Management", "AWS Cost Explorer"],
        resources: [
            { title: "FinOps Foundation", url: "https://www.finops.org/" }
        ]
    },
    {
        id: "vector-dbs",
        title: "Vector Databases & RAG",
        category: "AI & Automation",
        status: "Trial",
        description: "Storing and querying high-dimensional embeddings for semantic search, RAG pipelines, and recommendation systems. Critical infrastructure for GenAI applications.",
        impact: "High",
        tools: ["Pinecone", "Weaviate", "Chroma", "pgvector"],
        resources: [
            { title: "Pinecone Learning", url: "https://www.pinecone.io/learn/" }
        ]
    },
    {
        id: "data-fabric",
        title: "Data Fabric",
        category: "Architecture",
        status: "Assess",
        description: "AI-driven unified data management layer across hybrid environments. Uses active metadata and automated governance. Heavy vendor dependency.",
        impact: "Medium",
        tools: ["IBM", "Informatica", "Talend"],
        resources: []
    },
    {
        id: "self-healing",
        title: "Self-Healing Pipelines",
        category: "AI & Automation",
        status: "Assess",
        description: "Pipelines that automatically detect, diagnose, and recover from failures. Combines observability, automated retries, fallback strategies, and increasingly AI-driven remediation.",
        impact: "High",
        tools: ["Airflow (retry logic)", "Dagster (sensors)", "Monte Carlo"],
        resources: []
    }
];

const CATEGORY_ICONS: Record<string, any> = {
    "Architecture": Network,
    "Governance": Shield,
    "AI & Automation": Bot,
    "Economics": DollarSign,
};

export default function TrendsPage() {
    const statusOrder: TrendStatus[] = ["Adopt", "Trial", "Assess", "Hold"];

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="2026 Trends Radar"
                subtitle="What to adopt, trial, assess, or hold — based on industry research and the latest books."
                gradient="from-rose-400 to-pink-600"
            />

            {/* Status Legend */}
            <div className="max-w-3xl mx-auto mb-12 flex flex-wrap justify-center gap-4">
                {statusOrder.map(status => {
                    const config = STATUS_CONFIG[status];
                    return (
                        <div key={status} className={cn("px-4 py-2 rounded-lg border text-xs font-bold", config.bg, config.color)}>
                            {status} — {config.label}
                        </div>
                    );
                })}
            </div>

            {/* Trends grouped by status */}
            {statusOrder.map(status => {
                const trendsInStatus = TRENDS.filter(t => t.status === status);
                if (trendsInStatus.length === 0) return null;
                const config = STATUS_CONFIG[status];

                return (
                    <div key={status} className="max-w-5xl mx-auto mb-12">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="h-px flex-1 bg-slate-800" />
                            <h2 className={cn("text-lg font-bold font-mono uppercase tracking-tight", config.color)}>
                                {status}
                            </h2>
                            <div className="h-px flex-1 bg-slate-800" />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {trendsInStatus.map((trend, idx) => {
                                const CatIcon = CATEGORY_ICONS[trend.category] || Cloud;
                                return (
                                    <motion.div
                                        key={trend.id}
                                        initial={{ opacity: 0, y: 15 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: idx * 0.05 }}
                                    >
                                        <GlassPanel className="p-6 border-slate-800 h-full hover:bg-slate-800/20 transition-all">
                                            <div className="flex items-start justify-between mb-3">
                                                <div>
                                                    <span className="text-[10px] font-mono text-slate-500 bg-slate-800 px-2 py-0.5 rounded border border-slate-700">
                                                        {trend.category.toUpperCase()}
                                                    </span>
                                                    <h3 className="text-lg font-bold text-slate-100 mt-2">{trend.title}</h3>
                                                </div>
                                                <CatIcon className="w-5 h-5 text-slate-600 flex-shrink-0" />
                                            </div>

                                            <p className="text-xs text-slate-400 leading-relaxed mb-4">{trend.description}</p>

                                            <div className="flex items-center gap-2 mb-3">
                                                <span className="text-[10px] text-slate-500 font-mono">Impact:</span>
                                                <span className={cn(
                                                    "text-[10px] font-bold",
                                                    trend.impact === "Very High" ? "text-slate-200" :
                                                        trend.impact === "High" ? "text-slate-300" : "text-slate-500"
                                                )}>
                                                    {trend.impact}
                                                </span>
                                            </div>

                                            <div className="flex flex-wrap gap-1.5 mb-3">
                                                {trend.tools.map(tool => (
                                                    <span key={tool} className="text-[10px] text-slate-300 bg-slate-800 px-2 py-0.5 rounded-full border border-slate-700">
                                                        {tool}
                                                    </span>
                                                ))}
                                            </div>

                                            {trend.resources.length > 0 && (
                                                <div className="flex flex-wrap gap-3">
                                                    {trend.resources.map(r => (
                                                        <a
                                                            key={r.url}
                                                            href={r.url}
                                                            target="_blank"
                                                            rel="noopener noreferrer"
                                                            className="text-[10px] text-slate-400 hover:text-slate-200 flex items-center gap-1 transition-colors"
                                                        >
                                                            <ArrowRight className="w-3 h-3" />
                                                            {r.title}
                                                        </a>
                                                    ))}
                                                </div>
                                            )}
                                        </GlassPanel>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </div>
                );
            })}
        </div>
    );
}
