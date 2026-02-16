export interface BookChapter {
    number: number;
    title: string;
    summary: string;
    keyTakeaways: string[];
    interviewRelevance: string;
}

export interface Book {
    id: string;
    title: string;
    author: string;
    year: string;
    description: string;
    chapters: BookChapter[];
    tags: string[];
}

export const BOOKS: Book[] = [
    {
        id: "ddia",
        title: "Designing Data-Intensive Applications",
        author: "Martin Kleppmann",
        year: "2017",
        description: "The 'bible' of data engineering. Covers the fundamental principles behind databases, distributed systems, and data processing — the theory that outlasts any specific tool.",
        tags: ["Distributed Systems", "Databases", "Replication", "Partitioning", "Batch", "Stream"],
        chapters: [
            {
                number: 1,
                title: "Reliable, Scalable, and Maintainable Applications",
                summary: "Introduces the three pillars of good data systems: reliability (fault tolerance), scalability (handling growth), and maintainability (operability, simplicity, evolvability). Defines what 'data-intensive' means vs 'compute-intensive'.",
                keyTakeaways: [
                    "Reliability ≠ no faults; it means the system continues to work correctly despite faults",
                    "Scalability is not a binary property — describe it as: 'If the system grows in X, what happens to Y?'",
                    "Latency vs response time: latency = waiting, response time = latency + processing + network",
                    "Use percentiles (p50, p95, p99) not averages to measure performance"
                ],
                interviewRelevance: "Every system design interview implicitly tests these three concepts. Always frame your design around reliability, scalability, and maintainability."
            },
            {
                number: 2,
                title: "Data Models and Query Languages",
                summary: "Compares relational, document, and graph data models. Covers when to use each, the impedance mismatch between objects and relations, and different query paradigms.",
                keyTakeaways: [
                    "Document model: good for self-contained documents with one-to-many relationships",
                    "Relational model: good for many-to-many relationships and complex joins",
                    "Graph model: best when relationships are the primary concern",
                    "Schema-on-write (relational) vs schema-on-read (document/NoSQL) — design decision"
                ],
                interviewRelevance: "Data modeling questions are common. Know when to use SQL vs NoSQL and articulate the trade-offs clearly."
            },
            {
                number: 3,
                title: "Storage and Retrieval",
                summary: "Dives deep into how databases store and retrieve data. Covers log-structured storage (LSM-trees, SSTables) vs page-oriented storage (B-trees), column-oriented storage, and OLTP vs OLAP.",
                keyTakeaways: [
                    "LSM-trees: better for write-heavy workloads (append-only, compaction)",
                    "B-trees: better for read-heavy workloads (in-place updates, predictable performance)",
                    "Column-oriented storage is key for analytics (only read needed columns, better compression)",
                    "Data warehouses use column storage + materialized views for performance"
                ],
                interviewRelevance: "Understanding column vs row storage explains why data warehouses (Snowflake, BigQuery) are so fast for analytics queries."
            },
            {
                number: 5,
                title: "Replication",
                summary: "How data is copied across multiple machines for fault tolerance and performance. Covers leader-follower, multi-leader, and leaderless replication strategies.",
                keyTakeaways: [
                    "Single-leader: simplest, but leader is a bottleneck and SPOF",
                    "Multi-leader: better for multi-datacenter, but conflict resolution is hard",
                    "Leaderless (Dynamo-style): read/write quorums, eventual consistency",
                    "Conflict resolution strategies: last-write-wins, merge, CRDT"
                ],
                interviewRelevance: "Replication trade-offs come up in multi-region system designs. Know the CAP theorem limitations and how real systems handle them."
            },
            {
                number: 6,
                title: "Partitioning (Sharding)",
                summary: "How to split data across multiple nodes when a dataset is too large for one machine. Covers key-range partitioning, hash partitioning, and secondary index strategies.",
                keyTakeaways: [
                    "Hash partitioning: even distribution but loses range query ability",
                    "Key-range partitioning: supports range scans but risk of hot spots",
                    "Consistent hashing minimizes data movement during rebalancing",
                    "Secondary indexes: local (document-partitioned) vs global (term-partitioned)"
                ],
                interviewRelevance: "Kafka uses hash partitioning. Data warehouses use range partitioning with clustering. Know when to choose which."
            },
            {
                number: 7,
                title: "Transactions",
                summary: "Covers ACID transactions, isolation levels, and their implementation. Explains serializability, two-phase locking, and SSI.",
                keyTakeaways: [
                    "ACID: Atomicity, Consistency, Isolation, Durability — but definitions vary by database",
                    "Isolation levels: Read Uncommitted → Read Committed → Repeatable Read → Serializable",
                    "Most databases default to 'snapshot isolation' (MVCC), not true serializability",
                    "Distributed transactions (2PC) are slow and should be avoided when possible"
                ],
                interviewRelevance: "ACID guarantees matter hugely in CDC pipelines and exactly-once processing. Know the practical differences between isolation levels."
            },
            {
                number: 10,
                title: "Batch Processing",
                summary: "MapReduce, distributed file systems (HDFS), and the evolution to Spark. How batch processing enables derived data systems.",
                keyTakeaways: [
                    "MapReduce: simple but slow (writes intermediate results to disk)",
                    "Spark: in-memory processing, DAG execution, 10-100x faster than MapReduce",
                    "The Unix philosophy applies: small tools that do one thing well, connected by pipes",
                    "Batch processing outputs are derived datasets — can always be re-computed from raw data"
                ],
                interviewRelevance: "Spark is still the dominant batch processing framework. Understand why it replaced MapReduce and when Flink is better."
            },
            {
                number: 11,
                title: "Stream Processing",
                summary: "Real-time data processing: event streams, messaging systems, stream joins, time handling (event time vs processing time), and exactly-once semantics.",
                keyTakeaways: [
                    "Event time vs processing time: always use event time for correctness",
                    "Windowing: tumbling, hopping, sliding, and session windows",
                    "Stream-table duality: a stream is a changelog of a table, a table is the latest state of a stream",
                    "Exactly-once in streaming = at-least-once delivery + idempotent processing"
                ],
                interviewRelevance: "THE most important chapter for 2026 interviews. Streaming is everywhere. Know windowing, watermarks, and exactly-once semantics."
            }
        ]
    },
    {
        id: "fde",
        title: "Fundamentals of Data Engineering",
        author: "Joe Reis & Matt Housley",
        year: "2022",
        description: "The definitive modern guide to data engineering. Covers the full data engineering lifecycle and the 'undercurrents' that cross-cut every stage.",
        tags: ["Lifecycle", "Data Architecture", "DataOps", "Orchestration", "Security"],
        chapters: [
            {
                number: 1,
                title: "Data Engineering Described",
                summary: "Defines data engineering as 'the development, implementation, and maintenance of systems and processes that take in raw data and produce high-quality, consistent information.' Differentiates from data science and software engineering.",
                keyTakeaways: [
                    "Data engineering sits between software engineering and data science",
                    "DE manages the data lifecycle: Generation → Storage → Ingestion → Transformation → Serving",
                    "The role is evolving from 'building pipelines' to 'building data products'",
                    "Maturity model: Starting (ad-hoc) → Scaling (formalized) → Leading (self-serve)"
                ],
                interviewRelevance: "Interviewers love asking 'What does a data engineer do?' Have a crisp answer that covers the full lifecycle."
            },
            {
                number: 3,
                title: "Designing Good Data Architecture",
                summary: "Principles of good data architecture: plan for failure, embrace IaC, be reversible, use managed services wisely, use the right tool for the job.",
                keyTakeaways: [
                    "Principle 1: Choose common components wisely — they're the hardest to change",
                    "Principle 2: Plan for failure — every component will fail eventually",
                    "Principle 3: Architect for scalability — design to scale 10x before needing re-architecture",
                    "Principle 4: Architecture is not systems design — architecture is about trade-offs and principles",
                    "Lakehouse and Data Mesh are the dominant 2026 architectural paradigms"
                ],
                interviewRelevance: "Architecture questions at the senior level test your ability to make reasoned trade-offs. Reference these principles."
            },
            {
                number: 4,
                title: "Choosing Technologies Across the Data Engineering Lifecycle",
                summary: "Framework for evaluating technologies: team size and skills, speed to market, TCO, community, interoperability, and future-proofing.",
                keyTakeaways: [
                    "Build vs buy: default to buy/managed services unless you have a specific competitive advantage in building",
                    "Monolith vs microservices: start monolith, extract services when you prove the need",
                    "OSS considerations: community health, contributor diversity, commercial backing",
                    "Total Cost of Ownership (TCO): include learning curve, operational burden, not just license cost"
                ],
                interviewRelevance: "Technology choice questions are common. Use CRITERIA framework: Cost, Reliability, Integration, Team skills, Ecosystem, Risk, Interoperability, Architecture fit."
            },
            {
                number: 5,
                title: "Data Generation in Source Systems",
                summary: "Understanding source systems: OLTP databases, APIs, files, IoT, message queues. How source system characteristics affect downstream design.",
                keyTakeaways: [
                    "Know your source: schema stability, update frequency, data volume, access patterns",
                    "CDC vs full extract: CDC captures changes incrementally, full extract is simpler but expensive",
                    "Event-driven sources are increasingly common (webhooks, Kafka, CDC)",
                    "Third-party APIs: rate limits, pagination, idempotency, and error handling are critical"
                ],
                interviewRelevance: "Source system understanding is the starting point of any pipeline design question."
            },
            {
                number: 8,
                title: "Queries, Modeling, and Transformation",
                summary: "Data modeling approaches (Kimball, Inmon, Data Vault, One Big Table), SQL transformations, and the rise of dbt as a transformation framework.",
                keyTakeaways: [
                    "Kimball (star schema): most common for BI, easy for analysts to understand",
                    "Data Vault: for enterprises needing full auditability and agility",
                    "One Big Table (OBT): emerging trend for simple analytics, denormalized, wide tables",
                    "dbt: software engineering practices (version control, testing, docs) for SQL transformations"
                ],
                interviewRelevance: "Data modeling is a CORE interview topic. Know at least Kimball (facts, dimensions, star schema) and when to use each approach."
            },
            {
                number: 9,
                title: "Serving Data for Analytics, ML, and Reverse ETL",
                summary: "How to serve data to different consumers: BI tools, data scientists, ML models, and back to operational systems (Reverse ETL).",
                keyTakeaways: [
                    "Semantic layer: abstracts physical tables into business-friendly metrics",
                    "Feature stores: serve ML features consistently for training and inference",
                    "Reverse ETL: sync warehouse data back to SaaS tools (Salesforce, HubSpot)",
                    "Data products: data served as a product with SLAs, docs, and quality guarantees"
                ],
                interviewRelevance: "Understanding data consumers helps you design appropriate serving layers in system design questions."
            },
            {
                number: 10,
                title: "Security and Privacy",
                summary: "Data security across the lifecycle: encryption (at-rest, in-transit), access control (RBAC, ABAC), data masking, anonymization, and compliance (GDPR, CCPA, HIPAA).",
                keyTakeaways: [
                    "Principle of least privilege: everyone gets minimum required access",
                    "Encryption: at-rest (AES-256) + in-transit (TLS) + in-use (emerging)",
                    "Data masking: static (permanent) vs dynamic (query-time) masking",
                    "GDPR: right to deletion requires knowing WHERE all PII is stored (data lineage)"
                ],
                interviewRelevance: "Security is an 'undercurrent' that should be addressed in every system design answer. Mention encryption, RBAC, and compliance."
            }
        ]
    },
    {
        id: "airflow-book",
        title: "Data Pipelines with Apache Airflow",
        author: "Bas Harenslak & Julian de Ruiter",
        year: "2021",
        description: "Practical guide to Apache Airflow — the most widely used orchestration tool in data engineering. Covers DAG design, operators, scheduling, testing, and deployment.",
        tags: ["Airflow", "Orchestration", "DAGs", "Scheduling", "DevOps"],
        chapters: [
            {
                number: 1,
                title: "Meet Apache Airflow",
                summary: "What Airflow is and isn't. DAGs as code, the Airflow architecture (scheduler, web server, executor, metastore), and when to use Airflow vs alternatives.",
                keyTakeaways: [
                    "Airflow orchestrates WHEN and WHERE tasks run — it doesn't process data itself",
                    "DAG = Directed Acyclic Graph: tasks with dependencies, no cycles",
                    "Architecture: scheduler (triggers tasks), web server (UI), workers (execute tasks), metastore (PostgreSQL)",
                    "Airflow is NOT for streaming — it's for batch orchestration"
                ],
                interviewRelevance: "Know the difference between an orchestrator (Airflow) and a processing engine (Spark). Common mistake in interviews."
            },
            {
                number: 3,
                title: "Scheduling in Airflow",
                summary: "How Airflow scheduling works: execution_date, schedule_interval, catchup, backfilling, and the relationship between logical dates and actual execution times.",
                keyTakeaways: [
                    "execution_date is the START of the interval, not when the DAG actually ran",
                    "A DAG scheduled for '0 0 * * *' processes YESTERDAY's data today",
                    "Catchup=True: Airflow runs all missed intervals; Catchup=False: only runs the latest",
                    "Backfilling: re-run historical DAG runs with `airflow dags backfill`"
                ],
                interviewRelevance: "Airflow scheduling is confusing and interviewers love testing it. Know the execution_date vs logical_date distinction."
            },
            {
                number: 5,
                title: "Defining Dependencies Between Tasks",
                summary: "How to define task dependencies: >> syntax, trigger rules, branching, dynamic task generation, and task groups.",
                keyTakeaways: [
                    "Default trigger_rule: all_success — task runs only if all upstream tasks succeed",
                    "Other rules: all_done (always run), one_success (short-circuit), none_failed (skip-aware)",
                    "BranchPythonOperator: conditionally execute different task branches",
                    "TaskGroups: visually group related tasks (replaced SubDAGs)"
                ],
                interviewRelevance: "Designing robust DAG dependencies is a practical interview topic. Know trigger rules and branching patterns."
            },
            {
                number: 9,
                title: "Testing DAGs",
                summary: "How to write tests for Airflow DAGs: unit testing tasks, integration testing DAG structure, and validating pipeline behavior.",
                keyTakeaways: [
                    "Test DAG integrity: check for import errors, cycles, and required fields",
                    "Unit test tasks: mock operators and test Python callables independently",
                    "Integration tests: run tasks against test databases/environments",
                    "Use pytest fixtures for Airflow context injection"
                ],
                interviewRelevance: "Knowing how to test data pipelines elevates you above candidates who only talk about building them. Always mention testing in your designs."
            },
            {
                number: 10,
                title: "Running Tasks in Containers",
                summary: "Running Airflow tasks in Docker containers and Kubernetes for isolation, reproducibility, and scalability.",
                keyTakeaways: [
                    "DockerOperator: run tasks in isolated Docker containers",
                    "KubernetesPodOperator: scale tasks on Kubernetes (no shared dependencies)",
                    "Container-based execution provides dependency isolation between tasks",
                    "Production Airflow: use Kubernetes executor (one pod per task) for scalability"
                ],
                interviewRelevance: "Production Airflow on Kubernetes is the standard at scale companies. Know DockerOperator and KubernetesPodOperator."
            }
        ]
    }
];
