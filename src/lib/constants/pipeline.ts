import { PipelineLayer, PipelinePattern, PipelineNode, PipelineConnection } from "@/types";

// ============================================================
// Legacy pipeline nodes/connections (kept for backward compat)
// ============================================================
export const PIPELINE_NODES: PipelineNode[] = [
    { id: "node-airflow", toolId: "apache-airflow", x: 50, y: 15 },
    { id: "node-sources", toolId: "sources", x: 10, y: 50, label: "SOURCES" },
    { id: "node-kafka", toolId: "apache-kafka", x: 25, y: 50, label: "INGESTION" },
    { id: "node-spark", toolId: "apache-spark", x: 40, y: 50, label: "PROCESSING" },
    { id: "node-iceberg", toolId: "apache-iceberg", x: 55, y: 50, label: "STORAGE" },
    { id: "node-dbt", toolId: "dbt", x: 70, y: 50, label: "TRANSFORMATION" },
    { id: "node-consume", toolId: "consumption", x: 85, y: 50, label: "CONSUMPTION" },
    { id: "node-infra", toolId: "infrastructure", x: 50, y: 85, label: "INFRASTRUCTURE" },
];

export const PIPELINE_CONNECTIONS: PipelineConnection[] = [
    { from: "node-airflow", to: "node-kafka", color: "red-500", isDashed: true, label: "TRIGGER" },
    { from: "node-airflow", to: "node-spark", color: "red-500", isDashed: true },
    { from: "node-airflow", to: "node-dbt", color: "red-500", isDashed: true },
    { from: "node-sources", to: "node-kafka", label: "CDC / Push", subLabel: "Event Gen" },
    { from: "node-kafka", to: "node-spark", label: "Subscribe", subLabel: "Micro-batch" },
    { from: "node-spark", to: "node-iceberg", label: "Upsert/Merge", subLabel: "Write Parquet" },
    { from: "node-iceberg", to: "node-dbt", label: "Transform", subLabel: "SQL Logic" },
    { from: "node-dbt", to: "node-consume", label: "Serve Data", subLabel: "Analytics" },
    { from: "node-infra", to: "node-spark", color: "slate-500", isDashed: true, label: "HOST / COMPUTE" },
];

