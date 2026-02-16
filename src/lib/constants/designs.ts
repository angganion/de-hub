export interface SystemDesign {
    id: string;
    title: string;
    subtitle: string;
    difficulty: "Medium" | "Hard" | "Expert";
    estimatedTime: string;
    description: string;
    requirements: {
        functional: string[];
        nonFunctional: string[];
    };
    architecture: {
        components: { name: string; technology: string; purpose: string }[];
        dataFlow: string[];
    };
    keyDecisions: { decision: string; reasoning: string }[];
    failureModes: { failure: string; mitigation: string }[];
    scalingStrategy: string;
    costConsiderations: string;
    alternatives: string[];
    tags: string[];
}

export const SYSTEM_DESIGNS: SystemDesign[] = [
    {
        id: "fraud-detection",
        title: "Real-Time Fraud Detection Pipeline",
        subtitle: "Sub-second fraud scoring for payment transactions",
        difficulty: "Expert",
        estimatedTime: "45 min",
        description: "Design a real-time pipeline that scores every payment transaction for fraud risk within 500ms, processes 50K transactions/second, and feeds both real-time blocking and batch model retraining.",
        requirements: {
            functional: [
                "Score every transaction in <500ms",
                "Block high-risk transactions before settlement",
                "Feed approved/rejected data back for model retraining",
                "Support rule-based + ML-based detection",
                "Maintain audit trail for compliance"
            ],
            nonFunctional: [
                "50K transactions/second throughput",
                "99.99% availability (financial system)",
                "<500ms end-to-end latency",
                "Zero data loss (financial compliance)",
                "PCI DSS compliance"
            ]
        },
        architecture: {
            components: [
                { name: "Payment Gateway", technology: "REST API", purpose: "Entry point — receives transaction events" },
                { name: "Event Bus", technology: "Apache Kafka", purpose: "Durable message buffer with exactly-once semantics" },
                { name: "Stream Processor", technology: "Apache Flink", purpose: "Real-time feature computation + model scoring" },
                { name: "Feature Store", technology: "Redis Cluster", purpose: "<10ms feature lookups (user history, device fingerprint)" },
                { name: "ML Model", technology: "ONNX Runtime", purpose: "Fraud scoring model served via Flink embedded inference" },
                { name: "Decision Engine", technology: "Custom Rules Engine", purpose: "Combines ML score + business rules for final decision" },
                { name: "Audit Store", technology: "Apache Iceberg", purpose: "Immutable audit trail for all decisions" },
                { name: "Training Pipeline", technology: "Spark + MLflow", purpose: "Batch model retraining on labeled outcomes" }
            ],
            dataFlow: [
                "Transaction → Kafka (payment_events topic)",
                "Flink reads event, enriches with features from Redis",
                "Flink runs ONNX model inference inline",
                "Decision engine applies business rules",
                "Result → Kafka (decisions topic) → Payment Gateway",
                "All events + decisions → Iceberg for audit + retraining",
                "Weekly: Spark retrains model on labeled outcomes → MLflow"
            ]
        },
        keyDecisions: [
            { decision: "Flink over Spark Streaming", reasoning: "True event-time processing, lower latency, exactly-once with Kafka" },
            { decision: "Redis for feature serving", reasoning: "<10ms lookups required; DynamoDB adds 5-15ms network latency" },
            { decision: "Inline model inference in Flink", reasoning: "Avoids network hop to external model server; ONNX Runtime gives <5ms inference" },
            { decision: "Kafka with exactly-once", reasoning: "Financial system — cannot afford to miss or double-process transactions" },
            { decision: "Iceberg for audit trail", reasoning: "Immutable, time-travel enabled, compliant with financial regulations" }
        ],
        failureModes: [
            { failure: "Redis feature store unavailable", mitigation: "Fallback to rule-based scoring only; alert team; Redis Sentinel for HA" },
            { failure: "Flink checkpoint failure", mitigation: "Exactly-once recovery from last successful checkpoint; Kafka replay" },
            { failure: "Model serves stale predictions", mitigation: "Model versioning + A/B testing; canary deployment for new models" },
            { failure: "Kafka broker goes down", mitigation: "Replication factor 3, min.insync.replicas=2, multi-AZ deployment" }
        ],
        scalingStrategy: "Kafka partitioned by merchant_id (12→24 partitions for 2x scale). Flink auto-scales task parallelism. Redis Cluster shards by user_id. Horizontal scaling across all components.",
        costConsiderations: "Primary cost driver is Flink compute (24/7 streaming). Redis memory costs grow with user base. Iceberg storage grows linearly but is cheap on S3. Estimated: $15K-25K/month for 50K TPS.",
        alternatives: ["AWS Kinesis + Lambda (serverless but higher latency)", "Google Cloud Dataflow (managed Beam, good for GCP shops)", "Spark Structured Streaming (higher latency but simpler ops)"],
        tags: ["Kafka", "Flink", "Redis", "ML", "Real-time", "FinTech"]
    },
    {
        id: "clickstream",
        title: "E-Commerce Clickstream Analytics",
        subtitle: "100K events/sec for real-time dashboards + historical analysis",
        difficulty: "Hard",
        estimatedTime: "40 min",
        description: "Design a clickstream analytics platform for a large e-commerce site that captures all user interactions, computes real-time metrics (live users, conversion funnels), and stores data for historical cohort analysis.",
        requirements: {
            functional: [
                "Capture page views, clicks, add-to-cart, purchases",
                "Real-time dashboard: live users, pages/sec, conversion rate",
                "Funnel analysis: where do users drop off?",
                "Cohort retention analysis (weekly, monthly)",
                "A/B test result reporting"
            ],
            nonFunctional: [
                "100K events/second peak load",
                "<5 second dashboard latency",
                "2-year data retention for historical analysis",
                "Schema evolution support",
                "GDPR compliance (user deletion)"
            ]
        },
        architecture: {
            components: [
                { name: "Event SDK", technology: "JavaScript SDK", purpose: "Client-side event capture with batching" },
                { name: "Event Gateway", technology: "API Gateway + Lambda", purpose: "Event validation and initial enrichment" },
                { name: "Message Bus", technology: "Apache Kafka", purpose: "Durable event stream partitioned by session_id" },
                { name: "Real-Time Layer", technology: "Apache Flink", purpose: "Sessionization, real-time aggregations, funnel computation" },
                { name: "Hot Store", technology: "Apache Druid", purpose: "Sub-second OLAP queries for real-time dashboards" },
                { name: "Cold Store", technology: "Iceberg on S3", purpose: "Full event history for cohort analysis and ML" },
                { name: "Query Engine", technology: "Trino/StarRocks", purpose: "Ad-hoc SQL queries on Iceberg tables" },
                { name: "Orchestration", technology: "Apache Airflow", purpose: "Batch compaction, data quality, retention management" }
            ],
            dataFlow: [
                "Browser SDK batches events → API Gateway",
                "Gateway validates schema, enriches with server timestamp → Kafka",
                "Flink: sessionizes events, computes real-time metrics → Druid",
                "Flink: also writes raw events → Iceberg (append mode)",
                "Airflow: hourly compaction of Iceberg small files",
                "Airflow: daily data quality checks + GDPR deletion jobs",
                "Trino: analysts query Iceberg for cohort/retention analysis"
            ]
        },
        keyDecisions: [
            { decision: "Dual hot/cold storage (Druid + Iceberg)", reasoning: "Druid for sub-second dashboards; Iceberg for cheap, flexible historical analysis. Different access patterns require different stores." },
            { decision: "Flink for sessionization", reasoning: "Event-time processing with watermarks handles out-of-order events correctly; session windows with gap detection" },
            { decision: "Kafka partitioned by session_id", reasoning: "Ensures all events for a session go to the same Flink partition for stateful processing" },
            { decision: "Iceberg over Delta Lake", reasoning: "Better partition evolution, vendor-neutral, native GDPR deletion support via position deletes" }
        ],
        failureModes: [
            { failure: "Event SDK offline/blocked (ad blockers)", mitigation: "Server-side tracking fallback for critical events (purchases, signups)" },
            { failure: "Flink lag during traffic spike (Black Friday)", mitigation: "Auto-scaling Flink parallelism; Kafka retention as buffer; degrade to lower granularity" },
            { failure: "Druid ingestion failure", mitigation: "Kafka replay from offset; Druid real-time + batch ingestion redundancy" }
        ],
        scalingStrategy: "Kafka: partition by session_id, scale brokers horizontally. Flink: auto-scale task managers. Druid: add historical nodes for query capacity. S3/Iceberg: unlimited object storage scaling.",
        costConsiderations: "Druid is the primary cost driver (in-memory for sub-second queries). Iceberg on S3 is extremely cheap ($23/TB/month). Total estimate: $8K-15K/month for 100K events/sec with 2-year retention.",
        alternatives: ["Snowflake Streaming (simpler ops, higher per-query cost)", "BigQuery Streaming + BI Engine (GCP-native)", "ClickHouse (self-hosted, very fast OLAP)"],
        tags: ["Kafka", "Flink", "Iceberg", "Druid", "Analytics", "E-Commerce"]
    },
    {
        id: "cdc-pipeline",
        title: "CDC Pipeline: OLTP → Lakehouse",
        subtitle: "Real-time database replication with schema evolution",
        difficulty: "Hard",
        estimatedTime: "35 min",
        description: "Design a Change Data Capture pipeline that replicates 50 tables from a MySQL production database to an Iceberg-based lakehouse, supporting schema evolution, exactly-once delivery, and near-real-time freshness.",
        requirements: {
            functional: [
                "Replicate all DML changes (INSERT, UPDATE, DELETE) in near-real-time",
                "Handle DDL changes (new columns, type changes) automatically",
                "Support initial full-load + incremental sync",
                "Maintain full change history (SCD Type 2 optional)",
                "Provide lineage and freshness monitoring"
            ],
            nonFunctional: [
                "< 5 minute end-to-end latency",
                "50 tables, largest table 500M rows",
                "Exactly-once delivery guarantees",
                "Minimal impact on production database",
                "Schema evolution without pipeline restarts"
            ]
        },
        architecture: {
            components: [
                { name: "Source DB", technology: "MySQL 8.0", purpose: "Production OLTP database with binlog enabled" },
                { name: "CDC Connector", technology: "Debezium", purpose: "Reads MySQL binlog and emits change events" },
                { name: "Schema Registry", technology: "Confluent Schema Registry", purpose: "Manages Avro schemas and enforces compatibility" },
                { name: "Message Bus", technology: "Apache Kafka", purpose: "Durable transport layer with per-table topics" },
                { name: "Stream Processor", technology: "Apache Flink / Kafka Connect", purpose: "Transforms CDC events and writes to Iceberg" },
                { name: "Target Store", technology: "Apache Iceberg on S3", purpose: "Lakehouse tables with ACID, time travel, schema evolution" },
                { name: "Orchestration", technology: "Airflow", purpose: "Compaction, quality checks, freshness monitoring" },
                { name: "Catalog", technology: "AWS Glue Catalog / Nessie", purpose: "Iceberg table metadata management" }
            ],
            dataFlow: [
                "MySQL binlog → Debezium (reads log-based CDC, zero-impact)",
                "Debezium → Kafka (one topic per table, Avro format)",
                "Schema Registry: validates and evolves schemas per topic",
                "Flink/Kafka Connect: reads CDC events, applies UPSERT to Iceberg",
                "Iceberg: MERGE-ON-READ for fast writes, periodic compaction",
                "Airflow: hourly compaction job, daily freshness/quality checks",
                "Consumers: Trino/Spark for downstream analytics"
            ]
        },
        keyDecisions: [
            { decision: "Debezium (log-based) over query-based CDC", reasoning: "Zero production impact, captures all changes including deletes, lower latency" },
            { decision: "One Kafka topic per table", reasoning: "Isolates schema evolution; allows independent consumer scaling per table" },
            { decision: "Avro + Schema Registry", reasoning: "Compact serialization, backward/forward compatibility, automatic schema evolution" },
            { decision: "Iceberg MERGE-ON-READ", reasoning: "Faster writes for CDC workload; compaction converts to efficient read format in background" },
            { decision: "Flink over Kafka Connect S3 Sink", reasoning: "Flink provides exactly-once Iceberg writes; Kafka Connect S3 Sink doesn't support UPSERT natively" }
        ],
        failureModes: [
            { failure: "Debezium connector crash", mitigation: "Connector stores binlog offset in Kafka; auto-restart picks up from last position" },
            { failure: "Schema breaking change (column drop/rename)", mitigation: "Schema Registry blocks incompatible changes; alert data team for manual review" },
            { failure: "Kafka topic gets too large", mitigation: "Compacted topics for CDC (keep latest per key); configure retention policy" },
            { failure: "Iceberg small files problem", mitigation: "Hourly compaction job via Airflow; Iceberg's built-in file optimization" }
        ],
        scalingStrategy: "Debezium scales per-table (one task per table). Kafka partitioned by primary key. Flink auto-scales by table volume. Iceberg on S3 scales storage infinitely.",
        costConsiderations: "Kafka is the main cost driver (persistent storage of CDC events). Debezium is free (open-source). S3 + Iceberg is very cheap. Total: $3K-8K/month depending on change volume.",
        alternatives: ["Fivetran/Airbyte (managed CDC, less control, higher cost)", "AWS DMS (AWS-native, limited schema evolution)", "Striim (commercial, better GUI, expensive)"],
        tags: ["CDC", "Debezium", "Kafka", "Iceberg", "MySQL", "Schema Evolution"]
    },
    {
        id: "feature-store",
        title: "ML Feature Store",
        subtitle: "Serving features for batch training + real-time inference",
        difficulty: "Expert",
        estimatedTime: "45 min",
        description: "Design a feature store that serves 500+ features for 10M+ entities, supporting both batch training (point-in-time correct) and real-time inference (<10ms latency) for multiple ML teams.",
        requirements: {
            functional: [
                "Register, version, and discover features via metadata catalog",
                "Serve features for real-time inference with <10ms latency",
                "Generate point-in-time correct training datasets",
                "Support feature backfills without affecting production",
                "Monitor feature freshness and data drift"
            ],
            nonFunctional: [
                "10M+ entities, 500+ features",
                "<10ms p99 latency for online serving",
                "Training dataset generation for 100M+ rows",
                "Feature freshness SLA: real-time features <1 min, batch <1 hour",
                "99.99% availability for online store"
            ]
        },
        architecture: {
            components: [
                { name: "Feature Registry", technology: "Custom + Git", purpose: "Feature definitions, metadata, ownership, lineage" },
                { name: "Batch Compute", technology: "Apache Spark", purpose: "Compute batch features from warehouse/lake" },
                { name: "Stream Compute", technology: "Apache Flink", purpose: "Compute real-time features from event streams" },
                { name: "Offline Store", technology: "Iceberg on S3", purpose: "Historical feature storage for training data generation" },
                { name: "Online Store", technology: "Redis Cluster", purpose: "Low-latency feature serving for inference" },
                { name: "Serving API", technology: "gRPC / FastAPI", purpose: "Unified API for feature retrieval" },
                { name: "Monitoring", technology: "Prometheus + Grafana", purpose: "Feature freshness, drift detection, latency tracking" }
            ],
            dataFlow: [
                "Feature definitions registered in Git-based registry",
                "Batch features: Spark reads from Iceberg, computes features, writes to offline store",
                "Materialization: Batch features synced to Redis for online serving",
                "Real-time features: Flink reads from Kafka, computes features, writes to Redis + Iceberg",
                "Training: Point-in-time join across offline store features using entity_id + timestamp",
                "Inference: gRPC API reads from Redis, returns feature vector in <10ms",
                "Monitoring: track staleness, drift, and null rates per feature"
            ]
        },
        keyDecisions: [
            { decision: "Separate online/offline stores", reasoning: "Different access patterns: online needs <10ms lookups, offline needs efficient scans for TB-scale training data" },
            { decision: "Redis Cluster over DynamoDB", reasoning: "Consistently <5ms at p99; DynamoDB has tail latency issues at high throughput" },
            { decision: "Git-based feature registry", reasoning: "Feature definitions are code — they should be versioned, reviewed, and CI/CD-tested" },
            { decision: "Point-in-time joins for training", reasoning: "Prevents temporal leakage (using future features to predict past events)" }
        ],
        failureModes: [
            { failure: "Redis cluster partition", mitigation: "Redis Sentinel + automatic failover; graceful degradation to cached features" },
            { failure: "Feature computation job fails", mitigation: "Stale feature detection alerts; fallback to last-known-good feature values with staleness tag" },
            { failure: "Training-serving skew", mitigation: "Same computation code for batch and streaming; automated skew detection comparing offline vs online feature distributions" }
        ],
        scalingStrategy: "Redis Cluster scales horizontally by entity sharding. Spark auto-scales for batch compute. Flink auto-scales for streaming. Iceberg on S3 for unlimited offline storage.",
        costConsiderations: "Redis memory is the primary cost driver ($3-5K/month for 10M entities × 500 features). Spark compute costs depend on frequency. Optimize by tiering: hot features in Redis, warm in DynamoDB, cold in S3.",
        alternatives: ["Feast (open-source framework)", "Tecton (managed feature platform)", "Databricks Feature Store (Databricks-native)", "Amazon SageMaker Feature Store"],
        tags: ["ML", "Feature Store", "Redis", "Spark", "Flink", "Real-time"]
    },
    {
        id: "multi-region",
        title: "Multi-Region Data Platform",
        subtitle: "Cross-region replication with disaster recovery",
        difficulty: "Expert",
        estimatedTime: "45 min",
        description: "Design a data platform that operates across US-East and EU-West regions, maintaining data residency compliance (GDPR), enabling cross-region analytics, and providing <1 hour RTO for disaster recovery.",
        requirements: {
            functional: [
                "Ingest data in the region where it originates",
                "EU data stays in EU (GDPR data residency)",
                "Global analytics across both regions",
                "Disaster recovery with <1 hour RTO",
                "Consistent metric definitions across regions"
            ],
            nonFunctional: [
                "RPO < 15 minutes (max data loss in disaster)",
                "RTO < 1 hour (recovery time objective)",
                "Cross-region query latency < 30 seconds",
                "Cost-efficient (avoid full data duplication)",
                "Automated failover"
            ]
        },
        architecture: {
            components: [
                { name: "Regional Ingestion", technology: "Kafka (per-region)", purpose: "Region-local event ingestion" },
                { name: "Regional Lake", technology: "S3/GCS (per-region)", purpose: "Region-local data storage" },
                { name: "Regional Warehouse", technology: "Snowflake (per-region)", purpose: "Region-local compute and analytics" },
                { name: "Replication", technology: "Kafka MirrorMaker 2", purpose: "Cross-region event replication (non-PII only)" },
                { name: "Global Catalog", technology: "Unity Catalog / DataHub", purpose: "Unified metadata across regions" },
                { name: "Global Query", technology: "Snowflake Data Sharing", purpose: "Cross-region queries without data movement" },
                { name: "Orchestration", technology: "Airflow (per-region + global)", purpose: "Regional and cross-region pipeline management" },
                { name: "DR Automation", technology: "Terraform + Custom Scripts", purpose: "Automated failover and recovery" }
            ],
            dataFlow: [
                "Data originates in region → regional Kafka → regional S3/Iceberg",
                "Non-PII data replicated to partner region via MirrorMaker (15-min lag)",
                "PII data NEVER leaves originating region (GDPR compliance)",
                "Regional Airflow processes local data into gold tables",
                "Global analytics via Snowflake Data Sharing (no data copying)",
                "DR: standby region promoted via Terraform, DNS failover, Kafka replay"
            ]
        },
        keyDecisions: [
            { decision: "Active-passive over active-active", reasoning: "Active-active creates consistency challenges. Active-passive with fast failover is simpler and sufficient for our RTO." },
            { decision: "Non-PII replication only", reasoning: "GDPR requires EU data residency. Replicate aggregated/anonymized data for global analytics." },
            { decision: "Snowflake Data Sharing for cross-region", reasoning: "Zero-copy cross-region queries; no data duplication costs" },
            { decision: "15-minute RPO via Kafka replication", reasoning: "MirrorMaker 2 provides async replication with configurable lag; 15-min balances cost and RPO" }
        ],
        failureModes: [
            { failure: "Primary region outage", mitigation: "Automated DNS failover. Kafka consumers in standby region start from replicated offset. RTO < 1 hour." },
            { failure: "Cross-region replication lag spikes", mitigation: "Monitor MirrorMaker consumer lag. Alert if >15 min. Increase replication parallelism." },
            { failure: "GDPR violation (PII leaked cross-region)", mitigation: "PII classification at ingestion. Kafka topic-level ACLs prevent cross-region replication of PII topics." }
        ],
        scalingStrategy: "Each region scales independently. Cross-region bandwidth is the bottleneck — optimize by replicating only aggregated data and metadata, not raw events.",
        costConsiderations: "Cross-region data transfer is expensive ($0.02-0.09/GB). Minimize by replicating summaries, not raw data. Standby region costs ~30% of primary (compute scaled down, storage replicated).",
        alternatives: ["CockroachDB (multi-region database, simpler but limited to structured data)", "Databricks Unity Catalog (multi-region Lakehouse)", "BigQuery Omni (multi-cloud analytics)"],
        tags: ["Multi-Region", "Disaster Recovery", "GDPR", "Snowflake", "Kafka"]
    },
    {
        id: "iot-pipeline",
        title: "IoT Sensor Data Lake",
        subtitle: "Processing 1M+ sensor readings per minute",
        difficulty: "Hard",
        estimatedTime: "40 min",
        description: "Design a data platform for an IoT fleet of 100K sensors sending telemetry every second, supporting real-time anomaly detection, predictive maintenance, and historical trend analysis.",
        requirements: {
            functional: [
                "Ingest telemetry from 100K sensors (~1M events/minute)",
                "Real-time anomaly detection (temperature spikes, sensor failures)",
                "Predictive maintenance alerts based on degradation patterns",
                "Historical trend analysis for engineering team",
                "Device management (registration, health monitoring)"
            ],
            nonFunctional: [
                "1M+ events/minute sustained throughput",
                "<30 second anomaly detection latency",
                "5-year data retention (regulatory requirement)",
                "Cost-optimized storage for massive data volume",
                "Handle out-of-order and late-arriving data"
            ]
        },
        architecture: {
            components: [
                { name: "IoT Gateway", technology: "AWS IoT Core / MQTT Broker", purpose: "Ingests MQTT messages from sensors" },
                { name: "Message Bus", technology: "Apache Kafka", purpose: "Durable event stream, buffering between producers and consumers" },
                { name: "Stream Processing", technology: "Apache Flink", purpose: "Real-time aggregations, anomaly detection, sessionization" },
                { name: "Anomaly Engine", technology: "Flink + ML Model", purpose: "Z-score anomaly detection + trained model for predictive maintenance" },
                { name: "Hot Store", technology: "TimescaleDB", purpose: "Recent data (30 days) for operational dashboards" },
                { name: "Cold Store", technology: "Iceberg on S3", purpose: "Full history (5 years) partitioned by date + sensor_type" },
                { name: "Query Engine", technology: "Trino", purpose: "Ad-hoc queries across hot + cold stores" },
                { name: "Alerting", technology: "PagerDuty + Grafana", purpose: "Real-time anomaly alerts to operations team" }
            ],
            dataFlow: [
                "Sensors → MQTT → IoT Gateway → Kafka (sensor_events topic)",
                "Flink: real-time windowed aggregations (1-min, 5-min, 1-hour)",
                "Flink: anomaly detection using sliding windows + ML model",
                "Anomalies → Kafka (alerts topic) → PagerDuty / Grafana",
                "Aggregated metrics → TimescaleDB (30-day retention)",
                "Raw events → Iceberg on S3 (5-year retention, tiered storage)",
                "Airflow: daily partition compaction + archival from hot to cold"
            ]
        },
        keyDecisions: [
            { decision: "MQTT over HTTP for sensors", reasoning: "MQTT is designed for constrained IoT devices — lower bandwidth, persistent connections, QoS levels" },
            { decision: "TimescaleDB for hot storage", reasoning: "Purpose-built for time-series data; native compression, continuous aggregates, excellent query performance on recent data" },
            { decision: "Iceberg with storage tiering", reasoning: "Recent partitions on S3 Standard, older on Glacier; partition evolution from hourly to daily as data ages" },
            { decision: "Sliding windows for anomaly detection", reasoning: "Detects gradual degradation (not just spikes) by comparing current window to historical baseline" }
        ],
        failureModes: [
            { failure: "Sensor goes offline", mitigation: "Heartbeat monitoring in Flink; alert if sensor silent for >5 minutes; dead-letter queue for late data" },
            { failure: "Data burst during incident", mitigation: "Kafka acts as buffer; Flink backpressure prevents OOM; auto-scale Flink task managers" },
            { failure: "False positive anomalies", mitigation: "Tunable thresholds per sensor type; human-in-the-loop feedback loop to retrain model" }
        ],
        scalingStrategy: "Kafka partitioned by sensor_id hash. Flink scales with parallelism matching Kafka partitions. TimescaleDB hypertable auto-partitions by time. S3/Iceberg scales storage infinitely.",
        costConsiderations: "Storage is the main cost at IoT scale (1M events/min × 5 years = PBs). Iceberg + S3 Glacier brings storage to <$4/TB/month for archived data. Compute: Flink ~$5K/month, TimescaleDB ~$2K/month.",
        alternatives: ["AWS IoT Analytics (fully managed, limited flexibility)", "InfluxDB (time-series native, struggles at PB scale)", "Azure IoT Hub + Data Explorer (Azure-native stack)"],
        tags: ["IoT", "Kafka", "Flink", "TimescaleDB", "Iceberg", "Anomaly Detection"]
    }
];
