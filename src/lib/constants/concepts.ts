export interface Concept {
    id: string;
    title: string;
    category: string;
    description: string;
    keyTakeaway: string;
    analogy?: string;
    relatedTools: string[];
    relatedTerms: string[];
    source: string;
}

export const CONCEPTS: Concept[] = [
    // ── Distributed Systems ──────────────────────────────────
    {
        id: "replication",
        title: "Data Replication",
        category: "Distributed Systems",
        description: "Keeping copies of the same data on multiple machines for fault tolerance and read scalability. Three strategies: single-leader (one writer, many readers), multi-leader (multiple writers for multi-region), and leaderless (quorum-based reads/writes).",
        keyTakeaway: "Replication is never free — you trade consistency for availability (CAP theorem). Understand replication lag and choose the right strategy for your latency and consistency requirements.",
        analogy: "Like photocopying an important document and storing copies in different offices. Everyone has the same info, but if you update one copy, it takes time for others to get the new version.",
        relatedTools: ["PostgreSQL", "Cassandra", "Kafka"],
        relatedTerms: ["CAP Theorem", "Eventual Consistency", "Linearizability"],
        source: "DDIA Ch.5-7"
    },
    {
        id: "sharding",
        title: "Sharding (Partitioning)",
        category: "Distributed Systems",
        description: "Splitting a large dataset across multiple nodes so each node stores a subset. Hash partitioning spreads data evenly; range partitioning supports efficient range queries. Rebalancing shards as data grows is one of the hardest operational challenges.",
        keyTakeaway: "Choose your partition key wisely — a bad choice creates hot spots. Secondary indexes across shards are expensive. Hash partitioning = even distribution; Range partitioning = efficient scans.",
        analogy: "Like splitting a library's books across multiple buildings by author last name (range) or by book ID hash. You need a directory to know which building has which books.",
        relatedTools: ["Cassandra", "MongoDB", "Vitess", "CockroachDB"],
        relatedTerms: ["Sharding (Partitioning)", "Replication", "Consensus"],
        source: "DDIA Ch.6"
    },
    {
        id: "transactions",
        title: "Transactions & ACID",
        category: "Distributed Systems",
        description: "ACID (Atomicity, Consistency, Isolation, Durability) guarantees that a group of operations either all succeed or all fail, even under concurrent access and crashes. Isolation levels range from Read Committed to Serializable, each with different performance/correctness tradeoffs.",
        keyTakeaway: "Most 'ACID compliant' databases don't enforce Serializable by default — they use weaker isolation (Read Committed or Snapshot). Understand your isolation level to avoid subtle data corruption bugs.",
        analogy: "Like a bank transfer: $100 must leave Account A and arrive at Account B as one atomic action. If the system crashes mid-transfer, the money shouldn't vanish.",
        relatedTools: ["PostgreSQL", "MySQL", "Snowflake"],
        relatedTerms: ["ACID", "Snapshot Isolation", "Two-Phase Commit (2PC)"],
        source: "DDIA Ch.7-9"
    },
    {
        id: "consistency-models",
        title: "Consistency Models",
        category: "Distributed Systems",
        description: "A spectrum of guarantees about what data different nodes see and when. Ranges from strong consistency (linearizability — everyone sees the latest write) to eventual consistency (give it time, nodes will converge). Causal consistency sits in between.",
        keyTakeaway: "Strong consistency is expensive (requires coordination). Most real-world systems use eventual consistency with application-level conflict resolution. The key is understanding what your application actually needs.",
        analogy: "Like updating your social media status: your friend in another country might see the old status for a few seconds (eventual), vs. a shared Google Doc where everyone always sees the same version (strong).",
        relatedTools: ["ZooKeeper", "etcd", "DynamoDB", "Cassandra"],
        relatedTerms: ["Linearizability", "Eventual Consistency", "CAP Theorem", "Consensus"],
        source: "DDIA Ch.8-9"
    },
    // ── Data Engineering Lifecycle ────────────────────────────
    {
        id: "de-lifecycle",
        title: "The Data Engineering Lifecycle",
        category: "Data Engineering Lifecycle",
        description: "The core framework: Generate → Store → Ingest → Transform → Serve. Every data engineering project maps to this lifecycle. Six 'undercurrents' flow beneath: Security, Data Management, DataOps, Orchestration, Architecture, and Software Engineering.",
        keyTakeaway: "Don't think in terms of tools first — think in terms of lifecycle stages. A tool is just a means to an end. Always start by asking: WHERE in the lifecycle does my problem live?",
        analogy: "Like a water treatment plant: water comes from sources (generation), gets stored in reservoirs, flows through pipes (ingestion), gets treated (transformation), and is delivered to homes (serving). Quality control and maintenance happen throughout.",
        relatedTools: ["Apache Airflow", "dbt", "Spark", "Kafka"],
        relatedTerms: ["ELT vs ETL", "Data Lineage", "Data Observability"],
        source: "Fundamentals of DE Ch.2-3"
    },
    {
        id: "undercurrents",
        title: "The Undercurrents",
        category: "Data Engineering Lifecycle",
        description: "Six cross-cutting concerns that flow beneath every stage of the DE lifecycle: (1) Security — access control, encryption; (2) Data Management — quality, governance, lineage; (3) DataOps — monitoring, incident response; (4) Orchestration — workflow scheduling; (5) Architecture — design decisions; (6) Software Engineering — testing, CI/CD.",
        keyTakeaway: "Most pipeline failures aren't from bad code — they're from neglecting undercurrents. A pipeline without data quality checks, security, and monitoring is a ticking time bomb.",
        relatedTools: ["Great Expectations", "Monte Carlo", "Apache Airflow"],
        relatedTerms: ["Data Observability", "RBAC (Role-Based Access Control)", "Data Contract"],
        source: "Fundamentals of DE Ch.4"
    },
    // ── Processing Paradigms ─────────────────────────────────
    {
        id: "batch-vs-stream",
        title: "Batch vs Stream Processing",
        category: "Processing",
        description: "Batch: process bounded datasets at regular intervals (hourly/daily). Stream: process unbounded event streams in real-time. The modern trend is 'unified' — treat batch as a special case of streaming (bounded stream). Key stream concepts: windows, watermarks, triggers, late data handling.",
        keyTakeaway: "Not everything needs streaming. Batch is simpler, cheaper, and often sufficient. Use streaming only when business value requires sub-minute latency. The unified model (Apache Beam) lets you choose at deploy time.",
        analogy: "Batch = checking your mailbox once a day and handling all letters at once. Streaming = a doorbell that rings for every delivery, and you handle each immediately.",
        relatedTools: ["Apache Spark", "Apache Flink", "Apache Beam", "Kafka Streams"],
        relatedTerms: ["Watermark", "Checkpoint", "Backpressure", "Exactly-Once Semantics"],
        source: "DDIA Ch.10-12, Fundamentals Ch.8"
    },
    {
        id: "idempotency",
        title: "Idempotency in Pipelines",
        category: "Processing",
        description: "An operation is idempotent if running it multiple times produces the same result as running it once. In data pipelines, this means re-running a failed job shouldn't create duplicates. Achieved through UPSERT/MERGE, partition overwriting, or deduplication keys.",
        keyTakeaway: "EVERY pipeline should be idempotent. If you can't re-run your pipeline safely, you don't have a pipeline — you have a ticking time bomb. Test by running it twice and checking for duplicates.",
        analogy: "Like pressing an elevator button multiple times — it only calls the elevator once regardless. Your pipeline should behave the same way with data.",
        relatedTools: ["dbt", "Apache Airflow", "Spark"],
        relatedTerms: ["Idempotency", "Atomicity (in Pipelines)", "Exactly-Once Semantics"],
        source: "Airflow Book Ch.12, Fundamentals Ch.8"
    },
    // ── Data Modeling ────────────────────────────────────────
    {
        id: "data-modeling",
        title: "Data Modeling Approaches",
        category: "Data Modeling",
        description: "Three dominant approaches: (1) Star Schema — simple fact+dimension design optimized for BI; (2) Snowflake Schema — normalized dimensions for less redundancy; (3) Data Vault 2.0 — hub/link/satellite design for full auditability. Each has different tradeoffs between query performance, flexibility, and complexity.",
        keyTakeaway: "Star Schema is the default for analytics. Use Data Vault only if you need complete history + auditability at enterprise scale. The 'best' model depends on your query patterns and business requirements.",
        analogy: "Star Schema = a simple address book (one card per person). Data Vault = a legal filing system (every change is documented, timestamped, and cross-referenced).",
        relatedTools: ["dbt", "Snowflake", "BigQuery"],
        relatedTerms: ["Star Schema", "Snowflake Schema", "Slowly Changing Dimension (SCD)", "Data Vault 2.0"],
        source: "DDIA Ch.3, Fundamentals Ch.8"
    },
    {
        id: "storage-engines",
        title: "Storage Engines: B-Trees vs LSM-Trees",
        category: "Data Modeling",
        description: "B-Trees: the standard for read-heavy workloads (PostgreSQL, MySQL). Data is stored in sorted pages; in-place updates. LSM-Trees: optimized for write-heavy workloads (Cassandra, RocksDB). Writes go to an in-memory table, then flush to sorted files that are periodically compacted.",
        keyTakeaway: "B-Trees win on reads and point lookups. LSM-Trees win on write throughput. Understanding this lets you choose the right database for your workload pattern.",
        analogy: "B-Tree = a well-organized filing cabinet where you update pages in place. LSM-Tree = a notepad where you jot things down quickly and periodically reorganize into the filing cabinet.",
        relatedTools: ["PostgreSQL", "RocksDB", "Cassandra", "LevelDB"],
        relatedTerms: ["B-Tree", "LSM-Tree (Log-Structured Merge-Tree)", "Write-Ahead Log (WAL)"],
        source: "DDIA Ch.3-4"
    },
    // ── Orchestration ────────────────────────────────────────
    {
        id: "dag-design",
        title: "DAG Design Principles",
        category: "Orchestration",
        description: "A well-designed DAG is modular, idempotent, and observable. Key principles: keep tasks atomic (one thing per task), use templating for dynamic parameters, prefer Taskflow API over XCom for data passing, implement proper error handling with retries and alerting.",
        keyTakeaway: "A DAG should be a map of dependencies, not a monolith. Break tasks into small, reusable units. Every task should be safe to re-run. Use asset-aware scheduling (Airflow 3) over rigid cron schedules when possible.",
        relatedTools: ["Apache Airflow", "Dagster", "Prefect"],
        relatedTerms: ["DAG (Directed Acyclic Graph)", "Taskflow API", "XCom (Cross-Communication)", "Asset-Aware Scheduling", "Trigger Rules"],
        source: "Airflow Book Ch.2-6, 12"
    },
    {
        id: "testing-pipelines",
        title: "Testing Data Pipelines",
        category: "Orchestration",
        description: "Four levels: (1) Unit tests — test individual functions/transformations; (2) Integration tests — test connections to external systems with mocks; (3) DAG validation — test that DAGs parse without errors; (4) Data quality tests — validate output data meets expectations. CI/CD should gate all pipeline changes.",
        keyTakeaway: "Untested pipelines are production incidents waiting to happen. At minimum: DAG parsing tests + data quality checks. Ideal: full unit + integration test suite in CI/CD.",
        relatedTools: ["pytest", "Great Expectations", "dbt tests", "Airflow"],
        relatedTerms: ["DAG Versioning", "Data Contract", "Data Observability"],
        source: "Airflow Book Ch.11"
    },
    // ── Modern Trends ────────────────────────────────────────
    {
        id: "data-contracts",
        title: "Data Contracts",
        category: "Modern Trends (2026)",
        description: "Formal agreements between data producers and consumers specifying schema, semantics, quality rules, SLAs, and ownership. Enforced via CI/CD pipelines — if a producer tries to push a breaking change, the contract check fails. The ODCS (Open Data Contract Standard) is emerging as the industry standard.",
        keyTakeaway: "Data contracts shift quality responsibility to producers (where problems originate) instead of consumers (where problems are detected). This is the biggest mindset shift in modern DE.",
        relatedTools: ["Soda", "Great Expectations", "DataHub"],
        relatedTerms: ["Data Contract", "Schema Registry", "Schema Evolution"],
        source: "Fundamentals Ch.4, 2026 Trends"
    },
    {
        id: "agentic-data-eng",
        title: "Agentic AI in Data Engineering",
        category: "Modern Trends (2026)",
        description: "AI agents that autonomously monitor data pipelines, detect anomalies, diagnose root causes, and execute remediation actions — potentially without human intervention. Goes beyond alerting or copilots to truly autonomous data operations.",
        keyTakeaway: "Agentic AI in 2026 is moving from 'AI suggests fixes' to 'AI fixes and validates autonomously.' Start preparing by making your pipelines observable, well-documented, and idempotent — these are prerequisites for safe AI operation.",
        relatedTools: ["LangChain", "CrewAI", "Monte Carlo"],
        relatedTerms: ["Agentic AI", "Context Engineering", "Self-Healing Pipeline", "Data Observability"],
        source: "2026 Trends Research"
    },
    {
        id: "lakehouse-evolution",
        title: "The Lakehouse Revolution",
        category: "Modern Trends (2026)",
        description: "Data Lakehouses combine the low cost and flexibility of data lakes with ACID transactions, schema enforcement, and query performance of data warehouses. Built on open table formats (Iceberg, Delta Lake, Hudi) over object storage (S3, GCS, ADLS). The 2026 trend: 'streaming-first lakehouse' where real-time ingestion is the default.",
        keyTakeaway: "If starting a new data platform in 2026, default to a lakehouse architecture with Apache Iceberg. It avoids vendor lock-in and provides the best of both world. The question is no longer 'lake or warehouse?' — it's 'which table format?'",
        relatedTools: ["Apache Iceberg", "Delta Lake", "Databricks", "Snowflake"],
        relatedTerms: ["Data Lakehouse", "Medallion Architecture (Bronze/Silver/Gold)", "Time Travel", "Partition Evolution"],
        source: "Fundamentals Ch.3, DDIA Ch.3, 2026 Trends"
    }
];