// ============================================================
// 7 Pipeline Layers — comprehensive data for interactive tabs
// ============================================================
export const PIPELINE_LAYERS: PipelineLayer[] = [
    // ── Layer 1: Sources & Ingestion ────────────────────────
    {
        id: "sources-ingestion",
        title: "Sources & Ingestion",
        subtitle: "Extract data from operational systems into the pipeline",
        description:
            "The entry point of every data pipeline. Data originates from transactional databases (OLTP), SaaS APIs, flat files, IoT devices, and event streams. Ingestion tools extract this data via batch pulls, CDC (Change Data Capture), or real-time event capture and land it into a staging area or message bus.",
        icon: "Database",
        color: "blue",
        tools: [
            {
                name: "Airbyte",
                description: "Open-source EL(T) platform with 350+ pre-built connectors. Runs as Docker containers, supports incremental sync, schema normalization, and CDC.",
                whenToUse: "When you need a self-hosted, no-code connector platform with broad SaaS/DB coverage.",
                slug: "airbyte",
            },
            {
                name: "Fivetran",
                description: "Fully managed data integration. Automated schema migration, log-based CDC, and 500+ connectors. Zero maintenance.",
                whenToUse: "Enterprise teams that want zero-ops ingestion with guaranteed SLAs.",
            },
            {
                name: "Debezium",
                description: "Open-source CDC platform that captures row-level changes from database transaction logs (WAL/binlog) and streams them to Kafka.",
                whenToUse: "When you need real-time CDC from PostgreSQL, MySQL, MongoDB, or SQL Server into Kafka.",
            },
            {
                name: "Custom API Extractors",
                description: "Python/Java scripts using requests/httpx to pull data from REST/GraphQL APIs. Often wrapped in Airflow tasks or containerized jobs.",
                whenToUse: "When no pre-built connector exists, or you need custom transformation during extraction.",
            },
        ],
        concepts: [
            { term: "CDC (Change Data Capture)", explanation: "Captures INSERT/UPDATE/DELETE events from a database's transaction log in real-time, avoiding expensive full-table scans." },
            { term: "Full Load vs Incremental", explanation: "Full load copies the entire table each run. Incremental only extracts rows changed since the last run (via timestamp or CDC). Incremental is preferred at scale." },
            { term: "Schema Drift", explanation: "When the source schema changes (new columns, type changes). Ingestion tools must detect and handle this gracefully — either auto-migrate or alert." },
            { term: "Backpressure", explanation: "When the downstream system cannot keep up with the ingestion rate. Proper backpressure handling prevents data loss and OOM errors." },
        ],
        codeSnippet: `# Debezium CDC connector config (Kafka Connect)
{
  "name": "pg-cdc-connector",
  "config": {
    "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
    "database.hostname": "postgres-primary",
    "database.port": "5432",
    "database.user": "replication_user",
    "database.dbname": "orders_db",
    "table.include.list": "public.orders,public.users",
    "topic.prefix": "cdc",
    "plugin.name": "pgoutput",
    "slot.name": "debezium_slot",
    "publication.name": "dbz_publication",
    "snapshot.mode": "initial",
    "transforms": "route",
    "transforms.route.type": "org.apache.kafka.connect.transforms.RegexRouter",
    "transforms.route.regex": "(.*)",
    "transforms.route.replacement": "raw.$1"
  }
}`,
        codeLanguage: "json",
        bestPractices: [
            "Prefer CDC over full-table scans for large tables (>1M rows)",
            "Always track high-water marks for incremental loads (updated_at column or LSN)",
            "Implement idempotent writes — re-running the same ingestion should not create duplicates",
            "Monitor source system load — extraction at peak hours can degrade OLTP performance",
            "Use schema registry to enforce contracts between producers and consumers",
            "Log every extraction run with row counts, timestamps, and checksums for auditability",
        ],
    },

    // ── Layer 2: Streaming & Messaging ──────────────────────
    {
        id: "streaming-messaging",
        title: "Streaming & Messaging",
        subtitle: "Decouple producers from consumers with durable message transport",
        description:
            "The backbone of real-time and event-driven architectures. Message brokers receive events from producers, durably store them, and deliver to one or more consumers. They enable decoupling, buffering, replay, and exactly-once semantics. Critical for CDC pipelines, real-time analytics, and microservice communication.",
        icon: "Radio",
        color: "purple",
        tools: [
            {
                name: "Apache Kafka",
                description: "Distributed event streaming platform. Append-only log with configurable retention (hours to forever). Supports partitioning, replication, consumer groups, and exactly-once semantics via transactions.",
                whenToUse: "Default choice for high-throughput event streaming (>100K events/sec). Battle-tested at LinkedIn, Uber, Netflix.",
                slug: "apache-kafka",
            },
            {
                name: "Apache Pulsar",
                description: "Multi-tenant messaging and streaming. Separates compute (brokers) from storage (BookKeeper). Native geo-replication and tiered storage.",
                whenToUse: "When you need multi-tenancy, geo-replication, or unified queuing + streaming in one system.",
            },
            {
                name: "Amazon Kinesis",
                description: "Fully managed streaming on AWS. Kinesis Data Streams for ingestion, Kinesis Data Firehose for auto-delivery to S3/Redshift. No cluster management.",
                whenToUse: "AWS-native teams wanting zero-ops streaming with tight S3/Lambda/Redshift integration.",
            },
            {
                name: "Google Pub/Sub",
                description: "Serverless messaging from GCP. Auto-scales, global routing, exactly-once delivery, dead-letter queues. Pay-per-message.",
                whenToUse: "GCP-native teams or event-driven architectures that need serverless auto-scaling.",
            },
        ],
        concepts: [
            { term: "Topic & Partition", explanation: "A topic is a logical channel for events. Partitions are physical shards within a topic — they enable parallelism. A topic with 12 partitions allows 12 concurrent consumers." },
            { term: "Consumer Group", explanation: "A set of consumers that cooperate to read from a topic. Each partition is assigned to exactly one consumer in the group, enabling parallel processing without duplication." },
            { term: "Exactly-Once Semantics (EOS)", explanation: "Guarantees each message is processed exactly once, even on failure/retry. Achieved via idempotent producers + transactional consumers in Kafka." },
            { term: "Schema Registry", explanation: "Central store for Avro/Protobuf/JSON schemas. Enforces compatibility rules (backward, forward, full) so producers can't break consumers." },
            { term: "Dead Letter Queue (DLQ)", explanation: "A separate topic/queue where messages that fail processing after N retries are sent. Prevents poison messages from blocking the pipeline." },
        ],
        codeSnippet: `# Python Kafka producer with Avro serialization
from confluent_kafka import SerializingProducer
from confluent_kafka.schema_registry import SchemaRegistryClient
from confluent_kafka.schema_registry.avro import AvroSerializer

schema_registry = SchemaRegistryClient({"url": "http://schema-registry:8081"})
avro_serializer = AvroSerializer(
    schema_registry_client=schema_registry,
    schema_str="""{"type":"record","name":"Order","fields":[
        {"name":"order_id","type":"string"},
        {"name":"user_id","type":"string"},
        {"name":"amount","type":"double"},
        {"name":"created_at","type":"string"}
    ]}""",
)

producer = SerializingProducer({
    "bootstrap.servers": "kafka-broker:9092",
    "key.serializer": lambda k, ctx: k.encode("utf-8"),
    "value.serializer": avro_serializer,
    "acks": "all",                  # Wait for all replicas
    "enable.idempotence": True,     # Exactly-once producer
    "retries": 5,
})

producer.produce(
    topic="orders.raw",
    key=order["order_id"],
    value=order,
    on_delivery=lambda err, msg: print(f"Delivered to {msg.topic()}[{msg.partition()}]")
)
producer.flush()`,
        codeLanguage: "python",
        bestPractices: [
            "Choose partition key carefully — skewed keys cause hot partitions and consumer lag",
            "Set replication factor >= 3 for production topics",
            "Use Schema Registry to enforce backward-compatible schema evolution",
            "Monitor consumer lag — lag > retention period = data loss",
            "Enable compression (lz4 or zstd) for high-throughput topics to reduce network I/O",
            "Configure Dead Letter Queues for messages that fail processing after retries",
        ],
    },

    // ── Layer 3: Processing & Compute ───────────────────────
    {
        id: "processing-compute",
        title: "Processing & Compute",
        subtitle: "Transform, enrich, and aggregate data at scale",
        description:
            "The compute engine that performs heavy transformations: joins, aggregations, deduplication, windowing, and ML feature engineering. Can run in batch mode (process all data at once) or stream mode (process events continuously). The choice between engines depends on latency requirements, data volume, and team expertise.",
        icon: "Cpu",
        color: "orange",
        tools: [
            {
                name: "Apache Spark",
                description: "Unified engine for batch and stream processing. In-memory computation, Spark SQL, DataFrame API, MLlib, and GraphX. Runs on K8s, YARN, or standalone.",
                whenToUse: "Default for large-scale batch processing (TB+ data), ETL pipelines, and ML feature engineering.",
                slug: "apache-spark",
            },
            {
                name: "Apache Flink",
                description: "True stream-first engine with event-time processing, exactly-once state, and sub-second latency. Also supports batch via bounded streams.",
                whenToUse: "When you need true event-time streaming with complex windowing (session windows, CEP) and stateful processing.",
                slug: "apache-flink",
            },
            {
                name: "dbt (data build tool)",
                description: "SQL-first transformation tool. Models are SELECT statements that dbt materializes as tables/views. Built-in testing, documentation, and lineage.",
                whenToUse: "For SQL-based transformations in the warehouse/lakehouse. Ideal for analytics engineering teams.",
                slug: "dbt",
            },
            {
                name: "Trino (formerly PrestoSQL)",
                description: "Distributed SQL query engine for federated queries across multiple data sources (S3, PostgreSQL, Kafka, Elasticsearch) without moving data.",
                whenToUse: "Ad-hoc analytics across heterogeneous sources, or as the SQL layer on top of a data lake.",
            },
            {
                name: "Polars",
                description: "Lightning-fast DataFrame library in Rust with Python bindings. Lazy evaluation, multi-threaded, and memory-efficient. 10-100x faster than Pandas.",
                whenToUse: "Single-node data processing where Pandas is too slow but Spark is overkill (datasets <100GB).",
            },
        ],
        concepts: [
            { term: "Batch vs Stream Processing", explanation: "Batch processes a bounded dataset in one run (e.g., daily ETL). Stream processes unbounded data continuously as it arrives. Hybrid (micro-batch) processes small batches at short intervals." },
            { term: "Shuffle", explanation: "Redistributing data across partitions during joins or group-bys. The most expensive operation in distributed systems — causes network I/O and disk spills." },
            { term: "Windowing", explanation: "Grouping stream events by time intervals: Tumbling (fixed non-overlapping), Sliding (overlapping), Session (gap-based), and Global windows." },
            { term: "Lazy Evaluation", explanation: "Transformations are recorded as a plan (DAG) but not executed until an action (collect, write) triggers computation. Enables query optimization." },
            { term: "Broadcast Join", explanation: "When one table is small enough to fit in memory, broadcast it to all worker nodes to avoid shuffling the large table. Drastically speeds up joins." },
        ],
        codeSnippet: `# PySpark: Incremental CDC merge into Iceberg table
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, when, current_timestamp

spark = SparkSession.builder \\
    .appName("cdc-merge-orders") \\
    .config("spark.sql.catalog.lakehouse", "org.apache.iceberg.spark.SparkCatalog") \\
    .config("spark.sql.catalog.lakehouse.type", "rest") \\
    .config("spark.sql.catalog.lakehouse.uri", "http://iceberg-rest:8181") \\
    .getOrCreate()

# Read CDC events from Kafka (Avro deserialized)
cdc_df = spark.read \\
    .format("kafka") \\
    .option("kafka.bootstrap.servers", "kafka:9092") \\
    .option("subscribe", "cdc.public.orders") \\
    .option("startingOffsets", "earliest") \\
    .load() \\
    .selectExpr("CAST(value AS STRING) as json_str") \\
    .select(from_json("json_str", schema).alias("data")) \\
    .select("data.*")

# MERGE INTO for upsert (Iceberg supports MERGE)
cdc_df.createOrReplaceTempView("cdc_orders")

spark.sql("""
    MERGE INTO lakehouse.bronze.orders AS target
    USING cdc_orders AS source
    ON target.order_id = source.order_id
    WHEN MATCHED AND source.op = 'd' THEN DELETE
    WHEN MATCHED THEN UPDATE SET *
    WHEN NOT MATCHED AND source.op != 'd' THEN INSERT *
""")`,
        codeLanguage: "python",
        bestPractices: [
            "Tune spark.sql.shuffle.partitions based on data size (default 200 is rarely optimal)",
            "Use broadcast joins when one side is <100MB to avoid expensive shuffles",
            "Prefer Spark SQL/DataFrame API over RDDs — the Catalyst optimizer generates better execution plans",
            "Monitor executor memory and GC — spill to disk drastically slows processing",
            "For dbt: keep models modular (staging → intermediate → marts) and test every model",
            "Write idempotent transformations — re-running should produce the same output",
        ],
    },

    // ── Layer 4: Storage & Table Formats ────────────────────
    {
        id: "storage-table-formats",
        title: "Storage & Table Formats",
        subtitle: "Durable, scalable storage with ACID guarantees on data lakes",
        description:
            "Data is persisted in cloud object storage (S3, GCS, ADLS) as columnar files (Parquet, ORC). Open table formats (Iceberg, Delta Lake, Hudi) add ACID transactions, time travel, schema evolution, and partition evolution on top of these files — turning a data lake into a lakehouse.",
        icon: "HardDrive",
        color: "slate",
        tools: [
            {
                name: "Apache Iceberg",
                description: "Open table format with hidden partitioning, schema evolution, time travel, and snapshot isolation. Native support in Spark, Flink, Trino, and Snowflake.",
                whenToUse: "Default choice for new lakehouse projects. Best multi-engine support and most active community (2024-2026).",
                slug: "apache-iceberg",
            },
            {
                name: "Delta Lake",
                description: "Open table format by Databricks. ACID transactions via a JSON transaction log. Optimistic concurrency, Z-order clustering, and Liquid Clustering.",
                whenToUse: "Databricks-centric environments or when you need tight Unity Catalog integration.",
            },
            {
                name: "Apache Hudi",
                description: "Table format optimized for incremental upserts and CDC ingestion. Copy-on-Write and Merge-on-Read table types. Built-in compaction and cleaning.",
                whenToUse: "When your primary workload is high-frequency upserts from CDC streams.",
            },
            {
                name: "Cloud Object Storage (S3/GCS/ADLS)",
                description: "Infinitely scalable, durable (11 nines) object storage. The physical layer where all lakehouse data lives as Parquet/ORC files. ~$0.023/GB/month.",
                whenToUse: "Always — this is the foundational storage layer for all modern data architectures.",
            },
        ],
        concepts: [
            { term: "Lakehouse Architecture", explanation: "Combines the low-cost storage of a data lake with the ACID reliability of a data warehouse. Enabled by open table formats (Iceberg, Delta, Hudi) on top of object storage." },
            { term: "Time Travel", explanation: "Query data as it existed at any point in history by referencing older snapshots. Essential for debugging, auditing, and reproducible ML training." },
            { term: "Schema Evolution", explanation: "Adding, renaming, or reordering columns without rewriting existing data files. Iceberg supports full schema evolution including nested structs." },
            { term: "Partition Evolution", explanation: "Changing the partitioning strategy (e.g., from daily to hourly) without rewriting historical data. Only Iceberg supports this natively." },
            { term: "Compaction", explanation: "Merging many small files into fewer, larger files. Small files cause excessive metadata overhead and slow query planning." },
        ],
        codeSnippet: `-- Iceberg table DDL with partition evolution & time travel
CREATE TABLE lakehouse.silver.orders (
    order_id     STRING,
    user_id      STRING,
    product_id   STRING,
    amount       DECIMAL(12,2),
    currency     STRING,
    status       STRING,
    created_at   TIMESTAMP,
    updated_at   TIMESTAMP,
    _cdc_op      STRING,
    _ingested_at TIMESTAMP
)
USING iceberg
PARTITIONED BY (days(created_at), bucket(16, user_id))
TBLPROPERTIES (
    'write.format.default' = 'parquet',
    'write.parquet.compression-codec' = 'zstd',
    'write.metadata.delete-after-commit.enabled' = 'true',
    'write.metadata.previous-versions-max' = '100',
    'history.expire.max-snapshot-age-ms' = '604800000'  -- 7 days
);

-- Time travel: query yesterday's snapshot
SELECT * FROM lakehouse.silver.orders
  FOR SYSTEM_TIME AS OF TIMESTAMP '2026-02-15 00:00:00';

-- Partition evolution: switch from daily to hourly (no rewrite!)
ALTER TABLE lakehouse.silver.orders
  ADD PARTITION FIELD hours(created_at);`,
        codeLanguage: "sql",
        bestPractices: [
            "Use hidden partitioning (Iceberg) instead of Hive-style partition columns — cleaner queries, no partition column in SELECT",
            "Run compaction regularly to merge small files (<128MB target file size)",
            "Set snapshot expiration policies to control metadata growth and storage costs",
            "Choose Parquet + ZSTD compression for the best balance of read speed and storage efficiency",
            "Implement table maintenance jobs: expire snapshots, remove orphan files, rewrite data files",
            "Use branching/tagging for safe schema migrations and A/B testing on data",
        ],
    },

    // ── Layer 5: Orchestration & Workflow ────────────────────
    {
        id: "orchestration-workflow",
        title: "Orchestration & Workflow",
        subtitle: "Schedule, coordinate, and monitor complex data workflows",
        description:
            "The 'brain' of the data platform. Orchestrators define workflows as DAGs (Directed Acyclic Graphs), manage task dependencies, handle retries, backfills, and SLAs. Modern orchestrators support asset-aware scheduling (Airflow 2.x datasets / Dagster assets), dynamic task generation, and containerized execution (KubernetesPodOperator). This is where all pipeline components are wired together into production-grade workflows.",
        icon: "Wind",
        color: "red",
        tools: [
            {
                name: "Apache Airflow",
                description: "The industry standard. Python-based DAGs, 1000+ operators, rich UI, Celery/K8s executors, asset-aware scheduling (2.x+), TaskGroups, branching, sensors, XCom for inter-task communication.",
                whenToUse: "Default for batch/ELT orchestration. Massive community, enterprise support via Astronomer/MWAA/Cloud Composer.",
                slug: "apache-airflow",
            },
            {
                name: "Dagster",
                description: "Software-defined assets (data-first, not task-first). Built-in type checking, IO managers, partitioning, and observability. Dagster+ for managed deployment.",
                whenToUse: "When you prefer asset-centric (not task-centric) orchestration with strong local dev experience and built-in data lineage.",
            },
            {
                name: "Prefect",
                description: "Python-native workflow orchestration. Minimal boilerplate — just decorate functions with @flow and @task. Hybrid execution model (local agent + cloud UI).",
                whenToUse: "Teams that want Pythonic simplicity with less boilerplate than Airflow. Good for ML workflows.",
            },
            {
                name: "Mage",
                description: "Modern data pipeline tool with built-in notebook-style UI. Drag-and-drop blocks for Extract, Transform, Load. Real-time pipeline support.",
                whenToUse: "Small teams or startups wanting a visual, low-code pipeline builder with real-time capabilities.",
            },
        ],
        concepts: [
            { term: "DAG (Directed Acyclic Graph)", explanation: "A graph of tasks with directed edges (dependencies) and no cycles. Task B depends on A means A must succeed before B runs. This is the core abstraction of workflow orchestration." },
            { term: "Idempotency", explanation: "Running a task multiple times with the same input produces the same output. Critical for safe retries and backfills. Achieve via MERGE/upsert instead of INSERT, and deterministic file paths." },
            { term: "Backfill", explanation: "Re-running a DAG for historical date ranges. Airflow creates a DAG Run per logical_date. Idempotent tasks are mandatory for safe backfills." },
            { term: "TaskGroup", explanation: "Logical grouping of related tasks within a DAG (replaced deprecated SubDAGs). Displayed as a collapsible box in the Airflow UI. No separate executor overhead." },
            { term: "Sensor", explanation: "A special operator that waits for an external condition (file exists, partition available, API returns 200) before proceeding. Modes: poke (blocks worker) vs reschedule (frees worker slot)." },
            { term: "XCom (Cross-Communication)", explanation: "Mechanism for tasks to pass small data to downstream tasks. Stored in metadata DB. Use for passing file paths, row counts, or status flags — never for large datasets." },
            { term: "Trigger Rules", explanation: "Controls when a task runs based on upstream status: all_success (default), all_failed, one_success, none_failed, all_done. Essential for branching and error-handling patterns." },
            { term: "Asset-Aware Scheduling", explanation: "Airflow 2.4+ Datasets / Dagster Assets. Instead of cron, a DAG runs when its input datasets are updated by another DAG. Enables data-driven, event-based orchestration." },
        ],
        codeSnippet: `# Production Airflow DAG — Complex E-Commerce Pipeline
# Features: TaskGroups, Branching, Sensors, XCom, SLA, Callbacks
from datetime import datetime, timedelta
from airflow import DAG
from airflow.decorators import task, task_group
from airflow.operators.python import BranchPythonOperator
from airflow.operators.empty import EmptyOperator
from airflow.providers.apache.spark.operators.spark_submit import SparkSubmitOperator
from airflow.providers.common.sql.sensors.sql import SqlSensor
from airflow.providers.slack.operators.slack_webhook import SlackWebhookOperator
from airflow.providers.cncf.kubernetes.operators.pod import KubernetesPodOperator
from airflow.utils.trigger_rule import TriggerRule
from airflow.datasets import Dataset

# Define datasets for asset-aware scheduling
ORDERS_BRONZE = Dataset("s3://lakehouse/bronze/orders")
ORDERS_SILVER = Dataset("s3://lakehouse/silver/orders")
ORDERS_GOLD   = Dataset("s3://lakehouse/gold/order_metrics")

default_args = {
    "owner": "data-engineering",
    "retries": 3,
    "retry_delay": timedelta(minutes=5),
    "retry_exponential_backoff": True,
    "execution_timeout": timedelta(hours=2),
    "sla": timedelta(hours=4),
    "on_failure_callback": lambda ctx: slack_alert(ctx, "FAILED"),
    "on_sla_miss_callback": lambda ctx: slack_alert(ctx, "SLA MISS"),
}

with DAG(
    dag_id="ecommerce_daily_pipeline",
    schedule="0 2 * * *",  # Daily at 2 AM UTC
    start_date=datetime(2026, 1, 1),
    catchup=False,
    max_active_runs=1,
    tags=["production", "ecommerce", "daily"],
    default_args=default_args,
    doc_md="""## E-Commerce Daily Pipeline
    Ingests orders, processes through medallion layers,
    runs quality checks, and serves to BI/ML.""",
) as dag:

    # ── SENSOR: Wait for source data ──
    wait_for_source = SqlSensor(
        task_id="wait_for_source_data",
        conn_id="postgres_oltp",
        sql="""SELECT COUNT(*) FROM orders
               WHERE created_at::date = '{{ ds }}'
               HAVING COUNT(*) > 0""",
        mode="reschedule",       # Free worker slot while waiting
        poke_interval=300,       # Check every 5 min
        timeout=3600,            # Fail after 1 hour
    )

    # ── TASKGROUP: Ingestion (Bronze Layer) ──
    @task_group(group_id="ingest_bronze")
    def ingest_bronze():
        extract_orders = SparkSubmitOperator(
            task_id="extract_orders",
            application="/opt/spark/jobs/extract_orders.py",
            conn_id="spark_k8s",
            conf={"spark.kubernetes.namespace": "spark-jobs"},
            application_args=["--date", "{{ ds }}"],
            outlets=[ORDERS_BRONZE],  # Triggers downstream DAGs
        )

        extract_users = KubernetesPodOperator(
            task_id="extract_users",
            namespace="data-jobs",
            image="data-platform/api-extractor:latest",
            cmds=["python", "extract_users.py"],
            arguments=["--date", "{{ ds }}"],
            get_logs=True,
        )

        extract_products = KubernetesPodOperator(
            task_id="extract_products",
            namespace="data-jobs",
            image="data-platform/api-extractor:latest",
            cmds=["python", "extract_products.py"],
        )

        [extract_orders, extract_users, extract_products]

    # ── TASKGROUP: Transform (Silver Layer) ──
    @task_group(group_id="transform_silver")
    def transform_silver():
        dbt_staging = KubernetesPodOperator(
            task_id="dbt_run_staging",
            image="data-platform/dbt:latest",
            cmds=["dbt", "run"],
            arguments=["--select", "staging.*", "--target", "prod"],
            outlets=[ORDERS_SILVER],
        )

        dbt_intermediate = KubernetesPodOperator(
            task_id="dbt_run_intermediate",
            image="data-platform/dbt:latest",
            cmds=["dbt", "run"],
            arguments=["--select", "intermediate.*", "--target", "prod"],
        )

        dbt_staging >> dbt_intermediate

    # ── BRANCHING: Decide based on data volume ──
    @task
    def check_data_volume(**context):
        row_count = context["ti"].xcom_pull(
            task_ids="ingest_bronze.extract_orders", key="row_count"
        )
        if row_count and int(row_count) > 1_000_000:
            return "transform_silver.dbt_run_staging"
        else:
            return "skip_heavy_processing"

    branch = BranchPythonOperator(
        task_id="branch_on_volume",
        python_callable=check_data_volume,
    )

    skip_path = EmptyOperator(task_id="skip_heavy_processing")

    # ── TASKGROUP: Gold Layer & Serving ──
    @task_group(group_id="build_gold")
    def build_gold():
        dbt_marts = KubernetesPodOperator(
            task_id="dbt_run_marts",
            image="data-platform/dbt:latest",
            cmds=["dbt", "run"],
            arguments=["--select", "marts.*", "--target", "prod"],
            outlets=[ORDERS_GOLD],
        )

        dbt_test = KubernetesPodOperator(
            task_id="dbt_test",
            image="data-platform/dbt:latest",
            cmds=["dbt", "test"],
            arguments=["--select", "marts.*", "--target", "prod"],
        )

        dbt_marts >> dbt_test

    # ── Quality Gate (runs regardless of branch) ──
    quality_gate = KubernetesPodOperator(
        task_id="run_great_expectations",
        namespace="data-jobs",
        image="data-platform/ge-runner:latest",
        cmds=["python", "run_checkpoint.py"],
        arguments=["--suite", "orders_silver", "--date", "{{ ds }}"],
        trigger_rule=TriggerRule.NONE_FAILED,  # Run if no upstream failed
    )

    # ── Notification (always runs) ──
    notify = SlackWebhookOperator(
        task_id="notify_slack",
        slack_webhook_conn_id="slack_data_alerts",
        message=":white_check_mark: *E-Commerce Pipeline* completed for {{ ds }}",
        trigger_rule=TriggerRule.ALL_DONE,
    )

    # ── DAG Wiring ──
    wait_for_source >> ingest_bronze() >> branch
    branch >> transform_silver() >> build_gold() >> quality_gate
    branch >> skip_path >> quality_gate
    quality_gate >> notify`,
        codeLanguage: "python",
        bestPractices: [
            "Make every task idempotent — safe to retry and backfill without side effects",
            "Use TaskGroups instead of SubDAGs (deprecated) for logical grouping",
            "Prefer KubernetesPodOperator for isolation — each task gets its own container with independent dependencies",
            "Use 'reschedule' mode for sensors to free up worker slots during long waits",
            "Keep DAG files lightweight — heavy imports slow down the scheduler's DAG parsing",
            "Use XCom only for small metadata (file paths, row counts) — never pass large datasets",
            "Set SLAs and failure callbacks for production DAGs — silent failures are the worst failures",
            "Use Datasets/Assets for cross-DAG dependencies instead of ExternalTaskSensor",
            "Version control your DAGs like application code — CI/CD with linting, testing, and staged rollout",
            "Monitor DAG parsing time, scheduler heartbeat, and task slot utilization in Airflow's metrics",
        ],
    },

    // ── Layer 6: Data Quality & Governance ──────────────────
    {
        id: "quality-governance",
        title: "Data Quality & Governance",
        subtitle: "Test, validate, catalog, and govern data assets",
        description:
            "The safety net of the data platform. Quality checks run after every ingestion and transformation to catch schema changes, null spikes, volume anomalies, and distribution shifts before bad data reaches consumers. Governance covers data cataloging, lineage tracking, access control, PII masking, and compliance (GDPR/CCPA). Without this layer, data teams lose trust — and when trust is gone, nobody uses the data.",
        icon: "Shield",
        color: "emerald",
        tools: [
            {
                name: "Great Expectations",
                description: "Python framework for data validation. Define 'expectations' (e.g., column X is never null, values are between 0-100) as code. Generates data docs, integrates with Airflow/Spark/Pandas.",
                whenToUse: "When you want programmatic, version-controlled data quality checks integrated into CI/CD pipelines.",
                slug: "great-expectations",
            },
            {
                name: "Soda Core",
                description: "YAML-based data quality checks. Write checks in plain YAML, run via CLI or Airflow. Soda Cloud for dashboards, alerting, and anomaly detection.",
                whenToUse: "When you want simple, readable quality checks without writing Python. Good for teams with mixed SQL/Python skills.",
            },
            {
                name: "dbt Tests",
                description: "Built-in testing framework: unique, not_null, accepted_values, relationships. Custom tests via SQL. Run as part of dbt build. Zero additional infrastructure.",
                whenToUse: "For SQL-based quality checks tightly coupled with your dbt transformation models.",
                slug: "dbt",
            },
            {
                name: "DataHub",
                description: "Open-source metadata platform by LinkedIn. Data catalog, lineage, column-level profiling, governance policies, and data discovery. REST + GraphQL API.",
                whenToUse: "When you need a centralized data catalog with automated lineage from Airflow, Spark, dbt, and Kafka.",
            },
            {
                name: "Unity Catalog (Databricks)",
                description: "Unified governance for the Databricks Lakehouse. Fine-grained access control (row/column level), data lineage, audit logs, and AI model governance.",
                whenToUse: "Databricks-centric environments needing centralized governance across workspaces and clouds.",
            },
        ],
        concepts: [
            { term: "Data Contract", explanation: "A formal agreement between data producers and consumers specifying schema, SLAs, quality rules, and ownership. ODCS (Open Data Contract Standard) is emerging as the standard format." },
            { term: "Data Lineage", explanation: "The complete traceability of data from source to consumption: which tables were read, what transformations were applied, and who consumed the output. Critical for debugging and compliance." },
            { term: "Data Observability", explanation: "Proactive monitoring of data health across 5 pillars: freshness (is data arriving on time?), volume (are row counts expected?), schema (did columns change?), distribution (are values normal?), and lineage (what's upstream?)." },
            { term: "SCD (Slowly Changing Dimension)", explanation: "Strategies for handling dimension changes: Type 1 (overwrite), Type 2 (add new row with validity dates), Type 3 (add previous_value column). Type 2 is most common in data warehousing." },
            { term: "PII Masking", explanation: "Protecting personally identifiable information by hashing, tokenizing, or removing sensitive fields. Dynamic masking shows different data based on user roles." },
        ],
        codeSnippet: `# Great Expectations: comprehensive data quality checkpoint
import great_expectations as gx

context = gx.get_context()

# Connect to Iceberg/Spark data source
datasource = context.sources.add_spark("lakehouse_spark")
data_asset = datasource.add_dataframe_asset("orders_silver")

# Build a comprehensive expectation suite
suite = context.add_expectation_suite("orders_silver_suite")

# Schema checks
suite.add_expectation(
    gx.expectations.ExpectTableColumnsToMatchOrderedList(
        column_list=["order_id", "user_id", "amount", "status", "created_at"]
    )
)

# Completeness checks
suite.add_expectation(
    gx.expectations.ExpectColumnValuesToNotBeNull(column="order_id")
)
suite.add_expectation(
    gx.expectations.ExpectColumnValuesToNotBeNull(
        column="amount", mostly=0.99  # Allow 1% nulls
    )
)

# Range & distribution checks
suite.add_expectation(
    gx.expectations.ExpectColumnValuesToBeBetween(
        column="amount", min_value=0, max_value=1_000_000
    )
)
suite.add_expectation(
    gx.expectations.ExpectColumnDistinctValuesToBeInSet(
        column="status",
        value_set=["pending", "confirmed", "shipped", "delivered", "cancelled"]
    )
)

# Volume checks (compare to historical)
suite.add_expectation(
    gx.expectations.ExpectTableRowCountToBeBetween(
        min_value=10_000, max_value=10_000_000
    )
)

# Uniqueness & referential integrity
suite.add_expectation(
    gx.expectations.ExpectColumnValuesToBeUnique(column="order_id")
)

# Freshness: latest record should be recent
suite.add_expectation(
    gx.expectations.ExpectColumnMaxToBeBetween(
        column="created_at",
        min_value="2026-02-15T00:00:00",
        max_value="2026-02-16T23:59:59"
    )
)

# Run validation & generate data docs
results = context.run_checkpoint(
    checkpoint_name="orders_checkpoint",
    validations=[{"batch_request": batch_request, "expectation_suite_name": "orders_silver_suite"}]
)

if not results.success:
    raise Exception(f"Quality gate FAILED: {results.statistics}")`,
        codeLanguage: "python",
        bestPractices: [
            "Run quality checks after every ingestion and transformation — never push-to-prod without validation",
            "Define quality as code — version-controlled expectations that evolve with your schema",
            "Set up anomaly detection for volume and distribution — catches issues that static rules miss",
            "Implement circuit breakers: if quality check fails, stop downstream processing immediately",
            "Track data freshness SLAs — 'data arrived but is 6 hours stale' is a quality issue",
            "Column-level lineage is essential for impact analysis when upstream schemas change",
            "Mask PII in non-production environments — never copy production data to dev/staging without masking",
            "Maintain a data catalog (DataHub, Unity Catalog) — if people can't find data, they'll create duplicates",
        ],
    },

    // ── Layer 7: Serving & Consumption ──────────────────────
    {
        id: "serving-consumption",
        title: "Serving & Consumption",
        subtitle: "Deliver data to dashboards, ML models, and operational systems",
        description:
            "The final mile — where data creates business value. The Gold layer serves curated, aggregated data to BI tools (Looker, Tableau, Superset), ML feature stores (Feast, Tecton), reverse ETL tools (Census, Hightouch), and API endpoints. A semantic layer (dbt Metrics, Cube.js, AtScale) provides a single source of truth for metric definitions, ensuring everyone calculates 'revenue' or 'churn rate' the same way.",
        icon: "BarChart3",
        color: "green",
        tools: [
            {
                name: "Looker / Tableau",
                description: "Enterprise BI platforms. Looker uses LookML (semantic modeling language) on top of warehouses. Tableau offers drag-and-drop visual analytics with a desktop client and server.",
                whenToUse: "Enterprise teams needing governed, self-service analytics with role-based access and embedded dashboards.",
            },
            {
                name: "Apache Superset / Metabase",
                description: "Open-source BI alternatives. Superset is SQL-native with rich visualizations. Metabase offers no-code exploration with a simpler learning curve.",
                whenToUse: "When you want powerful BI without vendor lock-in or licensing costs. Superset for power users, Metabase for business users.",
            },
            {
                name: "Feast (Feature Store)",
                description: "Open-source feature store for ML. Manages feature definitions, serves features online (Redis) and offline (file/warehouse), ensures training-serving consistency.",
                whenToUse: "When ML teams need consistent feature values between training pipelines and real-time model serving.",
            },
            {
                name: "Census / Hightouch (Reverse ETL)",
                description: "Sync data from the warehouse back to operational tools: CRM (Salesforce), marketing (HubSpot), ads (Google/Facebook), and customer support (Zendesk).",
                whenToUse: "When business teams need data-driven automation in their operational tools without custom API integrations.",
            },
            {
                name: "Semantic Layer (dbt Metrics / Cube.js)",
                description: "Centralized metric definitions: how to calculate revenue, churn, LTV, etc. Ensures consistent numbers across every BI tool, notebook, and API consumer.",
                whenToUse: "When different teams report different numbers for the same metric — the semantic layer provides one source of truth.",
            },
        ],
        concepts: [
            { term: "Semantic Layer", explanation: "An abstraction layer between raw data and consumers that defines metrics, dimensions, and relationships. Ensures everyone computes 'monthly active users' or 'revenue' identically." },
            { term: "Reverse ETL", explanation: "The inverse of traditional ETL: syncing curated data from the warehouse back into operational SaaS tools. Examples: push customer segments to HubSpot for targeted campaigns." },
            { term: "Feature Store", explanation: "Centralized repository for ML features. Solves training-serving skew by ensuring the exact same feature computation logic is used for both model training (batch) and inference (online)." },
            { term: "Materialized View", explanation: "A pre-computed query result stored as a table. Refreshed periodically. Dramatically speeds up dashboard queries by avoiding expensive joins and aggregations at query time." },
            { term: "Data Mesh", explanation: "Decentralized data ownership: each domain team owns, builds, and serves their own data products. Central platform provides self-serve infrastructure. Contrast with centralized data team model." },
        ],
        codeSnippet: `# Feast Feature Store: define, materialize, and serve features
from datetime import timedelta
from feast import Entity, FeatureView, Field, FileSource, FeatureStore
from feast.types import Float32, Int64, String

# Define data source (offline: Parquet on S3, managed by Iceberg)
orders_source = FileSource(
    path="s3://lakehouse/gold/user_features/*.parquet",
    timestamp_field="event_timestamp",
    created_timestamp_column="created_at",
)

# Define entity (the "join key")
user = Entity(
    name="user_id",
    join_keys=["user_id"],
    description="Unique user identifier",
)

# Define feature view
user_features = FeatureView(
    name="user_order_features",
    entities=[user],
    ttl=timedelta(days=1),
    schema=[
        Field(name="total_orders_30d", dtype=Int64),
        Field(name="avg_order_value_30d", dtype=Float32),
        Field(name="days_since_last_order", dtype=Int64),
        Field(name="preferred_category", dtype=String),
        Field(name="lifetime_value", dtype=Float32),
        Field(name="churn_risk_score", dtype=Float32),
    ],
    online=True,
    source=orders_source,
    tags={"team": "ml-platform", "tier": "production"},
)

# Materialize features to online store (Redis)
store = FeatureStore(repo_path=".")
store.materialize_incremental(end_date=datetime.utcnow())

# Online serving: low-latency feature retrieval for real-time inference
features = store.get_online_features(
    features=[
        "user_order_features:total_orders_30d",
        "user_order_features:avg_order_value_30d",
        "user_order_features:churn_risk_score",
    ],
    entity_rows=[{"user_id": "usr_abc123"}],
).to_dict()
# Returns: {"total_orders_30d": [12], "avg_order_value_30d": [85.50], ...}`,
        codeLanguage: "python",
        bestPractices: [
            "Define all business metrics in a semantic layer — never let BI tools define their own metric calculations",
            "Pre-aggregate heavy queries as materialized views or summary tables for dashboard performance",
            "Use a feature store for ML to eliminate training-serving skew — the #1 cause of model degradation in production",
            "Cache frequently accessed dashboard queries — stale-while-revalidate pattern works well for analytics",
            "Implement row-level security in your serving layer — different users should see different data based on their role",
            "Monitor query patterns — if 80% of queries hit 3 tables, optimize those tables aggressively (partitioning, clustering, caching)",
            "For Reverse ETL: sync incrementally, not full-table — watch API rate limits on destination tools",
        ],
    },
];

