import { GlossaryTerm } from "@/types";

export const GLOSSARY: GlossaryTerm[] = [
    // ── Database & Storage ───────────────────────────────────
    {
        term: "ACID",
        definition: "Atomicity, Consistency, Isolation, Durability. A set of properties that guarantee database transactions are processed reliably, even in the event of crashes or concurrent access.",
        example: "A bank transfer debits one account and credits another — either both happen or neither does (Atomicity).",
        category: "Database"
    },
    {
        term: "B-Tree",
        definition: "A self-balancing tree data structure that maintains sorted data and allows searches, insertions, and deletions in logarithmic time. The standard index structure for most relational databases.",
        example: "PostgreSQL uses B-tree indexes by default for primary keys and unique constraints.",
        category: "Database"
    },
    {
        term: "LSM-Tree (Log-Structured Merge-Tree)",
        definition: "A data structure that uses sequential writes and periodic compaction for high write throughput. Used in storage engines like RocksDB, Cassandra, and LevelDB.",
        example: "Apache Kafka uses log-structured storage for its commit log, enabling high-throughput writes.",
        category: "Database"
    },
    {
        term: "Write-Ahead Log (WAL)",
        definition: "A technique where changes are first written to a log before being applied to the actual data. Ensures durability and crash recovery in databases.",
        example: "PostgreSQL writes every change to the WAL before modifying the actual table files, enabling point-in-time recovery.",
        category: "Database"
    },
    {
        term: "Snapshot Isolation",
        definition: "A transaction isolation level where each transaction sees a consistent snapshot of the database as it was at the start of the transaction, even if other transactions modify the data concurrently.",
        example: "A long-running analytics query sees the database state at query start time, unaffected by concurrent updates.",
        category: "Database"
    },
    {
        term: "Two-Phase Commit (2PC)",
        definition: "A distributed algorithm that ensures all participants in a distributed transaction either commit or abort. Phase 1: Prepare (all vote). Phase 2: Commit or Abort (coordinator decides).",
        example: "A transaction spanning both PostgreSQL and MySQL databases uses 2PC to ensure both commit or both rollback.",
        category: "Database"
    },
    {
        term: "Parquet",
        definition: "A free and open-source column-oriented data storage format optimized for analytics workloads. Supports efficient compression, encoding, and predicate pushdown.",
        example: "Storing 1TB of CSV data in Parquet format typically reduces it to ~100-200GB with faster query performance.",
        category: "Data Format"
    },
    {
        term: "Schema Evolution",
        definition: "The ability to change the schema of a data table over time (adding/removing columns, changing types) while maintaining backward and forward compatibility with existing data.",
        example: "Adding a new 'phone_number' column to user data in Iceberg without rewriting existing Parquet files.",
        category: "Storage"
    },
    {
        term: "Schema Registry",
        definition: "A centralized service that stores and manages Avro, Protobuf, or JSON schemas for data producers and consumers, enforcing compatibility rules automatically.",
        example: "Confluent Schema Registry validates that a Kafka producer's new schema is backward-compatible before accepting it.",
        category: "Storage"
    },
    {
        term: "Serialization (Avro / Protobuf)",
        definition: "The process of converting data structures into a byte format for storage or transmission. Avro uses a JSON schema with binary encoding; Protobuf uses numbered fields for compact binary formats.",
        example: "Kafka messages serialized with Avro are ~50-70% smaller than JSON, reducing network and storage costs.",
        category: "Data Format"
    },
    {
        term: "Time Travel",
        definition: "The ability to query historical versions of data at specific points in time. Supported by modern table formats (Iceberg, Delta Lake) and cloud warehouses (Snowflake).",
        example: "SELECT * FROM sales_data TIMESTAMP AS OF '2024-01-15' to see the data as it existed on that date.",
        category: "Storage"
    },
    {
        term: "Zero-Copy Cloning",
        definition: "Creating a logical copy of a table or database without physically duplicating the data. The clone shares underlying storage with the original until modifications are made.",
        example: "Snowflake's CLONE command creates a full copy of a production database for testing in seconds with zero additional storage cost.",
        category: "Storage"
    },
    {
        term: "Partition Evolution",
        definition: "The ability to change how a table is partitioned (e.g., from monthly to daily) without rewriting existing data. A key feature of Apache Iceberg.",
        example: "Changing Iceberg table partitioning from YEAR(event_date) to DAY(event_date) as data volume grows.",
        category: "Storage"
    },

    // ── Distributed Systems ──────────────────────────────────
    {
        term: "CAP Theorem",
        definition: "States that a distributed system can provide at most two of three guarantees: Consistency (all nodes see the same data), Availability (every request gets a response), and Partition tolerance (system works despite network failures).",
        example: "During a network partition, Cassandra chooses Availability (AP), while ZooKeeper chooses Consistency (CP).",
        category: "Distributed Systems"
    },
    {
        term: "Eventual Consistency",
        definition: "A consistency model where, given enough time without new updates, all replicas will converge to the same state. Provides higher availability at the cost of temporary inconsistencies.",
        example: "After updating a user profile, different read replicas may briefly show different versions before converging.",
        category: "Distributed Systems"
    },
    {
        term: "Linearizability",
        definition: "The strongest single-object consistency model: once a write completes, all subsequent reads (from any client) must reflect that write. Makes a distributed system behave as if there's only one copy of the data.",
        example: "A distributed lock service must be linearizable — if client A acquires a lock, client B must immediately see it as taken.",
        category: "Distributed Systems"
    },
    {
        term: "Sharding (Partitioning)",
        definition: "Splitting a large dataset across multiple nodes, where each node holds a subset (shard/partition). Strategies include hash-based and range-based partitioning.",
        example: "Distributing users across 16 database shards based on hash(user_id) % 16.",
        category: "Distributed Systems"
    },
    {
        term: "Replication",
        definition: "Keeping copies of data on multiple nodes for fault tolerance and read scalability. Methods include single-leader, multi-leader, and leaderless replication.",
        example: "PostgreSQL streaming replication keeps a hot standby replica synchronized with the primary for failover.",
        category: "Distributed Systems"
    },
    {
        term: "Consensus",
        definition: "A protocol that allows distributed nodes to agree on a single value, even if some nodes fail. Algorithms like Raft and Paxos solve this problem.",
        example: "Apache ZooKeeper uses a consensus protocol (ZAB) to coordinate leader election in Kafka clusters.",
        category: "Distributed Systems"
    },
    {
        term: "Backpressure",
        definition: "A flow-control mechanism where a slow consumer signals upstream producers to reduce the rate of data emission, preventing system overload.",
        example: "Apache Flink applies backpressure when downstream operators can't keep up, slowing the data source automatically.",
        category: "Distributed Systems"
    },

    // ── Ingestion & Streaming ────────────────────────────────
    {
        term: "CDC (Change Data Capture)",
        definition: "A set of design patterns that detect and capture changes (inserts, updates, deletes) made to a database, typically using the database's transaction log, and stream them downstream.",
        example: "Debezium reads PostgreSQL's WAL and streams row-level changes to Kafka topics in real-time.",
        category: "Ingestion"
    },
    {
        term: "Exactly-Once Semantics",
        definition: "A message delivery guarantee ensuring each message is processed exactly once, even in the presence of failures. The strongest (and hardest to achieve) delivery guarantee.",
        example: "Kafka Streams with enable.idempotence=true ensures no duplicate records even if a producer retries after a network error.",
        category: "Ingestion"
    },
    {
        term: "Watermark",
        definition: "In stream processing, a marker that declares 'all events with timestamps up to time T have been observed.' Used to trigger window computations and handle late-arriving data.",
        example: "Flink uses watermarks to determine when a 5-minute tumbling window can be closed and results emitted.",
        category: "Processing"
    },
    {
        term: "Checkpoint",
        definition: "A consistent snapshot of the state of a stream processing application at a point in time. Used for fault tolerance — the application can restart from the last checkpoint after a failure.",
        example: "Apache Flink periodically checkpoints operator state to S3, enabling recovery from worker node failures.",
        category: "Processing"
    },

    // ── Orchestration ────────────────────────────────────────
    {
        term: "DAG (Directed Acyclic Graph)",
        definition: "A graph structure where edges have direction and no cycles exist. In data engineering, a DAG represents a workflow of tasks with dependencies, ensuring no task depends on itself.",
        example: "An Airflow DAG: extract_api >> transform_data >> load_warehouse >> send_notification.",
        category: "Orchestration"
    },
    {
        term: "DAG Versioning",
        definition: "The practice of managing changes to workflow definitions over time, allowing teams to track, rollback, and audit pipeline changes. Critical in Airflow 3.x.",
        category: "Orchestration"
    },
    {
        term: "Asset-Aware Scheduling",
        definition: "A scheduling paradigm where workflows are triggered by data availability events (assets being updated) rather than fixed time intervals. Introduced in Airflow 2.4+ as Datasets, enhanced in Airflow 3.",
        example: "A transformation DAG automatically runs when both the 'raw_orders' and 'raw_customers' datasets are updated.",
        category: "Orchestration"
    },
    {
        term: "Taskflow API",
        definition: "An Airflow API that simplifies Python-based DAGs by using decorators (@task) instead of PythonOperator, with automatic XCom handling for data passing between tasks.",
        example: "@task def extract(): return data — the return value is automatically pushed as an XCom for downstream tasks.",
        category: "Orchestration"
    },
    {
        term: "XCom (Cross-Communication)",
        definition: "Airflow's mechanism for passing small pieces of data between tasks in a DAG. Stored in the metadata database by default; custom backends can use S3 or GCS for larger data.",
        example: "Task A pushes a file path via XCom; Task B pulls it to know which file to process.",
        category: "Orchestration"
    },
    {
        term: "Trigger Rules",
        definition: "Airflow rules that determine when a task should run based on the state of its upstream tasks. Options include: all_success, all_failed, one_success, none_failed, and more.",
        example: "A cleanup task uses trigger_rule='all_done' to run regardless of whether upstream tasks succeeded or failed.",
        category: "Orchestration"
    },

    // ── Architecture ─────────────────────────────────────────
    {
        term: "Data Lakehouse",
        definition: "An architecture combining the flexibility and low cost of data lakes with the data management, ACID transactions, and performance of data warehouses. Built on open table formats.",
        example: "Databricks Lakehouse uses Delta Lake on S3/ADLS, providing warehouse-like SQL queries directly on lake storage.",
        category: "Architecture"
    },
    {
        term: "Medallion Architecture (Bronze/Silver/Gold)",
        definition: "A data design pattern that organizes data into three layers: Bronze (raw ingestion), Silver (cleaned and conformed), and Gold (business-level aggregations ready for consumption).",
        example: "Raw API JSON → Bronze (as-is) → Silver (parsed, deduplicated, typed) → Gold (daily_revenue_by_region).",
        category: "Architecture"
    },
    {
        term: "Data Mesh",
        definition: "A decentralized data architecture where data ownership is distributed to domain teams who treat data as a product, with federated governance and self-serve infrastructure.",
        example: "The 'Payments' domain team owns, publishes, and guarantees SLAs for the 'payment_transactions' data product.",
        category: "Architecture"
    },
    {
        term: "Data Fabric",
        definition: "An architecture that uses metadata, AI, and automation to create a unified data management layer across heterogeneous environments (cloud, on-premises, edge).",
        category: "Architecture"
    },
    {
        term: "ELT vs ETL",
        definition: "ETL transforms data before loading into the warehouse. ELT loads raw data first and leverages the warehouse's compute power for transformation. ELT is the dominant modern paradigm.",
        example: "Fivetran (EL) loads raw Salesforce data into Snowflake; dbt (T) then transforms it into analytics-ready models.",
        category: "Architecture"
    },
    {
        term: "Reverse ETL",
        definition: "The process of syncing data from the analytical warehouse back into operational tools (CRM, marketing platforms, etc.), closing the data loop.",
        example: "Census syncs a 'high_value_customer' segment from Snowflake back into Salesforce for the sales team.",
        category: "Architecture"
    },
    {
        term: "Event-Driven Architecture",
        definition: "A design pattern where systems react to events (state changes) rather than following request-response patterns. Enables loose coupling and real-time processing.",
        example: "An order_placed event triggers inventory update, payment processing, and email notification simultaneously.",
        category: "Architecture"
    },

    // ── Data Modeling ────────────────────────────────────────
    {
        term: "Star Schema",
        definition: "A data warehouse schema with a central fact table (metrics/measures) connected to dimension tables (descriptive attributes) via foreign keys. Optimized for analytical queries.",
        example: "A sales fact table joins to product, customer, date, and store dimension tables.",
        category: "Modeling"
    },
    {
        term: "Snowflake Schema",
        definition: "A normalized variant of the star schema where dimension tables are further split into sub-dimensions. Reduces redundancy at the cost of more complex joins.",
        example: "A 'product' dimension further splits into 'product_category' and 'product_brand' sub-dimensions.",
        category: "Modeling"
    },
    {
        term: "Slowly Changing Dimension (SCD)",
        definition: "Techniques for tracking changes in dimension data over time. Type 1: overwrite, Type 2: add new row with version, Type 3: add column for previous value, Type 4: history table.",
        example: "SCD Type 2: When a customer moves, a new row is added with the new address, effective dates, and a 'current' flag.",
        category: "Modeling"
    },
    {
        term: "Data Vault 2.0",
        definition: "A data modeling methodology optimized for enterprise data warehouses. Uses Hubs (business keys), Links (relationships), and Satellites (descriptive attributes with full history).",
        example: "Hub_Customer stores only customer business keys; Sat_Customer_Details stores name, email with load timestamps.",
        category: "Modeling"
    },

    // ── Engineering Principles ────────────────────────────────
    {
        term: "Idempotency",
        definition: "The property where an operation produces the same result whether executed once or multiple times. Critical for reliable data pipelines that may need to retry on failure.",
        example: "An idempotent pipeline uses MERGE/UPSERT instead of INSERT, so re-running it doesn't create duplicate rows.",
        category: "Engineering Principles"
    },
    {
        term: "Atomicity (in Pipelines)",
        definition: "The principle that a data pipeline task should either complete fully or not at all — never leave data in a partial or inconsistent state.",
        example: "Writing to a temporary location first, then atomically renaming/moving to the final destination on success.",
        category: "Engineering Principles"
    },
    {
        term: "Data Contract",
        definition: "A formal agreement between data producers and consumers defining schema, semantics, quality rules, SLAs, and ownership. Enforced via CI/CD and schema validation tools.",
        example: "A YAML-based ODCS contract specifying that 'orders.amount' is a non-null decimal with max 2 decimal places, refreshed every 4 hours.",
        category: "Data Governance"
    },
    {
        term: "Data Lineage",
        definition: "The tracking of data's journey from its origin through all transformations and consumers. Answers 'where did this data come from?' and 'what depends on it?'",
        example: "OpenLineage traces that the 'monthly_revenue' dashboard depends on dbt model → Spark job → Kafka topic → PostgreSQL.",
        category: "Data Governance"
    },
    {
        term: "Data Catalog",
        definition: "A centralized inventory of an organization's data assets with metadata, documentation, ownership, and usage information to enable data discovery.",
        example: "DataHub indexes all Snowflake tables, dbt models, and Kafka topics with descriptions, owners, and quality scores.",
        category: "Data Governance"
    },
    {
        term: "Data Observability",
        definition: "Proactive monitoring of data health across freshness, volume, schema, distribution, and lineage — the 'five pillars' — to detect issues before they impact consumers.",
        example: "Monte Carlo alerts when the daily orders table hasn't been updated in 6 hours (freshness anomaly).",
        category: "Data Governance"
    },
    {
        term: "RBAC (Role-Based Access Control)",
        definition: "A security model where permissions are assigned to roles (e.g., 'analyst', 'engineer', 'admin') rather than individual users. Users inherit permissions by being assigned roles.",
        example: "Snowflake role 'DATA_ANALYST' grants SELECT on gold-layer tables but denies access to bronze raw data.",
        category: "Data Governance"
    },
    {
        term: "Column-Level Security",
        definition: "Access control at the individual column level, allowing sensitive fields to be masked or hidden from certain users while the rest of the table remains accessible.",
        example: "Unity Catalog masks the 'ssn' column for all roles except 'PII_ADMIN', showing '***-**-****' to others.",
        category: "Data Governance"
    },

    // ── AI/ML & 2026 Trends ──────────────────────────────────
    {
        term: "Feature Store",
        definition: "A centralized repository for storing, managing, and serving machine learning features. Ensures consistency between training and inference, with both offline and online serving.",
        example: "Feast serves 'user_avg_order_value_30d' feature to both the ML training pipeline and the real-time prediction API.",
        category: "AI/ML"
    },
    {
        term: "Vector Embedding",
        definition: "A dense numerical representation of data (text, images, etc.) in a high-dimensional space where semantically similar items are close together. Foundation of modern AI search and RAG.",
        example: "Converting 'Data Engineering' into a 1536-dimensional vector for semantic search in Pinecone or Weaviate.",
        category: "AI/ML"
    },
    {
        term: "Context Engineering",
        definition: "The discipline of designing data systems that embed rich, machine-readable context alongside data, optimizing how AI agents and LLMs consume and reason about information.",
        example: "Building context pipelines that deliver real-time user activity, product catalog, and business rules to an AI agent.",
        category: "AI/ML"
    },
    {
        term: "Agentic AI",
        definition: "Autonomous AI agents that can plan, execute, and adapt multi-step workflows independently. In data engineering, agents can monitor pipelines, detect issues, and self-heal without human intervention.",
        example: "An AI agent detects a schema drift in a Kafka topic, automatically updates the downstream Spark job, and alerts the team.",
        category: "AI/ML"
    },
    {
        term: "FinOps",
        definition: "A cloud financial management discipline that brings together engineering, finance, and business to optimize cloud spending. In DE: right-sizing compute, intelligent storage tiers, and query cost optimization.",
        example: "Monitoring Snowflake credit usage per query and auto-suspending idle warehouses to reduce costs by 40%.",
        category: "Engineering Principles"
    },
    {
        term: "Self-Healing Pipeline",
        definition: "A data pipeline that can automatically detect, diagnose, and recover from failures without human intervention. Uses retry logic, fallback strategies, and increasingly AI-driven remediation.",
        example: "An Airflow DAG retries a failed API extraction with exponential backoff, switches to a backup endpoint if it persists, and alerts only if all strategies fail.",
        category: "Engineering Principles"
    },

    // ── Modern Tools & 2026 Additions ────────────────────────
    {
        term: "DuckDB",
        definition: "An in-process SQL OLAP database engine designed for analytical workloads. Runs inside your application with zero external dependencies, like 'SQLite for analytics.' Supports direct queries on Parquet, CSV, and S3.",
        example: "duckdb.sql(\"SELECT * FROM 's3://bucket/data.parquet' WHERE year = 2026\") — queries S3 Parquet files directly without downloading.",
        category: "Processing"
    },
    {
        term: "Polars",
        definition: "A lightning-fast DataFrame library written in Rust with Python bindings. Uses Apache Arrow columnar format, lazy evaluation with query optimization, and true multi-threaded execution — 10-100x faster than Pandas.",
        example: "pl.scan_parquet('*.parquet').filter(pl.col('x') > 10).group_by('cat').agg(pl.sum('val')).collect()",
        category: "Processing"
    },
    {
        term: "Software-Defined Asset (Dagster)",
        definition: "A declarative definition of a data asset including its computation logic, dependencies, and metadata. The foundation of Dagster's asset-centric orchestration paradigm, contrasting with Airflow's task-centric approach.",
        example: "@asset(deps=[raw_orders]) def clean_orders(): ... — declares an asset with its upstream dependency.",
        category: "Orchestration"
    },
    {
        term: "Semantic Layer",
        definition: "An abstraction that sits between the data warehouse and business intelligence tools, providing a consistent, business-friendly view of metrics and dimensions. Ensures all consumers use the same metric definitions.",
        example: "dbt Semantic Layer defines 'revenue' as SUM(amount) WHERE status='completed', ensuring Looker, Tableau, and APIs all compute it identically.",
        category: "Architecture"
    },
    {
        term: "Data Product",
        definition: "A self-contained, discoverable unit of data with clear ownership, quality guarantees, SLAs, and documentation. Central to Data Mesh philosophy where domain teams publish data as products for organizational consumption.",
        example: "The Payments team publishes a 'payment_transactions' data product with schema docs, freshness SLA of 1 hour, and quality score > 99%.",
        category: "Architecture"
    },
    {
        term: "Apache Arrow",
        definition: "A cross-language development platform for in-memory columnar data. Provides a standardized memory format enabling zero-copy data sharing between systems (Spark, Pandas, Polars, DuckDB) without serialization overhead.",
        example: "Polars DataFrame → zero-copy conversion to DuckDB → query via SQL — no data copying because both use Arrow format.",
        category: "Data Format"
    },
    {
        term: "Materialized View",
        definition: "A database object that stores the result of a query physically, unlike a regular view which re-executes the query each time. Refreshed periodically or incrementally for better read performance at the cost of storage.",
        example: "CREATE MATERIALIZED VIEW daily_revenue AS SELECT date, SUM(amount) FROM orders GROUP BY date — pre-computes daily revenue for fast dashboard queries.",
        category: "Database"
    },
    {
        term: "Data Lakehouse Open Table Format",
        definition: "File-based table formats (Apache Iceberg, Delta Lake, Apache Hudi) that bring ACID transactions, schema evolution, and time travel to data lakes stored on object storage (S3/GCS/ADLS).",
        example: "Apache Iceberg enables Spark, Trino, and Flink to concurrently read/write the same table on S3 with ACID guarantees.",
        category: "Storage"
    },
    {
        term: "Predicate Pushdown",
        definition: "A query optimization technique that pushes filter conditions down to the data source layer, reducing the amount of data read from storage. Particularly effective with columnar formats like Parquet.",
        example: "WHERE order_date > '2026-01-01' pushes the date filter to the Parquet reader, skipping row groups where max(order_date) < '2026-01-01'.",
        category: "Processing"
    },
    {
        term: "Data Drift",
        definition: "Unexpected changes in data schema, volume, distribution, or semantics over time. Schema drift is structural (new/removed columns); data drift is statistical (distribution shifts). Both can break downstream pipelines.",
        example: "A source API starts sending 'null' for a previously mandatory field, causing downstream aggregations to produce incorrect results.",
        category: "Data Governance"
    },
    {
        term: "Orchestration vs Choreography",
        definition: "Orchestration: a central coordinator (Airflow, Dagster) manages workflow execution. Choreography: services react to events independently without central control. Orchestration offers visibility; choreography offers loose coupling.",
        example: "Orchestrated: Airflow triggers extract → transform → load. Choreographed: order_created event triggers independent inventory, payment, and notification services.",
        category: "Architecture"
    },
    {
        term: "Dead Letter Queue (DLQ)",
        definition: "A separate queue or storage location for messages that cannot be processed successfully after multiple retries. Prevents poison messages from blocking the main processing pipeline while preserving them for analysis.",
        example: "Kafka consumer sends malformed JSON messages to a 'orders-dlq' topic after 3 failed parse attempts, keeping the main consumer running.",
        category: "Ingestion"
    },
];
