"use client";

import { useState, useMemo, useCallback } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, Trophy, BookOpen } from "lucide-react";

interface Question {
    id: string;
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
    source: string;
    topic: string;
}

const QUESTIONS: Question[] = [
    {
        id: "q1",
        question: "A pipeline fails midway through processing. When you re-run it, duplicate records appear. What property is the pipeline missing?",
        options: ["Atomicity", "Idempotency", "Linearizability", "Durability"],
        correctIndex: 1,
        explanation: "An idempotent pipeline produces the same result whether run once or multiple times. Techniques include UPSERT/MERGE, partition-level overwrites, and deduplication keys.",
        source: "Airflow Book Ch.12 / Fundamentals Ch.8",
        topic: "Pipeline Design"
    },
    {
        id: "q2",
        question: "In the CAP Theorem, a system experiencing a network partition must choose between:",
        options: ["Consistency and Availability", "Speed and Durability", "Latency and Throughput", "Scalability and Security"],
        correctIndex: 0,
        explanation: "CAP states you can have at most 2 of 3: Consistency, Availability, and Partition tolerance. Since network partitions are inevitable, the real choice is between C and A during a partition.",
        source: "DDIA Ch.8-9",
        topic: "Distributed Systems"
    },
    {
        id: "q3",
        question: "Which storage format is best for analytical queries that read specific columns from millions of rows?",
        options: ["CSV", "JSON", "Parquet (Columnar)", "BSON"],
        correctIndex: 2,
        explanation: "Columnar formats like Parquet read only the needed columns, achieve excellent compression (same-type data compacts well), and support predicate pushdown — dramatically reducing I/O for analytics.",
        source: "DDIA Ch.4 / Fundamentals Ch.6",
        topic: "Storage"
    },
    {
        id: "q4",
        question: "In Airflow, which trigger_rule would you use for a cleanup task that must run regardless of upstream success or failure?",
        options: ["all_success", "one_success", "all_done", "none_failed"],
        correctIndex: 2,
        explanation: "'all_done' runs the task after all upstream tasks have completed, regardless of their final state (success, failed, or skipped). Perfect for cleanup, notification, or resource teardown tasks.",
        source: "Airflow Book Ch.3",
        topic: "Orchestration"
    },
    {
        id: "q5",
        question: "What is the main advantage of ELT over traditional ETL?",
        options: [
            "Transformation happens before loading",
            "It uses less storage space",
            "Transformation leverages the warehouse's compute power",
            "It's always faster"
        ],
        correctIndex: 2,
        explanation: "ELT loads raw data into the warehouse first, then runs transformations using the warehouse's scalable compute (e.g., dbt on Snowflake). This decouples ingestion from transformation and leverages elastic cloud compute.",
        source: "Fundamentals of DE Ch.2",
        topic: "Architecture"
    },
    {
        id: "q6",
        question: "In stream processing, what is a 'watermark' used for?",
        options: [
            "Encrypting data in transit",
            "Marking processed records as complete",
            "Declaring that all events up to time T have been observed",
            "Prioritizing high-value records"
        ],
        correctIndex: 2,
        explanation: "A watermark declares 'all events with timestamps ≤ T have been observed.' Stream engines use watermarks to decide when to trigger window computations and handle late-arriving data.",
        source: "DDIA Ch.11-12",
        topic: "Stream Processing"
    },
    {
        id: "q7",
        question: "What does 'asset-aware scheduling' in Airflow 3 mean?",
        options: [
            "DAGs are triggered by compute resource availability",
            "DAGs are triggered when upstream datasets are updated",
            "DAGs automatically manage cloud infrastructure",
            "Tasks share GPU and memory assets"
        ],
        correctIndex: 1,
        explanation: "Asset-aware scheduling triggers DAGs based on data availability events (datasets/assets being updated) rather than fixed time intervals. This ensures downstream pipelines run only when fresh data exists.",
        source: "Airflow Book Ch.4",
        topic: "Orchestration"
    },
    {
        id: "q8",
        question: "In the Medallion Architecture, what is the 'Silver' layer responsible for?",
        options: [
            "Raw, as-is ingested data",
            "Cleaned, deduplicated, and typed data",
            "Business-level aggregations",
            "Machine learning features"
        ],
        correctIndex: 1,
        explanation: "Bronze = raw as-is. Silver = cleaned, validated, deduplicated, with proper types. Gold = business aggregations ready for consumption (dashboards, ML). Silver is the 'single source of truth.'",
        source: "Fundamentals Ch.3",
        topic: "Architecture"
    },
    {
        id: "q9",
        question: "Which replication strategy has NO write conflicts by design?",
        options: ["Multi-leader", "Leaderless", "Single-leader", "Peer-to-peer"],
        correctIndex: 2,
        explanation: "Single-leader replication routes ALL writes through one leader node. Since only one node accepts writes, there are no write conflicts. The tradeoff is that the leader is a bottleneck and single point of failure.",
        source: "DDIA Ch.5",
        topic: "Distributed Systems"
    },
    {
        id: "q10",
        question: "What is the primary purpose of a 'Data Contract'?",
        options: [
            "Legal agreement between companies",
            "Formal schema + quality agreement between data producers and consumers",
            "SLA for database uptime",
            "License for using open-source tools"
        ],
        correctIndex: 1,
        explanation: "Data contracts are formal producer-consumer agreements specifying schema, semantics, quality rules, SLAs, and ownership. They shift quality responsibility to producers (where problems originate).",
        source: "Fundamentals Ch.4 / 2026 Trends",
        topic: "Data Governance"
    },
    {
        id: "q11",
        question: "B-Trees are optimized for which workload pattern?",
        options: ["Write-heavy with high throughput", "Read-heavy with point lookups", "Streaming data ingestion", "Graph traversals"],
        correctIndex: 1,
        explanation: "B-Trees store data in sorted, balanced pages with in-place updates. They excel at point lookups and range queries (reads). LSM-Trees are better for write-heavy workloads due to sequential writes.",
        source: "DDIA Ch.3",
        topic: "Storage"
    },
    {
        id: "q12",
        question: "In the Data Engineering Lifecycle, which is NOT one of the 'undercurrents'?",
        options: ["Security", "DataOps", "Machine Learning", "Orchestration"],
        correctIndex: 2,
        explanation: "The six undercurrents are: Security, Data Management, DataOps, Orchestration, Architecture, and Software Engineering. ML is a downstream consumer of data engineering, not an undercurrent itself.",
        source: "Fundamentals of DE Ch.2-4",
        topic: "DE Lifecycle"
    },
    {
        id: "q13",
        question: "What problem does 'partition evolution' in Apache Iceberg solve?",
        options: [
            "Migrating data between clouds",
            "Changing partitioning strategy without rewriting existing data",
            "Encrypting partitions at rest",
            "Distributing partitions across multiple regions"
        ],
        correctIndex: 1,
        explanation: "Partition evolution allows you to change how a table is partitioned (e.g., from monthly to daily) without rewriting existing files. Old data stays in old partitions; new data uses the new scheme. Iceberg's metadata handles the mapping.",
        source: "Fundamentals Ch.6 / DDIA",
        topic: "Storage"
    },
    {
        id: "q14",
        question: "What is 'backpressure' in stream processing?",
        options: [
            "Compressing data to save bandwidth",
            "A flow-control mechanism where slow consumers signal producers to slow down",
            "The pressure to process backlogs faster",
            "Duplicate data buildup in queues"
        ],
        correctIndex: 1,
        explanation: "Backpressure is a flow-control mechanism where downstream consumers signal upstream producers to reduce emission rate, preventing system overload. Flink implements this automatically through its network buffers.",
        source: "DDIA Ch.11",
        topic: "Stream Processing"
    },
    {
        id: "q15",
        question: "In Data Mesh, what does 'data as a product' mean?",
        options: [
            "Data is sold commercially",
            "Domain teams treat their data with product-level quality, SLAs, and discoverability",
            "Data is stored in product databases only",
            "Data products replace data warehouses"
        ],
        correctIndex: 1,
        explanation: "Data as a product means domain teams own their data and treat it like a software product: with quality guarantees, SLAs, documentation, discoverability, and interoperability standards.",
        source: "Fundamentals Ch.3 / 2026 Trends",
        topic: "Architecture"
    },
    {
        id: "q16",
        question: "DuckDB is best described as:",
        options: [
            "A distributed SQL data warehouse",
            "An in-process OLAP database (SQLite for analytics)",
            "A cloud-native stream processing engine",
            "A NoSQL document store"
        ],
        correctIndex: 1,
        explanation: "DuckDB runs entirely in-process (no server) with zero dependencies. It's designed for analytical queries on local files (Parquet, CSV) and is often called 'SQLite for analytics.' Not distributed — single-node only.",
        source: "2026 Trends",
        topic: "Tools"
    },
    {
        id: "q17",
        question: "Why is Polars significantly faster than Pandas for large datasets?",
        options: [
            "It uses GPU acceleration by default",
            "It's written in Rust with Apache Arrow format and lazy evaluation",
            "It compresses data more efficiently",
            "It runs on distributed clusters"
        ],
        correctIndex: 1,
        explanation: "Polars gains speed from: (1) Rust — compiled, no GIL, true multi-threading, (2) Apache Arrow — cache-friendly columnar format, (3) lazy evaluation — query optimizer eliminates unnecessary work. It's single-node, not distributed.",
        source: "2026 Trends",
        topic: "Tools"
    },
    {
        id: "q18",
        question: "In Dagster, what is a 'Software-Defined Asset'?",
        options: [
            "A cloud infrastructure resource managed by Terraform",
            "A declarative definition of a data asset with its computation and dependencies",
            "A pre-built machine learning model",
            "A database table created by SQL DDL"
        ],
        correctIndex: 1,
        explanation: "A Software-Defined Asset (SDA) declares that a data asset EXISTS, HOW to compute it, and WHAT it depends on. This asset-centric paradigm contrasts with Airflow's task-centric model and enables native lineage, freshness monitoring, and materialization tracking.",
        source: "2026 Trends",
        topic: "Orchestration"
    },
    {
        id: "q19",
        question: "What is a Dead Letter Queue (DLQ) used for?",
        options: [
            "Storing encrypted messages for compliance",
            "Routing unprocessable messages to a separate queue for analysis",
            "Queueing messages for scheduled delivery",
            "Archiving old data to cold storage"
        ],
        correctIndex: 1,
        explanation: "A DLQ captures messages that failed processing after multiple retries. This prevents 'poison messages' from blocking the main pipeline while preserving them for debugging and root cause analysis.",
        source: "Fundamentals Ch.7",
        topic: "Stream Processing"
    },
    {
        id: "q20",
        question: "In dbt, what does the {{ ref('model_name') }} function do?",
        options: [
            "References an external API endpoint",
            "Creates a dependency between models and handles cross-database references",
            "Imports a Python library",
            "Caches the model results in memory"
        ],
        correctIndex: 1,
        explanation: "ref() is dbt's core function for model dependencies. It tells dbt the execution order, enables lineage tracking, and handles environment-specific schema references (dev vs prod). Always use ref() instead of hardcoded table names.",
        source: "dbt Best Practices",
        topic: "Transformation"
    },
    {
        id: "q21",
        question: "What is 'predicate pushdown' in query optimization?",
        options: [
            "Pushing computations to GPU",
            "Pre-computing aggregates in materialized views",
            "Pushing filter conditions to the data source to reduce I/O",
            "Splitting a query across multiple nodes"
        ],
        correctIndex: 2,
        explanation: "Predicate pushdown moves WHERE filters down to the storage layer. For Parquet files, this means skipping entire row groups based on column statistics (min/max), dramatically reducing the amount of data read from disk or S3.",
        source: "DDIA Ch.3",
        topic: "Processing"
    },
    {
        id: "q22",
        question: "Which Iceberg feature allows querying data as it existed at a specific point in time?",
        options: [
            "Schema Evolution",
            "Hidden Partitioning",
            "Time Travel",
            "Partition Evolution"
        ],
        correctIndex: 2,
        explanation: "Time Travel queries historical snapshots: SELECT * FROM table FOR SYSTEM_TIME AS OF '2026-01-15'. Each write creates a new snapshot; old snapshots are retained (until expired), enabling point-in-time queries and rollbacks.",
        source: "Fundamentals Ch.6",
        topic: "Storage"
    },
    {
        id: "q23",
        question: "What is the key difference between orchestration and choreography in data architectures?",
        options: [
            "Orchestration is synchronous, choreography is asynchronous",
            "Orchestration uses a central coordinator; choreography uses decentralized event reactions",
            "Orchestration is for batch, choreography is for streaming",
            "There is no difference — they are synonyms"
        ],
        correctIndex: 1,
        explanation: "Orchestration (Airflow, Dagster) uses a central coordinator that manages workflow execution. Choreography has services react independently to events with no central control. Orchestration provides visibility; choreography provides loose coupling.",
        source: "Fundamentals Ch.2",
        topic: "Architecture"
    },
    {
        id: "q24",
        question: "What is the main advantage of Apache Arrow as an in-memory format?",
        options: [
            "It compresses data smaller than any other format",
            "It enables zero-copy data sharing between systems without serialization",
            "It only works with Python applications",
            "It provides encryption at rest"
        ],
        correctIndex: 1,
        explanation: "Arrow's standardized columnar memory format means systems like Polars, DuckDB, Spark, and Pandas can share data without serialization/deserialization overhead — zero-copy transfer. This dramatically speeds up data interchange.",
        source: "2026 Trends",
        topic: "Storage"
    },
    {
        id: "q25",
        question: "In data observability, the 'five pillars' include all of the following EXCEPT:",
        options: [
            "Freshness",
            "Schema",
            "Encryption",
            "Distribution"
        ],
        correctIndex: 2,
        explanation: "The five pillars of data observability are: Freshness (is data up-to-date?), Volume (did the expected amount arrive?), Schema (did the structure change?), Distribution (are values within expected ranges?), and Lineage (where did data come from?). Encryption is a security concern, not observability.",
        source: "Fundamentals Ch.4",
        topic: "Data Governance"
    }
];

