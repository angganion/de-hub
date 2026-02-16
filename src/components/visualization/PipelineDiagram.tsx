"use client";

import Link from "next/link";
import { TOOLS } from "@/lib/constants/tools";
import { ToolIcon } from "@/components/ui/ToolIcon";
import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 20 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.5, delay },
});

const ToolCard = ({
    toolId,
    label,
    accentBorder,
    processDesc,
    className,
    delay = 0,
}: {
    toolId: string;
    label?: string;
    accentBorder: string;
    processDesc?: string;
    className?: string;
    delay?: number;
}) => {
    const tool = TOOLS.find((t) => t.id === toolId);
    if (!tool) return null;

    return (
        <motion.div {...fadeUp(delay)} className={className}>
            <Link href={`/tools/${tool.slug}`} className="block h-full">
                <div
                    className={cn(
                        "glass-panel p-4 sm:p-5 h-full flex flex-col justify-between",
                        accentBorder
                    )}
                >
                    {label && (
                        <div className="absolute -top-3 left-4">
                            <span className="bg-slate-800 border border-slate-600 text-slate-300 text-[10px] font-bold px-2 py-0.5 rounded">
                                {label}
                            </span>
                        </div>
                    )}
                    <div>
                        <div className="flex items-center gap-2 mb-3 mt-1">
                            <ToolIcon
                                name={tool.icon}
                                className={cn("w-6 h-6", "text-" + tool.color)}
                            />
                            <h3 className="font-bold text-sm sm:text-base text-slate-100">
                                {tool.name}
                            </h3>
                        </div>
                        <p className="text-xs text-slate-400 leading-relaxed">
                            {tool.tagline}
                        </p>
                    </div>
                    {processDesc && (
                        <div className="mt-3 bg-slate-900/50 p-2 rounded border border-slate-700">
                            <p className="text-[10px] text-slate-500 font-mono">Proses:</p>
                            <p className="text-[11px] text-slate-200">{processDesc}</p>
                        </div>
                    )}
                </div>
            </Link>
        </motion.div>
    );
};

const SmallCard = ({
    iconName,
    iconColor,
    title,
    subtitle,
    accentBorder,
    delay = 0,
    href,
}: {
    iconName: string;
    iconColor: string;
    title: string;
    subtitle: string;
    accentBorder: string;
    delay?: number;
    href?: string;
}) => {
    const inner = (
        <div className={cn("glass-panel p-3", accentBorder)}>
            <div className="flex items-center gap-2">
                <ToolIcon name={iconName} className={cn("w-4 h-4", iconColor)} />
                <div>
                    <h4 className="font-bold text-xs text-slate-100">{title}</h4>
                    <p className="text-[9px] text-slate-500">{subtitle}</p>
                </div>
            </div>
        </div>
    );

    return (
        <motion.div {...fadeUp(delay)}>
            {href ? (
                <Link href={href} className="block">
                    {inner}
                </Link>
            ) : (
                inner
            )}
        </motion.div>
    );
};

const FlowArrow = ({ label, subLabel }: { label: string; subLabel?: string }) => (
    <div className="hidden lg:flex flex-col items-center justify-center px-1">
        <p className="text-[10px] text-slate-500 font-mono mb-1">{label}</p>
        <div className="flex items-center gap-0.5">
            <div className="w-6 h-px bg-slate-600" />
            <div className="w-0 h-0 border-t-[4px] border-t-transparent border-b-[4px] border-b-transparent border-l-[6px] border-l-slate-500" />
        </div>
        {subLabel && (
            <p className="text-[9px] text-slate-600 font-mono mt-1">{subLabel}</p>
        )}
    </div>
);

const MobileFlowArrow = ({ label }: { label: string }) => (
    <div className="mobile-flow-indicator">
        <div className="flex flex-col items-center gap-1">
            <div className="h-4 w-px bg-slate-700" />
            <ChevronDown className="w-3.5 h-3.5 text-slate-600" />
        </div>
        <p className="text-[9px] text-slate-600 font-mono">{label}</p>
    </div>
);