// ============================================================
// 4 Production Pipeline Patterns
// ============================================================
export const PIPELINE_PATTERNS: PipelinePattern[] = [
    // ── Pattern 1: Batch ELT Pipeline ───────────────────────
    {
        id: "batch-elt",
        title: "Batch ELT Pipeline",
        subtitle: "CLASSIC PATTERN — Schedule-based daily/hourly processing",
        description:
            "The most common data pipeline pattern. An orchestrator (Airflow) schedules extraction from source systems, lands raw data into the Bronze layer, transforms through Silver and Gold via dbt, runs quality checks, and serves to BI tools. Medallion architecture (Bronze → Silver → Gold) provides progressive data refinement. This pattern handles 80% of analytics use cases.",
        icon: "Clock",
        color: "red",
        steps: [
            { label: "Source Databases", color: "blue", icon: "Database", technology: "PostgreSQL / MySQL", description: "Operational OLTP databases storing live transactional data — orders, users, products, payments." },
            { label: "SaaS APIs", color: "blue", icon: "Cloud", technology: "Stripe / Salesforce / HubSpot", description: "Third-party SaaS platforms exposing data via REST/GraphQL APIs." },
            { label: "File Sources", color: "blue", icon: "FileText", technology: "SFTP / S3 Drop", description: "CSV, Excel, or JSON files uploaded by partners or internal teams." },
            { label: "Airbyte Extract", color: "blue", icon: "Download", technology: "Airbyte", description: "Managed EL tool that connects to 300+ sources. Handles CDC, full refresh, incremental sync." },
            { label: "Airflow Orchestrator", color: "red", icon: "Clock", technology: "Apache Airflow", description: "DAG-based scheduler that coordinates the entire pipeline. Manages dependencies, retries, alerting." },
            { label: "Bronze Layer (Raw)", color: "amber", icon: "HardDrive", technology: "S3 / GCS / ADLS", description: "Raw landing zone — exact copy from source in Parquet format. Append-only, immutable." },
            { label: "Spark Processing", color: "orange", icon: "Sparkles", technology: "Apache Spark", description: "Distributed compute engine for type casting, deduplication, null handling, and schema enforcement." },
            { label: "Silver Layer (Clean)", color: "cyan", icon: "Table2", technology: "Apache Iceberg", description: "Clean, conformed data in ACID-compliant lakehouse tables. Supports time-travel and schema evolution." },
            { label: "dbt Transformations", color: "orange", icon: "Wrench", technology: "dbt Core", description: "SQL-based business logic: joins, aggregations, window functions. Version-controlled in Git." },
            { label: "Gold Layer (Marts)", color: "emerald", icon: "Crown", technology: "dbt + Iceberg", description: "Business-ready dimensional models: fct_revenue, dim_customers. Optimized for analytics." },
            { label: "Data Quality Gates", color: "emerald", icon: "ShieldCheck", technology: "dbt Tests / Soda / GE", description: "Automated validation: uniqueness, freshness, value ranges. Blocks bad data from consumers." },
            { label: "BI Dashboards", color: "green", icon: "BarChart3", technology: "Looker / Tableau / Metabase", description: "Self-service analytics dashboards consuming Gold marts. Auto-refresh on pipeline completion." },
            { label: "Reverse ETL", color: "green", icon: "Upload", technology: "Census / Hightouch", description: "Pushes Gold-layer insights back into operational tools: CRM lead scores, marketing segments." },
        ],
        codeSnippet: `# Airflow DAG: Full Batch ELT with Medallion Architecture
# Complex DAG with TaskGroups, dynamic tasks, and cross-DAG datasets
from airflow import DAG
from airflow.decorators import task, task_group
from airflow.providers.airbyte.operators.airbyte import AirbyteTriggerSyncOperator
from airflow.providers.cncf.kubernetes.operators.pod import KubernetesPodOperator
from airflow.providers.common.sql.operators.sql import SQLExecuteQueryOperator
from airflow.utils.trigger_rule import TriggerRule
from airflow.datasets import Dataset
from datetime import datetime, timedelta

BRONZE_DATASET = Dataset("s3://lake/bronze/orders")
GOLD_DATASET = Dataset("s3://lake/gold/order_metrics")

# Dynamic table list — generates tasks per table
TABLES = ["orders", "users", "products", "payments", "shipments"]

with DAG(
    "batch_elt_medallion",
    schedule="0 3 * * *",
    start_date=datetime(2026, 1, 1),
    catchup=False,
    max_active_runs=1,
    tags=["production", "elt", "medallion"],
) as dag:

    # ── Bronze: Extract (dynamic tasks per table) ──
    @task_group(group_id="extract_bronze")
    def extract_all():
        for table in TABLES:
            AirbyteTriggerSyncOperator(
                task_id=f"sync_{table}",
                airbyte_conn_id="airbyte_default",
                connection_id=f"conn_{table}_to_s3",
                asynchronous=False,
                timeout=3600,
                outlets=[BRONZE_DATASET] if table == "orders" else [],
            )

    # ── Silver: Clean & deduplicate ──
    @task_group(group_id="transform_silver")
    def transform_silver():
        dbt_silver = KubernetesPodOperator(
            task_id="dbt_run_staging_intermediate",
            image="data-platform/dbt:latest",
            cmds=["dbt", "run"],
            arguments=[
                "--select", "staging.* intermediate.*",
                "--target", "prod",
                "--vars", '{"run_date": "{{ ds }}"}'
            ],
        )
        dbt_test_silver = KubernetesPodOperator(
            task_id="dbt_test_silver",
            image="data-platform/dbt:latest",
            cmds=["dbt", "test"],
            arguments=["--select", "staging.* intermediate.*"],
        )
        dbt_silver >> dbt_test_silver

    # ── Gold: Business-level aggregations ──
    @task_group(group_id="build_gold")
    def build_gold():
        dbt_marts = KubernetesPodOperator(
            task_id="dbt_run_marts",
            image="data-platform/dbt:latest",
            cmds=["dbt", "run"],
            arguments=["--select", "marts.*"],
            outlets=[GOLD_DATASET],
        )
        dbt_test_gold = KubernetesPodOperator(
            task_id="dbt_test_marts",
            image="data-platform/dbt:latest",
            cmds=["dbt", "test"],
            arguments=["--select", "marts.*"],
        )
        dbt_marts >> dbt_test_gold

    # ── Table maintenance ──
    compact = SQLExecuteQueryOperator(
        task_id="iceberg_compaction",
        conn_id="trino_lakehouse",
        sql="""CALL lakehouse.system.rewrite_data_files(
            table => 'silver.orders',
            options => map('target-file-size-bytes', '134217728'))""",
    )

    notify = KubernetesPodOperator(
        task_id="notify_complete",
        image="curlimages/curl:latest",
        cmds=["curl"],
        arguments=["-X", "POST", "https://hooks.slack.com/..."],
        trigger_rule=TriggerRule.ALL_DONE,
    )

    extract_all() >> transform_silver() >> build_gold() >> compact >> notify`,
        codeLanguage: "python",
        tools: ["Airflow", "Airbyte", "dbt", "Spark", "Iceberg", "Trino"],
    },

    // ── Pattern 2: Real-time Streaming Pipeline ─────────────
    {
        id: "realtime-streaming",
        title: "Real-time Streaming Pipeline",
        subtitle: "EVENT-DRIVEN — Sub-second latency for live analytics",
        description:
            "For use cases that cannot wait for batch windows: fraud detection, live dashboards, real-time pricing, and notification systems. Events flow continuously from producers through Kafka, are processed by Flink with windowing and stateful operations, and are written to both a real-time serving layer (Redis) and the lakehouse for historical analysis. The Lambda architecture merges real-time and batch views.",
        icon: "Activity",
        color: "purple",
        steps: [
            { label: "Web Application", color: "blue", icon: "Globe", technology: "React / Next.js SDK", description: "Frontend app emits click events, page views, and user interactions via analytics SDK." },
            { label: "Mobile App", color: "blue", icon: "Smartphone", technology: "iOS / Android SDK", description: "Mobile app tracks user behavior: screen views, in-app purchases, push notification interactions." },
            { label: "Backend Services", color: "blue", icon: "Server", technology: "Microservices", description: "Server-side events: order completions, payment processing, inventory changes." },
            { label: "IoT Sensors", color: "blue", icon: "Cpu", technology: "MQTT / HTTP", description: "Connected devices emitting telemetry: temperature, GPS, device health metrics." },
            { label: "Kafka Cluster", color: "purple", icon: "Radio", technology: "Apache Kafka", description: "Distributed event streaming platform. Partitioned topics, 7-day retention, millions of events/sec." },
            { label: "Schema Registry", color: "purple", icon: "FileCode", technology: "Confluent Schema Registry", description: "Centralized schema store enforcing Avro/Protobuf contracts. Validates compatibility on every message." },
            { label: "Kafka Connect", color: "purple", icon: "Cable", technology: "Kafka Connect", description: "Managed connector framework for sinking data to multiple destinations." },
            { label: "Flink Stream Processing", color: "rose", icon: "Zap", technology: "Apache Flink", description: "Stateful stream processing with exactly-once guarantees. Windowed aggregations and CEP." },
            { label: "CEP & Fraud Detection", color: "rose", icon: "ShieldAlert", technology: "Flink CEP", description: "Complex Event Processing patterns: detect fraud sequences, velocity checks, geographic anomalies." },
            { label: "Redis Hot Cache", color: "amber", icon: "Gauge", technology: "Redis Cluster", description: "In-memory store for real-time serving: leaderboards, fraud scores, rate limiting." },
            { label: "Druid OLAP", color: "amber", icon: "BarChart3", technology: "Apache Druid", description: "Real-time OLAP database for interactive analytics on streaming data." },
            { label: "Iceberg Lakehouse", color: "cyan", icon: "Table2", technology: "Apache Iceberg", description: "Flink sinks processed events to Iceberg for historical analytics and compliance retention." },
            { label: "Live Dashboards", color: "green", icon: "Monitor", technology: "Grafana / Superset", description: "Real-time dashboards pulling from Redis and Druid. Auto-refresh every 5-10 seconds." },
            { label: "Alert System", color: "green", icon: "Bell", technology: "PagerDuty / Slack", description: "Automated alerting on CEP pattern matches: fraud detected, SLA breaches." },
        ],
        codeSnippet: `# Apache Flink: Real-time fraud detection pipeline (PyFlink)
from pyflink.datastream import StreamExecutionEnvironment
from pyflink.table import StreamTableEnvironment, EnvironmentSettings
from pyflink.table.expressions import col, lit
from pyflink.table.window import Slide

env = StreamExecutionEnvironment.get_execution_environment()
env.set_parallelism(4)
env.enable_checkpointing(60_000)  # Checkpoint every 60s

t_env = StreamTableEnvironment.create(env)

# Source: Kafka with Avro deserialization
t_env.execute_sql("""
    CREATE TABLE transactions (
        txn_id STRING,
        user_id STRING,
        amount DECIMAL(12,2),
        merchant_id STRING,
        country STRING,
        event_time TIMESTAMP(3),
        WATERMARK FOR event_time AS event_time - INTERVAL '5' SECOND
    ) WITH (
        'connector' = 'kafka',
        'topic' = 'payments.transactions',
        'properties.bootstrap.servers' = 'kafka:9092',
        'properties.group.id' = 'fraud-detector',
        'format' = 'avro-confluent',
        'avro-confluent.url' = 'http://schema-registry:8081',
        'scan.startup.mode' = 'latest-offset'
    )
""")

# Fraud detection: sliding window aggregation
# Flag users with >5 transactions in 10 minutes or >$5000 total
t_env.execute_sql("""
    CREATE VIEW fraud_candidates AS
    SELECT
        user_id,
        COUNT(*) AS txn_count_10min,
        SUM(amount) AS total_amount_10min,
        COUNT(DISTINCT country) AS country_count,
        TUMBLE_START(event_time, INTERVAL '10' MINUTE) AS window_start
    FROM transactions
    GROUP BY
        user_id,
        TUMBLE(event_time, INTERVAL '10' MINUTE)
    HAVING
        COUNT(*) > 5
        OR SUM(amount) > 5000
        OR COUNT(DISTINCT country) > 2
""")

# Sink: Write alerts to Kafka + Iceberg for investigation
t_env.execute_sql("""
    INSERT INTO fraud_alerts
    SELECT user_id, txn_count_10min, total_amount_10min,
           country_count, window_start, CURRENT_TIMESTAMP AS flagged_at
    FROM fraud_candidates
""")

# Also sink to Iceberg for historical analysis
t_env.execute_sql("""
    INSERT INTO lakehouse.bronze.fraud_events
    SELECT * FROM fraud_candidates
""")`,
        codeLanguage: "python",
        tools: ["Kafka", "Flink", "Schema Registry", "Redis", "Iceberg"],
    },

    // ── Pattern 3: CDC → Lakehouse Pipeline ─────────────────
    {
        id: "cdc-lakehouse",
        title: "CDC → Lakehouse Pipeline",
        subtitle: "CHANGE DATA CAPTURE — Near-real-time database replication",
        description:
            "Captures every INSERT, UPDATE, and DELETE from transactional databases via log-based CDC (Debezium reads PostgreSQL WAL / MySQL binlog), streams the changes through Kafka, and merges them into Iceberg tables using Spark's MERGE INTO. This eliminates expensive full-table scans and provides near-real-time data freshness in the lakehouse. The pattern is the bridge between OLTP and OLAP worlds.",
        icon: "GitBranch",
        color: "teal",
        steps: [
            { label: "PostgreSQL WAL", color: "blue", icon: "Database", technology: "PostgreSQL", description: "Write-Ahead Log captures every INSERT/UPDATE/DELETE as a replication stream (pgoutput)" },
            { label: "Debezium", color: "teal", icon: "GitBranch", technology: "Debezium", description: "CDC connector reads WAL events, converts to structured JSON, publishes to Kafka. Near-zero lag" },
            { label: "Kafka Topic", color: "purple", icon: "Radio", technology: "Apache Kafka", description: "Change events partitioned by primary key. Ensures ordering per-record. Retains for replay" },
            { label: "Schema Registry", color: "purple", icon: "FileCode", technology: "Schema Registry", description: "Validates CDC event schemas (Avro). Handles schema evolution as source tables change" },
            { label: "Spark Merge", color: "orange", icon: "GitMerge", technology: "Apache Spark", description: "MERGE INTO on Iceberg table: inserts new rows, updates changed rows, handles deletes" },
            { label: "Iceberg Table", color: "cyan", icon: "Table2", technology: "Apache Iceberg", description: "ACID lakehouse table. Supports time-travel, partition evolution, and snapshot isolation" },
            { label: "dbt Silver/Gold", color: "orange", icon: "Wrench", technology: "dbt Core", description: "Transforms CDC-synced Bronze into clean Silver tables and aggregated Gold marts" },
        ],
        codeSnippet: `# End-to-end CDC Pipeline: PostgreSQL → Debezium → Kafka → Spark → Iceberg
# Step 1: Debezium connector config (deployed via Kafka Connect REST API)
DEBEZIUM_CONFIG = {
    "name": "pg-orders-cdc",
    "config": {
        "connector.class": "io.debezium.connector.postgresql.PostgresConnector",
        "database.hostname": "postgres-primary.prod.svc",
        "database.port": "5432",
        "database.user": "cdc_replication",
        "database.password": "\${vault:secret/cdc#password}",  # Vault integration
        "database.dbname": "ecommerce",
        "table.include.list": "public.orders,public.order_items,public.payments",
        "topic.prefix": "cdc.ecommerce",
        "plugin.name": "pgoutput",
        "slot.name": "debezium_orders",
        "publication.name": "dbz_orders_pub",
        "snapshot.mode": "initial",  # Full snapshot first, then CDC
        "tombstones.on.delete": True,
        "key.converter": "io.confluent.connect.avro.AvroConverter",
        "value.converter": "io.confluent.connect.avro.AvroConverter",
        "key.converter.schema.registry.url": "http://schema-registry:8081",
        "value.converter.schema.registry.url": "http://schema-registry:8081",
        "transforms": "unwrap,route",
        "transforms.unwrap.type": "io.debezium.transforms.ExtractNewRecordState",
        "transforms.unwrap.drop.tombstones": False,
        "transforms.unwrap.delete.handling.mode": "rewrite",  # Add __deleted field
        "transforms.route.type": "org.apache.kafka.connect.transforms.RegexRouter",
        "transforms.route.regex": "cdc\\\\.ecommerce\\\\.(.*)",
        "transforms.route.replacement": "bronze.$1",
    }
}

# Step 2: Spark Structured Streaming — consume CDC and merge into Iceberg
from pyspark.sql import SparkSession
from pyspark.sql.functions import col, from_json, current_timestamp
from pyspark.sql.avro.functions import from_avro

spark = SparkSession.builder \\
    .appName("cdc-merge-orders") \\
    .config("spark.sql.catalog.lakehouse", "org.apache.iceberg.spark.SparkCatalog") \\
    .config("spark.sql.catalog.lakehouse.type", "rest") \\
    .config("spark.sql.catalog.lakehouse.uri", "http://iceberg-rest:8181") \\
    .config("spark.sql.extensions", "org.apache.iceberg.spark.extensions.IcebergSparkSessionExtensions") \\
    .getOrCreate()

# Read CDC stream from Kafka
cdc_stream = spark.readStream \\
    .format("kafka") \\
    .option("kafka.bootstrap.servers", "kafka:9092") \\
    .option("subscribe", "bronze.orders") \\
    .option("startingOffsets", "earliest") \\
    .option("maxOffsetsPerTrigger", 100000) \\
    .load()

# Deserialize and apply schema
orders_cdc = cdc_stream \\
    .select(from_avro("value", schema_str).alias("data")) \\
    .select("data.*") \\
    .withColumn("_cdc_ingested_at", current_timestamp())

# Micro-batch merge into Iceberg (foreachBatch pattern)
def merge_to_iceberg(batch_df, batch_id):
    if batch_df.isEmpty():
        return

    batch_df.createOrReplaceTempView("cdc_batch")

    spark.sql("""
        MERGE INTO lakehouse.bronze.orders AS target
        USING cdc_batch AS source
        ON target.order_id = source.order_id
        WHEN MATCHED AND source.__deleted = true THEN DELETE
        WHEN MATCHED THEN UPDATE SET
            target.user_id = source.user_id,
            target.amount = source.amount,
            target.status = source.status,
            target.updated_at = source.updated_at,
            target._cdc_ingested_at = source._cdc_ingested_at
        WHEN NOT MATCHED AND source.__deleted != true THEN INSERT *
    """)

    print(f"Batch {batch_id}: merged {batch_df.count()} CDC events")

# Start streaming query
query = orders_cdc.writeStream \\
    .foreachBatch(merge_to_iceberg) \\
    .option("checkpointLocation", "s3://lakehouse/checkpoints/cdc-orders") \\
    .trigger(processingTime="30 seconds") \\
    .start()

query.awaitTermination()`,
        codeLanguage: "python",
        tools: ["Debezium", "Kafka", "Kafka Connect", "Schema Registry", "Spark", "Iceberg"],
    },

    // ── Pattern 4: ML Feature Pipeline ──────────────────────
    {
        id: "ml-feature",
        title: "ML Feature Pipeline",
        subtitle: "FEATURE ENGINEERING — Consistent features for training & serving",
        description:
            "A specialized pipeline for producing ML features. Raw data is transformed into features (aggregations, ratios, embeddings) via Spark or dbt, registered in a Feature Store (Feast), and served both offline (for model training on historical data) and online (for low-latency inference via Redis/DynamoDB). The key challenge is training-serving skew — the Feature Store ensures the same computation logic is used in both paths.",
        icon: "BrainCircuit",
        color: "pink",
        steps: [
            { label: "Raw Data (Iceberg)", color: "cyan", icon: "Table2", technology: "Apache Iceberg", description: "Clean Silver-layer data: orders, users, products. Source of truth for feature computation" },
            { label: "Spark Feature Eng", color: "orange", icon: "Sparkles", technology: "Apache Spark", description: "Computes features: RFM scores, rolling aggregates, behavioral metrics. 100+ features" },
            { label: "Feature Store", color: "pink", icon: "Box", technology: "Feast", description: "Central feature registry. Ensures training/serving consistency. Handles point-in-time joins" },
            { label: "Offline Store (S3)", color: "amber", icon: "HardDrive", technology: "S3 + Parquet", description: "Historical feature values for batch ML training. Partitioned by entity + timestamp" },
            { label: "Online Store (Redis)", color: "red", icon: "Gauge", technology: "Redis", description: "Latest feature vectors for real-time inference. Sub-millisecond lookup by entity key" },
            { label: "ML Training", color: "violet", icon: "Brain", technology: "SageMaker / MLflow", description: "Trains models using offline features. Tracks experiments, versions, and hyperparameters" },
            { label: "Model Serving", color: "green", icon: "Rocket", technology: "SageMaker Endpoint", description: "Real-time predictions using online features. Auto-scales based on request volume" },
        ],
        codeSnippet: `# ML Feature Pipeline: Spark feature engineering → Feast → Training + Serving
from pyspark.sql import SparkSession
from pyspark.sql.functions import (
    col, count, avg, sum as _sum, datediff, current_date,
    max as _max, min as _min, stddev, when, lit,
    collect_list, size, expr, window
)
from pyspark.sql.window import Window

spark = SparkSession.builder.appName("feature-engineering").getOrCreate()

# ── Read raw data from Iceberg ──
orders = spark.table("lakehouse.silver.orders")
users = spark.table("lakehouse.silver.users")
products = spark.table("lakehouse.silver.products")

# ── Window specifications ──
user_window_30d = Window.partitionBy("user_id") \\
    .orderBy(col("created_at").cast("long")) \\
    .rangeBetween(-30 * 86400, 0)

user_window_all = Window.partitionBy("user_id")

# ── Feature Engineering: user-level features ──
user_features = (
    orders
    .join(products, "product_id", "left")
    .groupBy("user_id")
    .agg(
        # Recency features
        datediff(current_date(), _max("created_at")).alias("days_since_last_order"),
        datediff(current_date(), _min("created_at")).alias("days_since_first_order"),

        # Frequency features
        count("order_id").alias("total_orders_lifetime"),
        count(when(col("created_at") >= expr("current_date() - interval 30 days"),
              col("order_id"))).alias("total_orders_30d"),
        count(when(col("created_at") >= expr("current_date() - interval 7 days"),
              col("order_id"))).alias("total_orders_7d"),

        # Monetary features
        _sum("amount").alias("lifetime_value"),
        avg("amount").alias("avg_order_value"),
        _max("amount").alias("max_order_value"),
        stddev("amount").alias("order_value_stddev"),

        # Behavioral features
        size(collect_list("category")).alias("unique_categories_explored"),
        avg(when(col("status") == "cancelled", 1).otherwise(0))
            .alias("cancellation_rate"),
        avg(when(col("status") == "returned", 1).otherwise(0))
            .alias("return_rate"),

        # Engagement
        count(when(col("created_at") >= expr("current_date() - interval 90 days"),
              col("order_id"))).alias("orders_last_quarter"),
    )
    .withColumn(
        "churn_risk_score",
        when(col("days_since_last_order") > 90, 0.9)
        .when(col("days_since_last_order") > 60, 0.7)
        .when(col("days_since_last_order") > 30, 0.4)
        .otherwise(0.1)
    )
    .withColumn("event_timestamp", current_date().cast("timestamp"))
    .withColumn("created_at", current_date().cast("timestamp"))
)

# ── Write to Iceberg (Feature Store offline source) ──
user_features.writeTo("lakehouse.gold.user_features") \\
    .using("iceberg") \\
    .overwritePartitions()

# ── Feast: materialize to online store for real-time serving ──
# (Run as separate step after Spark job completes)
# feast materialize-incremental $(date +%Y-%m-%dT%H:%M:%S)`,
        codeLanguage: "python",
        tools: ["Spark", "Iceberg", "Feast", "Redis", "Airflow"],
    },

    // ── Pattern 5: Medallion Architecture ───────────────────
    {
        id: "medallion-architecture",
        title: "Medallion Architecture",
        subtitle: "LAYERED REFINEMENT — Bronze → Silver → Gold progressive data quality",
        description:
            "The foundational data organization pattern in modern lakehouses. Raw data lands in Bronze (exact copy from source), gets cleaned and deduplicated in Silver (enterprise-grade, conformed), and is aggregated into Gold (business-level metrics and marts). Each layer adds quality, governance, and structure. This is how Databricks, Snowflake, and most modern data teams organize their lakes.",
        icon: "Layers",
        color: "amber",
        steps: [
            { label: "Source Systems", color: "blue", icon: "Database", technology: "OLTP / APIs / Files", description: "All operational data sources: transactional DBs, SaaS APIs, flat files, IoT streams" },
            { label: "Raw Ingestion", color: "blue", icon: "Download", technology: "Airbyte / Fivetran", description: "Extract data via CDC or batch pull. Land in object storage as-is, preserving original format" },
            { label: "Bronze (Raw)", color: "amber", icon: "Layers", technology: "S3 + Parquet", description: "Exact copy of source data. Append-only, immutable. Enables full reprocessing if needed" },
            { label: "Cleaning & Dedup", color: "orange", icon: "Sparkles", technology: "Spark / dbt", description: "Deduplicate records, cast types, handle nulls, enforce naming conventions" },
            { label: "Silver (Clean)", color: "slate", icon: "Table2", technology: "Iceberg Tables", description: "Enterprise-conforming data: consistent keys, clean types, validated schemas" },
            { label: "Aggregate & Model", color: "orange", icon: "Wrench", technology: "dbt Core", description: "Build fact + dimension tables. Apply business logic, calculate KPIs, create SCD Type 2" },
            { label: "Gold (Curated)", color: "emerald", icon: "Crown", technology: "dbt + Iceberg", description: "Business-level marts ready for consumption: fct_sales, dim_customers, agg_daily_revenue" },
            { label: "BI / ML / API", color: "green", icon: "BarChart3", technology: "Looker / APIs", description: "End consumers: dashboards, ML models, reverse ETL back to SaaS tools" },
        ],
        codeSnippet: `# dbt Medallion Architecture: Bronze → Silver → Gold
# File structure:
# models/
#   staging/          (Bronze → Silver)
#   intermediate/     (Silver transformations)
#   marts/            (Gold — business-level)

# ── models/staging/stg_orders.sql ──
# Bronze → Silver: clean, type-cast, deduplicate
{{
    config(
        materialized='incremental',
        unique_key='order_id',
        on_schema_change='sync_all_columns'
    )
}}

WITH source AS (
    SELECT * FROM {{ source('bronze', 'raw_orders') }}
    {% if is_incremental() %}
    WHERE _cdc_ingested_at > (SELECT MAX(_cdc_ingested_at) FROM {{ this }})
    {% endif %}
),

-- Deduplicate: keep latest record per order_id
deduplicated AS (
    SELECT *,
        ROW_NUMBER() OVER (
            PARTITION BY order_id
            ORDER BY _cdc_ingested_at DESC
        ) AS row_num
    FROM source
),

cleaned AS (
    SELECT
        order_id,
        CAST(user_id AS VARCHAR) AS user_id,
        CAST(amount AS DECIMAL(12,2)) AS amount,
        LOWER(TRIM(status)) AS status,
        CAST(created_at AS TIMESTAMP) AS created_at,
        CURRENT_TIMESTAMP AS _silver_loaded_at
    FROM deduplicated
    WHERE row_num = 1
      AND order_id IS NOT NULL
)

SELECT * FROM cleaned


# ── models/marts/fct_daily_revenue.sql ──
# Silver → Gold: business-level aggregation
{{
    config(
        materialized='table',
        partition_by={'field': 'order_date', 'data_type': 'date'},
        tags=['gold', 'daily']
    )
}}

SELECT
    DATE(o.created_at) AS order_date,
    COUNT(DISTINCT o.order_id) AS total_orders,
    COUNT(DISTINCT o.user_id) AS unique_customers,
    SUM(o.amount) AS gross_revenue,
    SUM(CASE WHEN o.status = 'cancelled' THEN o.amount ELSE 0 END) AS cancelled_revenue,
    SUM(o.amount) - SUM(CASE WHEN o.status IN ('cancelled','returned') THEN o.amount ELSE 0 END) AS net_revenue,
    AVG(o.amount) AS avg_order_value,
    COUNT(CASE WHEN u.is_first_order THEN 1 END) AS new_customer_orders
FROM {{ ref('stg_orders') }} o
LEFT JOIN {{ ref('int_user_flags') }} u ON o.user_id = u.user_id
WHERE o.status != 'test'
GROUP BY 1`,
        codeLanguage: "sql",
        tools: ["dbt", "Iceberg", "Spark", "Snowflake", "BigQuery"],
    },

    // ── Pattern 6: Data Quality Pipeline ────────────────────
    {
        id: "data-quality-pipeline",
        title: "Data Quality Pipeline",
        subtitle: "VALIDATION AT EVERY STAGE — Catch bad data before it reaches consumers",
        description:
            "Data quality isn't a single step — it's a pipeline-wide concern. Schema validation at ingestion (Schema Registry), freshness and volume checks at Bronze, business rule validation at Silver (Great Expectations / dbt tests), and anomaly detection at Gold. Circuit breakers halt downstream processing when quality checks fail. This pattern ensures data consumers always get reliable data.",
        icon: "ShieldCheck",
        color: "emerald",
        steps: [
            { label: "Source Data", color: "blue", icon: "Database", technology: "Any Source", description: "Raw data arrives from producers. First checkpoint: is the data arriving at all?" },
            { label: "Schema Registry", color: "purple", icon: "FileCode", technology: "Confluent / AWS Glue", description: "Validates message schema on ingestion. Rejects data that doesn't match expected format" },
            { label: "Freshness Check", color: "amber", icon: "Clock", technology: "Soda / Airflow Sensor", description: "Is data fresh enough? Checks latest timestamp vs SLA threshold (e.g., < 6 hours old)" },
            { label: "Bronze Validation", color: "emerald", icon: "ShieldCheck", technology: "Soda Core", description: "Volume anomaly detection, null rate checks, duplicate detection on raw landing data" },
            { label: "dbt Tests (Silver)", color: "emerald", icon: "TestTube", technology: "dbt Tests", description: "Business rule validation: unique keys, referential integrity, accepted value ranges" },
            { label: "GE Suite (Gold)", color: "emerald", icon: "ClipboardCheck", technology: "Great Expectations", description: "Statistical validation on Gold marts: distribution checks, completeness, cross-table consistency" },
            { label: "Circuit Breaker", color: "red", icon: "ShieldAlert", technology: "Airflow + Slack", description: "If any quality gate fails: halt downstream pipeline, alert on-call, log failure details" },
            { label: "Serve / Alert", color: "green", icon: "Bell", technology: "PagerDuty / Slack", description: "Quality passed → serve to consumers. Quality failed → alert team with diagnostic details" },
        ],
        codeSnippet: `# Comprehensive Data Quality Pipeline with Circuit Breaker
# Integrated into Airflow DAG as quality gates between layers

# ── dbt tests (schema.yml) — runs at Silver layer ──
# models/staging/schema.yml
version: 2
models:
  - name: stg_orders
    description: "Cleaned orders from Bronze layer"
    columns:
      - name: order_id
        tests:
          - unique
          - not_null
      - name: amount
        tests:
          - not_null
          - dbt_utils.accepted_range:
              min_value: 0
              max_value: 1000000
      - name: status
        tests:
          - accepted_values:
              values: ['pending', 'confirmed', 'shipped', 'delivered', 'cancelled', 'returned']
      - name: created_at
        tests:
          - not_null
          - dbt_utils.recency:
              datepart: day
              field: created_at
              interval: 2  # Data must be < 2 days old

# ── Soda checks (checks.yml) — runs at Bronze layer ──
# Soda: YAML-based quality checks
checks for bronze_orders:
  # Volume check — anomaly detection
  - row_count > 0
  - row_count:
      anomaly detection:
        severity: critical

  # Freshness check
  - freshness(created_at) < 6h:
      name: "Data is fresh (< 6 hours old)"

  # Schema check
  - schema:
      fail:
        when missing column: [order_id, user_id, amount, status]
        when wrong type:
          order_id: varchar
          amount: decimal

  # Distribution check
  - avg(amount) between 20 and 500:
      name: "Average order value is reasonable"

  # Duplicate check
  - duplicate_count(order_id) = 0

# ── Circuit breaker in Airflow ──
# If quality check fails, stop pipeline and alert
from airflow.exceptions import AirflowFailException

@task
def quality_gate(suite_name: str, **context):
    results = run_soda_checks(suite_name)

    if not results.passed:
        failed = [c.name for c in results.checks if not c.passed]
        alert_slack(f"CIRCUIT BREAKER: {failed}")

        # Block downstream — don't serve bad data
        raise AirflowFailException(
            f"Quality gate FAILED: {', '.join(failed)}"
        )

    context['ti'].xcom_push(key='quality_score', value=results.score)
    return results.score`,
        codeLanguage: "yaml",
        tools: ["dbt Tests", "Soda Core", "Great Expectations", "Airflow", "Slack"],
    },

    // ── Pattern 7: CI/CD for Data Pipelines ─────────────────
    {
        id: "cicd-data-pipelines",
        title: "CI/CD for Data Pipelines",
        subtitle: "DEVOPS FOR DATA — Git to production with automated testing and deployment",
        description:
            "Data pipelines are software — they deserve CI/CD too. Engineers push DAG code and dbt models to Git, CI runs linting (ruff, sqlfluff), unit tests (pytest, dbt test), and integration tests against a staging environment. CD deploys to production via GitOps (ArgoCD) or managed platforms (Astronomer, dbt Cloud). This pattern eliminates 'it works on my laptop' and enables safe, rapid iteration.",
        icon: "GitPullRequest",
        color: "blue",
        steps: [
            { label: "Git Push", color: "blue", icon: "GitCommit", technology: "GitHub / GitLab", description: "Engineer pushes DAG code, dbt models, or Spark jobs. PR triggers CI pipeline" },
            { label: "Lint & Format", color: "blue", icon: "FileSearch", technology: "ruff + sqlfluff", description: "Auto-format Python (ruff), lint SQL (sqlfluff), validate DAG syntax. Fail-fast on errors" },
            { label: "Unit Tests", color: "emerald", icon: "TestTube", technology: "pytest + dbt test", description: "Run dbt unit tests, Spark job tests, DAG validation. Tests run against test warehouse" },
            { label: "Build Docker", color: "slate", icon: "Container", technology: "Docker", description: "Package Airflow DAGs + dependencies into container image. Tag with commit SHA" },
            { label: "Deploy Staging", color: "amber", icon: "Upload", technology: "Astronomer / ArgoCD", description: "Deploy to staging environment. Run DAGs against staging data to validate end-to-end" },
            { label: "Integration Test", color: "emerald", icon: "ShieldCheck", technology: "pytest + Soda", description: "Full pipeline test on staging: verify data output, check quality gates, validate SLAs" },
            { label: "Deploy Prod", color: "green", icon: "Rocket", technology: "Astronomer / dbt Cloud", description: "Merge to main → auto-deploy to production. Blue-green deployment for zero downtime" },
            { label: "Monitor", color: "green", icon: "Activity", technology: "Datadog / Grafana", description: "Post-deploy monitoring: DAG success rates, data freshness, query latency, cost tracking" },
        ],
        codeSnippet: `# GitHub Actions: CI/CD for Data Pipeline (Airflow + dbt)
name: data-pipeline-cicd

on:
  push:
    branches: [main]
    paths:
      - 'dags/**'
      - 'dbt/**'
      - 'spark/**'
  pull_request:
    branches: [main]

jobs:
  # ── Stage 1: Lint & Format ──
  lint:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Python lint (ruff)
        run: |
          pip install ruff
          ruff check dags/ spark/ --select E,W,F,I
          ruff format --check dags/ spark/

      - name: SQL lint (sqlfluff)
        run: |
          pip install sqlfluff sqlfluff-templater-dbt
          sqlfluff lint dbt/models/ --dialect bigquery

      - name: DAG validation
        run: |
          pip install apache-airflow
          python -c "
          import airflow.models as m
          from pathlib import Path
          for f in Path('dags').glob('*.py'):
              m.DagBag(str(f), include_examples=False)
              print(f'OK: {f.name}')
          "

  # ── Stage 2: Unit Tests ──
  test:
    needs: lint
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_DB: test_warehouse
          POSTGRES_PASSWORD: test
        ports: ['5432:5432']
    steps:
      - uses: actions/checkout@v4

      - name: dbt unit tests
        run: |
          cd dbt/
          dbt deps --target test
          dbt seed --target test
          dbt run --target test --select staging.*
          dbt test --target test

      - name: Spark job tests (pytest)
        run: |
          pip install pyspark pytest
          pytest spark/tests/ -v --tb=short

  # ── Stage 3: Build & Deploy ──
  deploy:
    needs: test
    if: github.ref == 'refs/heads/main'
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4

      - name: Build Docker image
        run: |
          docker build -t data-platform/airflow:$GITHUB_SHA .
          docker push data-platform/airflow:$GITHUB_SHA

      - name: Deploy to production (Astronomer)
        run: |
          astro deploy --image-name data-platform/airflow:$GITHUB_SHA

      - name: Deploy dbt models (dbt Cloud)
        run: |
          curl -X POST https://cloud.getdbt.com/api/v2/accounts/\$ACCOUNT_ID/jobs/\$JOB_ID/run/ \\
            -H "Authorization: Token \$DBT_CLOUD_TOKEN" \\
            -d '{"cause": "CI/CD deploy from commit '$GITHUB_SHA'"}'

      - name: Notify Slack
        run: |
          curl -X POST \$SLACK_WEBHOOK -d '{
            "text": "Data pipeline deployed: '$GITHUB_SHA'"
          }'`,
        codeLanguage: "yaml",
        tools: ["GitHub Actions", "Docker", "Astronomer", "dbt Cloud", "ArgoCD"],
    },
];