export default function QuizPage() {
    const [currentIndex, setCurrentIndex] = useState(0);
    const [selectedOption, setSelectedOption] = useState<number | null>(null);
    const [showAnswer, setShowAnswer] = useState(false);
    const [score, setScore] = useState(0);
    const [answered, setAnswered] = useState(0);
    const [isFinished, setIsFinished] = useState(false);

    const question = QUESTIONS[currentIndex];
    const total = QUESTIONS.length;

    const handleSelect = useCallback((index: number) => {
        if (showAnswer) return;
        setSelectedOption(index);
        setShowAnswer(true);
        setAnswered(prev => prev + 1);
        if (index === question.correctIndex) {
            setScore(prev => prev + 1);
        }
    }, [showAnswer, question.correctIndex]);

    const handleNext = useCallback(() => {
        if (currentIndex < total - 1) {
            setCurrentIndex(prev => prev + 1);
            setSelectedOption(null);
            setShowAnswer(false);
        } else {
            setIsFinished(true);
        }
    }, [currentIndex, total]);

    const handleReset = useCallback(() => {
        setCurrentIndex(0);
        setSelectedOption(null);
        setShowAnswer(false);
        setScore(0);
        setAnswered(0);
        setIsFinished(false);
    }, []);

    if (isFinished) {
        const percentage = Math.round((score / total) * 100);
        return (
            <div className="container mx-auto px-4 py-12">
                <div className="max-w-2xl mx-auto text-center">
                    <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
                        <Trophy className={cn("w-20 h-20 mx-auto mb-6", percentage >= 80 ? "text-amber-400" : percentage >= 60 ? "text-slate-300" : "text-slate-500")} />
                        <h1 className="text-4xl font-bold text-slate-100 mb-2">Quiz Complete!</h1>
                        <p className="text-6xl font-bold text-slate-100 my-6">
                            {score} / {total}
                        </p>
                        <p className="text-slate-400 mb-2">{percentage}% correct</p>
                        <p className="text-sm text-slate-500 mb-8">
                            {percentage >= 90 ? "Outstanding! You're a data engineering expert." :
                                percentage >= 70 ? "Great job! You have a solid foundation." :
                                    percentage >= 50 ? "Good start — review the concepts you missed." :
                                        "Keep learning — revisit the Concepts and Glossary pages."}
                        </p>
                        <button
                            onClick={handleReset}
                            className="px-6 py-3 bg-slate-700 border border-slate-600 text-slate-200 rounded-xl font-bold text-sm hover:bg-slate-600 transition-all flex items-center gap-2 mx-auto"
                        >
                            <RotateCcw className="w-4 h-4" /> Try Again
                        </button>
                    </motion.div>
                </div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Knowledge Check"
                subtitle="Test your understanding with questions sourced from the books and core DE concepts."
                gradient="from-pink-400 to-rose-600"
            />

            <div className="max-w-3xl mx-auto">
                {/* Progress */}
                <div className="flex items-center justify-between mb-2 text-xs text-slate-500 font-mono">
                    <span>Question {currentIndex + 1} of {total}</span>
                    <span>Score: {score}/{answered}</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full mb-8 overflow-hidden">
                    <motion.div
                        className="h-full bg-slate-500 rounded-full"
                        animate={{ width: `${((currentIndex + 1) / total) * 100}%` }}
                        transition={{ duration: 0.3 }}
                    />
                </div>

                <AnimatePresence mode="wait">
                    <motion.div
                        key={question.id}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -30 }}
                        transition={{ duration: 0.25 }}
                    >
                        <GlassPanel className="p-8 border-slate-800">
                            {/* Topic tag */}
                            <span className="text-[10px] font-mono text-slate-400 bg-slate-800 px-2 py-0.5 rounded border border-slate-700 mb-4 inline-block">
                                {question.topic.toUpperCase()}
                            </span>

                            <h3 className="text-lg font-bold text-slate-100 mb-6 leading-relaxed">
                                {question.question}
                            </h3>

                            {/* Options */}
                            <div className="space-y-3 mb-6">
                                {question.options.map((option, idx) => {
                                    const isCorrect = idx === question.correctIndex;
                                    const isSelected = idx === selectedOption;
                                    let style = "border-slate-700 bg-slate-900/50 hover:border-slate-500 hover:bg-slate-800/30 cursor-pointer";

                                    if (showAnswer) {
                                        if (isCorrect) style = "border-emerald-500/50 bg-emerald-500/10";
                                        else if (isSelected) style = "border-red-500/50 bg-red-500/10";
                                        else style = "border-slate-800 bg-slate-900/30 opacity-50";
                                    }

                                    return (
                                        <button
                                            key={idx}
                                            onClick={() => handleSelect(idx)}
                                            disabled={showAnswer}
                                            className={cn(
                                                "w-full text-left p-4 rounded-xl border transition-all flex items-center gap-3",
                                                style
                                            )}
                                        >
                                            <span className={cn(
                                                "w-7 h-7 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0",
                                                showAnswer && isCorrect ? "border-emerald-500 text-emerald-400" :
                                                    showAnswer && isSelected ? "border-red-500 text-red-400" :
                                                        "border-slate-600 text-slate-400"
                                            )}>
                                                {showAnswer && isCorrect ? <CheckCircle2 className="w-4 h-4" /> :
                                                    showAnswer && isSelected ? <XCircle className="w-4 h-4" /> :
                                                        String.fromCharCode(65 + idx)}
                                            </span>
                                            <span className={cn(
                                                "text-sm",
                                                showAnswer && isCorrect ? "text-emerald-300" :
                                                    showAnswer && isSelected ? "text-red-300" :
                                                        "text-slate-300"
                                            )}>
                                                {option}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Explanation */}
                            <AnimatePresence>
                                {showAnswer && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: "auto" }}
                                        className="overflow-hidden"
                                    >
                                        <div className="bg-slate-900/80 rounded-xl p-5 border border-slate-800 mb-4">
                                            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                                <BookOpen className="w-3.5 h-3.5" />
                                                Explanation
                                            </h4>
                                            <p className="text-xs text-slate-400 leading-relaxed mb-2">{question.explanation}</p>
                                            <p className="text-[10px] text-slate-600 font-mono">Source: {question.source}</p>
                                        </div>

                                        <button
                                            onClick={handleNext}
                                            className="w-full py-3 bg-slate-700 border border-slate-600 text-slate-200 rounded-xl font-bold text-sm hover:bg-slate-600 transition-all flex items-center justify-center gap-2"
                                        >
                                            {currentIndex < total - 1 ? (
                                                <>Next Question <ArrowRight className="w-4 h-4" /></>
                                            ) : (
                                                <>See Results <Trophy className="w-4 h-4" /></>
                                            )}
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </GlassPanel>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}