export const PipelineDiagram = () => {
    return (
        <div className="space-y-8 sm:space-y-16">
            {/* LAYER 1: ORCHESTRATION */}
            <motion.div {...fadeUp(0)} className="flex justify-center px-2 sm:px-0">
                <Link href="/tools/apache-airflow" className="block w-full sm:w-72">
                    <div className="glass-panel p-4 sm:p-5 border-t-4 border-red-500 text-center shadow-[0_0_30px_rgba(239,68,68,0.1)]">
                        <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                            <span className="bg-red-500 text-white text-[10px] font-bold px-3 py-0.5 rounded-full tracking-wider">
                                CONTROLLER
                            </span>
                        </div>
                        <div className="flex justify-center mb-2">
                            <ToolIcon name="Wind" className="w-8 h-8 text-red-400" />
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold text-slate-100">Apache Airflow</h3>
                        <p className="text-xs text-slate-400 mt-2 leading-relaxed">
                            &quot;Konduktor&quot; orkestra. Bertugas menyuruh Spark jalan,
                            menunggu selesai, lalu menyuruh dbt jalan.
                        </p>
                    </div>
                </Link>
            </motion.div>

            {/* Trigger lines */}
            <div className="hidden lg:flex justify-center items-start gap-2">
                <div className="flex flex-col items-center">
                    <div className="bg-slate-900 border border-red-500/50 text-red-400 text-[10px] font-mono font-bold px-3 py-0.5 rounded">
                        TRIGGER / SCHEDULE
                    </div>
                    <div className="w-px h-6 bg-red-500/30 border-dashed" />
                    <div className="flex gap-40">
                        <div className="w-px h-6 bg-red-500/20" />
                        <div className="w-px h-6 bg-red-500/20" />
                        <div className="w-px h-6 bg-red-500/20" />
                    </div>
                </div>
            </div>

            {/* Mobile trigger indicator */}
            <div className="lg:hidden flex justify-center">
                <div className="flex flex-col items-center gap-1">
                    <div className="bg-slate-900 border border-red-500/50 text-red-400 text-[9px] font-mono font-bold px-2 py-0.5 rounded">
                        TRIGGER / SCHEDULE
                    </div>
                    <ChevronDown className="w-3.5 h-3.5 text-red-400/50" />
                </div>
            </div>

            {/* LAYER 2: DATA PIPELINE (Left to Right on desktop, Top to Bottom on mobile) */}
            {/* Desktop: Horizontal grid */}
            <div className="hidden lg:grid grid-cols-[auto_1fr_auto_1fr_auto_1fr_auto_1fr_auto_1fr_auto] gap-y-6 items-stretch">
                {/* 1. SOURCES */}
                <div className="flex flex-col gap-4 justify-center">
                    <SmallCard
                        iconName="Database"
                        iconColor="text-slate-400"
                        title="PostgreSQL"
                        subtitle="Data Transaksi User"
                        accentBorder="border-l-4 border-slate-500"
                        delay={0.1}
                    />
                    <SmallCard
                        iconName="Globe"
                        iconColor="text-slate-400"
                        title="REST API"
                        subtitle="Data Mata Uang / External"
                        accentBorder="border-l-4 border-slate-500"
                        delay={0.15}
                    />
                </div>

                <FlowArrow label="CDC / Push" subLabel="Event Gen" />

                {/* 2. KAFKA */}
                <ToolCard
                    toolId="apache-kafka"
                    label="RAW BUFFER"
                    accentBorder="border-t-4 border-purple-500"
                    processDesc="Data mentah di-buffer secara real-time"
                    delay={0.2}
                />

                <FlowArrow label="Subscribe" subLabel="Micro-batch" />

                {/* 3. SPARK */}
                <ToolCard
                    toolId="apache-spark"
                    label="HEAVY COMPUTE"
                    accentBorder="border-t-4 border-orange-500"
                    processDesc="Processing Distributed (RAM Heavy)"
                    delay={0.3}
                />

                <FlowArrow label="Upsert/Merge" subLabel="Write Parquet" />

                {/* 4. ICEBERG */}
                <ToolCard
                    toolId="apache-iceberg"
                    label="WAREHOUSE"
                    accentBorder="border-t-4 border-cyan-500"
                    processDesc="Data disimpan sebagai file Parquet"
                    delay={0.4}
                />

                <FlowArrow label="Transform" subLabel="SQL Logic" />

                {/* 5. dbt */}
                <ToolCard
                    toolId="dbt"
                    label="LOGIC LAYER"
                    accentBorder="border-t-4 border-orange-600"
                    processDesc="CREATE TABLE AS SELECT..."
                    delay={0.5}
                />

                <FlowArrow label="Serve Data" subLabel="Analytics" />

                {/* 6. CONSUMPTION */}
                <div className="flex flex-col gap-4 justify-center pl-2 border-l border-slate-800 border-dashed">
                    <SmallCard
                        iconName="BarChart3"
                        iconColor="text-green-400"
                        title="Dashboard"
                        subtitle="User Bisnis (Tableau / Looker)"
                        accentBorder="border-r-4 border-green-500"
                        delay={0.55}
                    />
                    <SmallCard
                        iconName="BrainCircuit"
                        iconColor="text-pink-400"
                        title="Notebook"
                        subtitle="Data Scientist"
                        accentBorder="border-r-4 border-pink-500"
                        delay={0.6}
                    />
                </div>
            </div>

            {/* Mobile: Vertical card flow */}
            <div className="lg:hidden space-y-1 px-1">
                {/* Mobile Section Label */}
                <div className="text-center mb-4">
                    <span className="text-[10px] font-mono text-slate-500 bg-slate-900 px-3 py-1 rounded border border-slate-800">
                        DATA PIPELINE FLOW
                    </span>
                </div>

                {/* 1. SOURCES */}
                <div className="text-center mb-2">
                    <span className="text-[10px] font-mono text-slate-500">① SOURCES</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <SmallCard
                        iconName="Database"
                        iconColor="text-slate-400"
                        title="PostgreSQL"
                        subtitle="Data Transaksi User"
                        accentBorder="border-l-4 border-slate-500"
                        delay={0.1}
                    />
                    <SmallCard
                        iconName="Globe"
                        iconColor="text-slate-400"
                        title="REST API"
                        subtitle="Data Mata Uang / External"
                        accentBorder="border-l-4 border-slate-500"
                        delay={0.15}
                    />
                </div>

                <MobileFlowArrow label="CDC / Push" />

                {/* 2. KAFKA */}
                <div className="text-center mb-1">
                    <span className="text-[10px] font-mono text-slate-500">② RAW BUFFER</span>
                </div>
                <ToolCard
                    toolId="apache-kafka"
                    accentBorder="border-t-4 border-purple-500"
                    processDesc="Data mentah di-buffer secara real-time"
                    delay={0.2}
                />

                <MobileFlowArrow label="Subscribe → Micro-batch" />

                {/* 3. SPARK */}
                <div className="text-center mb-1">
                    <span className="text-[10px] font-mono text-slate-500">③ HEAVY COMPUTE</span>
                </div>
                <ToolCard
                    toolId="apache-spark"
                    accentBorder="border-t-4 border-orange-500"
                    processDesc="Processing Distributed (RAM Heavy)"
                    delay={0.3}
                />

                <MobileFlowArrow label="Upsert / Merge → Write Parquet" />

                {/* 4. ICEBERG */}
                <div className="text-center mb-1">
                    <span className="text-[10px] font-mono text-slate-500">④ WAREHOUSE</span>
                </div>
                <ToolCard
                    toolId="apache-iceberg"
                    accentBorder="border-t-4 border-cyan-500"
                    processDesc="Data disimpan sebagai file Parquet"
                    delay={0.4}
                />

                <MobileFlowArrow label="Transform → SQL Logic" />

                {/* 5. dbt */}
                <div className="text-center mb-1">
                    <span className="text-[10px] font-mono text-slate-500">⑤ LOGIC LAYER</span>
                </div>
                <ToolCard
                    toolId="dbt"
                    accentBorder="border-t-4 border-orange-600"
                    processDesc="CREATE TABLE AS SELECT..."
                    delay={0.5}
                />

                <MobileFlowArrow label="Serve Data → Analytics" />

                {/* 6. CONSUMPTION */}
                <div className="text-center mb-2">
                    <span className="text-[10px] font-mono text-slate-500">⑥ CONSUME</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                    <SmallCard
                        iconName="BarChart3"
                        iconColor="text-green-400"
                        title="Dashboard"
                        subtitle="User Bisnis (Tableau / Looker)"
                        accentBorder="border-r-4 border-green-500"
                        delay={0.55}
                    />
                    <SmallCard
                        iconName="BrainCircuit"
                        iconColor="text-pink-400"
                        title="Notebook"
                        subtitle="Data Scientist"
                        accentBorder="border-r-4 border-pink-500"
                        delay={0.6}
                    />
                </div>
            </div>

            {/* LAYER 2.5: CLOUD PLATFORM & STORAGE */}
            <motion.div {...fadeUp(0.55)}>
                <div className="glass-panel p-4 sm:p-6 bg-gradient-to-r from-indigo-950/40 via-slate-900/90 to-violet-950/40 border border-indigo-500/20 mx-auto max-w-5xl">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-indigo-900 border border-indigo-400/50 text-indigo-300 text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-1 rounded-full shadow-lg shadow-indigo-500/10 whitespace-nowrap">
                            ☁️ CLOUD PLATFORM & STORAGE
                        </span>
                    </div>

                    <p className="text-[10px] sm:text-xs text-slate-500 text-center font-mono mb-4 sm:mb-6 mt-2 sm:mt-1">
                        Semua komponen di atas berjalan di cloud. Berikut mapping-nya:
                    </p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        <div className="bg-slate-900/60 rounded-xl p-3 sm:p-4 border border-slate-800 hover:border-purple-500/30 transition-colors">
                            <div className="flex items-center gap-2 mb-2">
                                <ToolIcon name="Cloud" className="w-4 h-4 text-purple-400 flex-shrink-0" />
                                <h4 className="font-bold text-xs text-purple-300">Kafka → Confluent Cloud</h4>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed">
                                Managed Kafka. Tidak perlu maintain cluster ZooKeeper/KRaft sendiri. Auto-scaling.
                            </p>
                        </div>

                        <div className="bg-slate-900/60 rounded-xl p-3 sm:p-4 border border-slate-800 hover:border-orange-500/30 transition-colors">
                            <div className="flex items-center gap-2 mb-2">
                                <ToolIcon name="Zap" className="w-4 h-4 text-orange-400 flex-shrink-0" />
                                <h4 className="font-bold text-xs text-orange-300">Spark + Iceberg → Databricks</h4>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed">
                                Lakehouse Platform. Data Parquet disimpan di <span className="text-cyan-400 font-mono">S3 / ADLS / GCS</span>, dikelola via Delta Lake / Iceberg + Unity Catalog.
                            </p>
                        </div>

                        <div className="bg-slate-900/60 rounded-xl p-3 sm:p-4 border border-slate-800 hover:border-blue-500/30 transition-colors">
                            <div className="flex items-center gap-2 mb-2">
                                <ToolIcon name="Snowflake" className="w-4 h-4 text-blue-400 flex-shrink-0" />
                                <h4 className="font-bold text-xs text-blue-300">dbt → Snowflake / BigQuery</h4>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed">
                                Transformasi SQL di-push ke warehouse. Gold layer di-serve ke Snowflake atau BigQuery untuk BI.
                            </p>
                        </div>

                        <div className="bg-slate-900/60 rounded-xl p-3 sm:p-4 border border-slate-800 hover:border-green-500/30 transition-colors">
                            <div className="flex items-center gap-2 mb-2">
                                <ToolIcon name="BarChart3" className="w-4 h-4 text-green-400 flex-shrink-0" />
                                <h4 className="font-bold text-xs text-green-300">Dashboard → Looker / Tableau</h4>
                            </div>
                            <p className="text-[10px] text-slate-400 leading-relaxed">
                                BI tools mengambil data dari Gold layer warehouse untuk reporting dan analytics.
                            </p>
                        </div>
                    </div>

                    <div className="mt-4 sm:mt-5 bg-slate-950/60 rounded-lg p-3 border border-slate-800">
                        <div className="flex items-start gap-2">
                            <ToolIcon name="HardDrive" className="w-4 h-4 text-indigo-400 mt-0.5 flex-shrink-0" />
                            <div>
                                <h4 className="font-bold text-xs text-indigo-300 mb-1">Object Storage (Data Lake)</h4>
                                <p className="text-[10px] text-slate-400 leading-relaxed">
                                    Semua raw data dan table metadata disimpan di Object Storage:
                                    <span className="text-amber-400 font-mono"> AWS S3</span>,
                                    <span className="text-blue-400 font-mono"> Google Cloud Storage (GCS)</span>, atau
                                    <span className="text-cyan-400 font-mono"> Azure Data Lake Storage (ADLS)</span>.
                                    Format: Parquet/ORC + Table Format (Iceberg/Delta). Biaya ~$0.023/GB/bulan.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>

            {/* LAYER 3: INFRASTRUCTURE */}
            <motion.div {...fadeUp(0.6)}>
                <div className="glass-panel p-4 sm:p-6 bg-slate-900/90 border border-slate-700 mx-auto max-w-4xl">
                    <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                        <span className="bg-slate-800 border border-blue-500/50 text-blue-300 text-[10px] sm:text-xs font-bold px-3 sm:px-4 py-1 rounded-full shadow-lg whitespace-nowrap">
                            INFRASTRUCTURE FOUNDATION
                        </span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 sm:gap-8 mt-2">
                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-blue-900/20 rounded-lg border border-blue-500/20 flex-shrink-0">
                                <ToolIcon name="Ship" className="text-blue-400 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-blue-300">
                                    Kubernetes (K8s)
                                </h4>
                                <p className="text-xs text-slate-400 mt-1 leading-snug">
                                    &quot;Sistem Operasi&quot; untuk cluster. Menyediakan CPU &amp; RAM
                                    agar Spark dan Airflow bisa berjalan stabil.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-blue-900/20 rounded-lg border border-blue-500/20 flex-shrink-0">
                                <ToolIcon name="Container" className="text-blue-400 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-blue-300">Docker</h4>
                                <p className="text-xs text-slate-400 mt-1 leading-snug">
                                    Membungkus kode jadi paket (container) agar bisa dijalankan di
                                    mana saja tanpa error dependency.
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-3">
                            <div className="p-2 bg-purple-900/20 rounded-lg border border-purple-500/20 flex-shrink-0">
                                <ToolIcon name="Hammer" className="text-purple-400 w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="font-bold text-sm text-purple-300">Terraform</h4>
                                <p className="text-xs text-slate-400 mt-1 leading-snug">
                                    Membuat semua server di atas (K8s, DB) secara otomatis pakai
                                    kode script, bukan klik manual.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};
