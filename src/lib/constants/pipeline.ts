import { PipelineNode, PipelineConnection } from "@/types";

export const PIPELINE_NODES: PipelineNode[] = [
    // Orchestration (Layer Above)
    { id: "node-airflow", toolId: "apache-airflow", x: 50, y: 15 },

    // Data Flow (Layer Middle)
    { id: "node-sources", toolId: "sources", x: 10, y: 50, label: "SOURCES" },
    { id: "node-kafka", toolId: "apache-kafka", x: 25, y: 50, label: "INGESTION" },
    { id: "node-spark", toolId: "apache-spark", x: 40, y: 50, label: "PROCESSING" },
    { id: "node-iceberg", toolId: "apache-iceberg", x: 55, y: 50, label: "STORAGE" },
    { id: "node-dbt", toolId: "dbt", x: 70, y: 50, label: "TRANSFORMATION" },
    { id: "node-consume", toolId: "consumption", x: 85, y: 50, label: "CONSUMPTION" },

    // Infrastructure (Layer Below)
    { id: "node-infra", toolId: "infrastructure", x: 50, y: 85, label: "INFRASTRUCTURE" },
];

export const PIPELINE_CONNECTIONS: PipelineConnection[] = [
    // Orchestrator triggers
    { from: "node-airflow", to: "node-kafka", color: "red-500", isDashed: true, label: "TRIGGER" },
    { from: "node-airflow", to: "node-spark", color: "red-500", isDashed: true },
    { from: "node-airflow", to: "node-dbt", color: "red-500", isDashed: true },

    // Main Flow
    { from: "node-sources", to: "node-kafka", label: "CDC / Push", subLabel: "Event Gen" },
    { from: "node-kafka", to: "node-spark", label: "Subscribe", subLabel: "Micro-batch" },
    { from: "node-spark", to: "node-iceberg", label: "Upsert/Merge", subLabel: "Write Parquet" },
    { from: "node-iceberg", to: "node-dbt", label: "Transform", subLabel: "SQL Logic" },
    { from: "node-dbt", to: "node-consume", label: "Serve Data", subLabel: "Analytics" },

    // Infra support
    { from: "node-infra", to: "node-spark", color: "slate-500", isDashed: true, label: "HOST / COMPUTE" },
];
