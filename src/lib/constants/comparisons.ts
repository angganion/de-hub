export const COMPARISONS = [
    {
        category: "Cloud Data Warehouse",
        tools: ["Snowflake", "Databricks", "BigQuery", "Redshift"],
        features: [
            { name: "Management", values: ["SaaS (Zero)", "Managed PaaS", "SaaS (Zero)", "Managed PaaS"] },
            { name: "Architecture", values: ["Multi-cluster Shared Data", "Lakehouse (Spark-based)", "Serverless Distributed", "Cluster-based (MPP)"] },
            { name: "Pricing", values: ["Credit-based", "DBU + Compute", "Query volume (on-demand)", "Node-based"] },
            { name: "Best For", values: ["General Enterprise BI", "Unified AI & Data Engineering", "Google Ecosystem / Big Data", "AWS Native / Low Latency"] }
        ]
    },
    {
        category: "Workflow Orchestrators",
        tools: ["Airflow", "Dagster", "Prefect", "Mage"],
        features: [
            { name: "Configuration", values: ["Python (Imperative)", "Python (Declarative)", "Python (Functional)", "Python/SQL (Hybrid)"] },
            { name: "Data Aware?", values: ["Yes (Assets in v3)", "Yes (Asset-based)", "Partially", "Yes (Block-based)"] },
            { name: "Infrastructure", values: ["Heavy (Celery/K8s)", "Light (Local/Cloud)", "Light (Agentless)", "Light (Docker)"] },
            { name: "Testing", values: ["DAG validation + pytest", "Built-in asset tests", "Flow-level testing", "Block-level testing"] },
            { name: "Best For", values: ["Complex Enterprise ETL", "Data-centric / Modern ML", "Fast Prototyping / Cloud-native", "Solo devs / Quick start"] }
        ]
    },
    {
        category: "Table Formats",
        tools: ["Iceberg", "Delta Lake", "Hudi"],
        features: [
            { name: "Origin", values: ["Netflix", "Databricks", "Uber"] },
            { name: "ACID Support", values: ["Strong", "Strong", "Strong"] },
            { name: "Delete Support", values: ["Merge-on-Read / Copy-on-Write", "Copy-on-Write (+ Deletion Vectors)", "Merge-on-Read"] },
            { name: "Partition Evolution", values: ["Yes (hidden partitioning)", "Manual", "Limited"] },
            { name: "Multi-Engine", values: ["Excellent (Spark, Trino, Flink)", "Strong (Spark focus)", "Good (Spark, Flink)"] },
            { name: "Best For", values: ["Multi-engine Analytics", "Databricks/Spark focus", "Streaming / Fast Upserts"] }
        ]
    },
    // ── NEW COMPARISON TABLES ────────────────────────────────
    {
        category: "Batch vs Stream Processing",
        tools: ["Batch Processing", "Micro-Batch", "True Streaming"],
        features: [
            { name: "Latency", values: ["Minutes to hours", "Seconds to minutes", "Milliseconds to seconds"] },
            { name: "Throughput", values: ["Very High", "High", "Medium-High"] },
            { name: "Complexity", values: ["Low", "Medium", "High"] },
            { name: "State Mgmt", values: ["Simple (files/tables)", "Moderate (checkpoints)", "Complex (stateful operators)"] },
            { name: "Tools", values: ["Spark Batch, dbt, Hive", "Spark Structured Streaming", "Flink, Kafka Streams"] },
            { name: "Use Case", values: ["Daily reports, data warehouse loads", "Near real-time dashboards", "Fraud detection, live recommendations"] },
            { name: "Cost", values: ["Low (scheduled compute)", "Medium", "High (always-on compute)"] }
        ]
    },
    {
        category: "Row vs Columnar Storage",
        tools: ["Row-Oriented", "Column-Oriented"],
        features: [
            { name: "Format Examples", values: ["CSV, JSON, MySQL/PostgreSQL rows", "Parquet, ORC, BigQuery, Redshift"] },
            { name: "Read Pattern", values: ["Full row reads (SELECT *)", "Column subset reads (SELECT a, b)"] },
            { name: "Write Pattern", values: ["Fast single-row inserts", "Batch writes optimized"] },
            { name: "Compression", values: ["Poor (mixed data types per block)", "Excellent (same types compress well)"] },
            { name: "Best For", values: ["OLTP / Transactional workloads", "OLAP / Analytics workloads"] },
            { name: "Scan Efficiency", values: ["Must read entire rows", "Only reads needed columns (I/O savings)"] }
        ]
    },
    {
        category: "SQL vs NoSQL Databases",
        tools: ["Relational (SQL)", "Document (NoSQL)", "Key-Value (NoSQL)", "Wide-Column (NoSQL)"],
        features: [
            { name: "Examples", values: ["PostgreSQL, MySQL", "MongoDB, DynamoDB (doc mode)", "Redis, DynamoDB", "Cassandra, HBase"] },
            { name: "Schema", values: ["Rigid (schema-on-write)", "Flexible (schema-on-read)", "None (binary blobs)", "Flexible (column families)"] },
            { name: "Joins", values: ["Native (powerful)", "Limited / manual", "None", "None / manual"] },
            { name: "Consistency", values: ["Strong (ACID)", "Tunable", "Eventual", "Tunable"] },
            { name: "Scale Pattern", values: ["Vertical (+ read replicas)", "Horizontal (sharding)", "Horizontal", "Horizontal (distributed)"] },
            { name: "Best For", values: ["Complex queries, transactions", "Variable schema, nested data", "Caching, sessions", "High-volume time-series, IoT"] }
        ]
    },
    {
        category: "Kafka vs Pulsar vs Redpanda",
        tools: ["Apache Kafka", "Apache Pulsar", "Redpanda"],
        features: [
            { name: "Architecture", values: ["Broker + ZooKeeper (or KRaft)", "Broker + BookKeeper + ZooKeeper", "Single binary (no JVM)"] },
            { name: "Language", values: ["Java/Scala (JVM)", "Java (JVM)", "C++ (no JVM)"] },
            { name: "Performance", values: ["Very High", "High", "Very High (lower latency)"] },
            { name: "Multi-Tenancy", values: ["Limited", "Native (namespaces)", "Limited"] },
            { name: "Tiered Storage", values: ["Via plugins", "Native", "Native (Shadow Indexing)"] },
            { name: "Kafka API Compatible", values: ["Native", "Via adapter", "100% compatible"] },
            { name: "Best For", values: ["Enterprise standard, ecosystem", "Multi-tenant, geo-replication", "Kafka replacement, simpler ops"] }
        ]
    },
    {
        category: "ETL vs ELT vs Reverse ETL",
        tools: ["ETL", "ELT", "Reverse ETL"],
        features: [
            { name: "Transform Location", values: ["Staging server / ETL engine", "Inside the data warehouse", "Warehouse → Operational tools"] },
            { name: "Data Flow", values: ["Source → Transform → Warehouse", "Source → Warehouse → Transform", "Warehouse → CRM/SaaS/Ads"] },
            { name: "Tools", values: ["Informatica, Talend, SSIS", "Fivetran + dbt, Airbyte + dbt", "Census, Hightouch, Polytomic"] },
            { name: "Scalability", values: ["Limited by ETL server", "Scales with warehouse compute", "Limited by destination APIs"] },
            { name: "Flexibility", values: ["Complex custom logic", "SQL-first, declarative", "Audience/segment syncing"] },
            { name: "Best For", values: ["Legacy systems, on-prem", "Modern cloud-native stacks", "Activating data in business tools"] }
        ]
    },
    {
        category: "Data Warehouse vs Data Lake vs Lakehouse",
        tools: ["Data Warehouse", "Data Lake", "Data Lakehouse"],
        features: [
            { name: "Storage Format", values: ["Proprietary / optimized", "Open formats (raw files)", "Open table formats (Iceberg/Delta)"] },
            { name: "Schema", values: ["Schema-on-write (strict)", "Schema-on-read (flexible)", "Schema enforcement + evolution"] },
            { name: "Data Types", values: ["Structured only", "Structured + Semi + Unstructured", "All types with ACID"] },
            { name: "ACID Transactions", values: ["Yes", "No (without table formats)", "Yes"] },
            { name: "Cost", values: ["High (proprietary compute)", "Low (object storage)", "Medium (object storage + compute)"] },
            { name: "Query Performance", values: ["Excellent", "Poor without optimization", "Good to Excellent"] },
            { name: "Governance", values: ["Built-in", "Manual / external tools", "Built-in (Unity Catalog, etc.)"] },
            { name: "Best For", values: ["BI & reporting", "Data science, raw archiving", "Unified analytics + AI + BI"] }
        ]
    },
    {
        category: "Replication Strategies",
        tools: ["Single-Leader", "Multi-Leader", "Leaderless"],
        features: [
            { name: "Write Path", values: ["All writes → 1 leader", "Writes to any leader", "Writes to any node (quorum)"] },
            { name: "Consistency", values: ["Strong (synchronous) or Eventual", "Eventual (conflict resolution needed)", "Eventual (quorum-based)"] },
            { name: "Conflict Handling", values: ["No write conflicts", "Last-write-wins / CRDTs / merge", "Read repair / anti-entropy"] },
            { name: "Latency", values: ["Low reads, single-point writes", "Low writes from any region", "Low reads + writes (tunable)"] },
            { name: "Fault Tolerance", values: ["Failover required on leader crash", "Tolerant to individual leader failure", "Tolerant to node failures (quorum)"] },
            { name: "Examples", values: ["PostgreSQL, MySQL, Kafka", "CouchDB, Dynamo (multi-DC)", "Cassandra, Riak, DynamoDB"] },
            { name: "Best For", values: ["Most applications (default)", "Multi-region / offline-capable", "High availability at scale"] }
        ]
    },
    {
        category: "Airflow vs Dagster vs Prefect vs Mage",
        tools: ["Apache Airflow", "Dagster", "Prefect", "Mage"],
        features: [
            { name: "Core Abstraction", values: ["DAG (tasks + deps)", "Asset (data product)", "Flow (Python function)", "Pipeline (blocks)"] },
            { name: "Scheduling", values: ["Cron + Assets (v3)", "Cron + Asset materializations", "Cron + Event-based", "Cron + Event triggers"] },
            { name: "Testing", values: ["pytest + DAG validation", "Built-in asset/op testing", "Flow-level unit tests", "Block-level testing"] },
            { name: "UI/UX", values: ["Functional (mature)", "Modern (asset lineage graph)", "Clean (minimal)", "Modern (notebook-like)"] },
            { name: "Python Style", values: ["Imperative + Taskflow", "Declarative (assets)", "Functional (decorators)", "Imperative (blocks)"] },
            { name: "Community Size", values: ["Very Large (10+ years)", "Growing (2019+)", "Growing (2018+)", "Small (2022+)"] },
            { name: "Cloud Offering", values: ["Astronomer / MWAA / Composer", "Dagster Cloud", "Prefect Cloud", "Mage Cloud"] },
            { name: "Best For", values: ["Enterprise, complex ETL", "Data-centric, ML pipelines", "Quick start, cloud-native", "Solo devs, rapid prototyping"] }
        ]
    }
];
