export type PracticeCategory = "Pipeline Design" | "Data Modeling" | "Performance" | "Observability" | "Security" | "Cost Optimization";

export interface Practice {
    id: string;
    title: string;
    category: PracticeCategory;
    doThis: string;
    dontDoThis: string;
    codeExample?: string;
    explanation: string;
    tags: string[];
}

export const PRACTICES: Practice[] = [
    // Pipeline Design
    {
        id: "pd-1",
        title: "Make pipelines idempotent",
        category: "Pipeline Design",
        doThis: "Use MERGE/UPSERT or partition overwrite so re-running produces the same result",
        dontDoThis: "Use INSERT/APPEND mode — re-runs create duplicate records",
        codeExample: `-- ✅ DO: MERGE (upsert) pattern
MERGE INTO target t
USING staging s ON t.id = s.id
WHEN MATCHED THEN UPDATE SET t.value = s.value
WHEN NOT MATCHED THEN INSERT (id, value) VALUES (s.id, s.value);

-- ❌ DON'T: Blind INSERT
INSERT INTO target SELECT * FROM staging;
-- Re-running this creates duplicates!`,
        explanation: "Idempotency means running a pipeline multiple times produces the same result as running it once. This is critical for safe retries and backfills. Every production pipeline MUST be idempotent.",
        tags: ["Idempotency", "ETL", "Reliability"]
    },
    {
        id: "pd-2",
        title: "Implement proper backfill strategy",
        category: "Pipeline Design",
        doThis: "Design pipelines to accept a date parameter and process only that partition independently",
        dontDoThis: "Hardcode dates or depend on the pipeline running in order — makes backfilling impossible",
        codeExample: `# ✅ DO: Parameterized pipeline
def process_day(execution_date: str):
    data = extract(date=execution_date)
    transformed = transform(data)
    load(transformed, partition=execution_date)

# ❌ DON'T: Pipeline that depends on previous run
def process_today():
    yesterday = get_yesterday_output()  # breaks if yesterday failed
    data = extract(since=yesterday.max_timestamp)`,
        explanation: "Backfilling is inevitable — data arrives late, bugs are found, business logic changes. A well-designed pipeline lets you re-process any historical date range independently.",
        tags: ["Backfill", "Airflow", "Partitioning"]
    },
    {
        id: "pd-3",
        title: "Separate extraction from transformation",
        category: "Pipeline Design",
        doThis: "Extract raw data first (EL), then transform separately (T) — the ELT pattern",
        dontDoThis: "Transform data during extraction — if transformations change, you need to re-extract",
        explanation: "The ELT pattern preserves raw data for reprocessing. If business logic changes, you only re-run the transformation step. Raw data is your safety net.",
        tags: ["ELT", "Architecture", "Raw Data"]
    },
    {
        id: "pd-4",
        title: "Use dead-letter queues for failed records",
        category: "Pipeline Design",
        doThis: "Route records that fail validation/transformation to a DLQ for later inspection and reprocessing",
        dontDoThis: "Silently drop bad records or let the entire pipeline fail because of one bad row",
        explanation: "In production, data is messy. A dead-letter queue ensures good records are processed while problematic records are quarantined for investigation. Never let one bad record kill the whole pipeline.",
        tags: ["Error Handling", "DLQ", "Reliability"]
    },

    // Data Modeling
    {
        id: "dm-1",
        title: "Define grain before anything else",
        category: "Data Modeling",
        doThis: "Start every table design by defining the grain: what does one row represent?",
        dontDoThis: "Start building columns without defining the grain — leads to ambiguous tables nobody trusts",
        explanation: "The grain is THE most important modeling decision. 'One row per order per day' vs 'one row per order item' changes everything. Document it in the table description.",
        tags: ["Grain", "Kimball", "Modeling"]
    },
    {
        id: "dm-2",
        title: "Use Slowly Changing Dimensions (SCD Type 2) for historical tracking",
        category: "Data Modeling",
        doThis: "Use SCD Type 2 (add new rows with effective_date/end_date) for dimensions that change over time",
        dontDoThis: "Overwrite dimension values (SCD Type 1) when you need historical analysis — you lose the ability to answer 'what was X at time Y'",
        codeExample: `-- ✅ SCD Type 2 in dbt:
-- Use dbt snapshot with check strategy
{% snapshot customer_snapshot %}
{{
    config(
        target_schema='snapshots',
        strategy='check',
        unique_key='customer_id',
        check_cols=['city', 'tier', 'status'],
    )
}}
SELECT * FROM {{ source('raw', 'customers') }}
{% endsnapshot %}`,
        explanation: "SCD Type 2 is the standard for tracking dimension changes over time. dbt snapshots automate this. Only use SCD Type 1 for attributes where history truly doesn't matter (e.g., fixing a typo).",
        tags: ["SCD", "dbt", "Dimensions", "History"]
    },
    {
        id: "dm-3",
        title: "Prefer star schema for analytics",
        category: "Data Modeling",
        doThis: "Use Kimball star schema (fact + dimension tables) for analytics workloads",
        dontDoThis: "Use normalized (3NF) schemas for BI — they require too many joins and are hard for analysts",
        explanation: "Star schema is optimized for analytics: fewer joins, intuitive for business users, and aligns with how warehouses optimize queries. Normalize for OLTP, denormalize for OLAP.",
        tags: ["Star Schema", "Kimball", "OLAP"]
    },

    // Performance
    {
        id: "pf-1",
        title: "Partition tables by the most common filter column",
        category: "Performance",
        doThis: "Partition by date (most common), event_type, or region depending on query patterns",
        dontDoThis: "Partition by high-cardinality columns (user_id) — creates millions of tiny partitions",
        codeExample: `-- ✅ DO: Partition by date (most queries filter by date range)
CREATE TABLE events (
    event_id BIGINT,
    event_date DATE,
    user_id BIGINT,
    event_type STRING
) PARTITIONED BY (event_date);

-- ❌ DON'T: Partition by user_id (millions of partitions)
-- PARTITIONED BY (user_id) -- 10M+ partitions = metadata explosion`,
        explanation: "Partitioning enables 'partition pruning' — the query engine skips entire partitions that don't match the WHERE clause. Partition by date (daily or monthly) for 95% of use cases.",
        tags: ["Partitioning", "Performance", "SQL"]
    },
    {
        id: "pf-2",
        title: "Use clustering/sort keys within partitions",
        category: "Performance",
        doThis: "Add clustering keys on frequently filtered/joined columns within partitions",
        dontDoThis: "Skip clustering and rely solely on partitioning — within a partition, full scans are still expensive",
        explanation: "Partitioning narrows the search space. Clustering organizes data within partitions for even faster lookups. Partition by date, cluster by user_id or region. This is the #1 performance optimization in data warehouses.",
        tags: ["Clustering", "Sort Keys", "Performance"]
    },
    {
        id: "pf-3",
        title: "Avoid SELECT * in production queries",
        category: "Performance",
        doThis: "Select only the columns you need — columnar storage only reads selected columns",
        dontDoThis: "Use SELECT * — it reads ALL columns, negating the benefit of columnar storage",
        codeExample: `-- ✅ DO: Select needed columns only
SELECT user_id, event_type, event_time
FROM events
WHERE event_date = '2025-01-15';

-- ❌ DON'T: Select everything
SELECT * FROM events WHERE event_date = '2025-01-15';
-- On a 100-column table, this reads 97 extra columns!`,
        explanation: "Columnar databases (Snowflake, BigQuery, Parquet files) store data column by column. SELECT * forces reading ALL columns, dramatically increasing scan volume and cost.",
        tags: ["SQL", "Columnar", "Cost"]
    },
    {
        id: "pf-4",
        title: "Materialize expensive computed views",
        category: "Performance",
        doThis: "If a view is queried frequently and is expensive to compute, materialize it as a table with scheduled refresh",
        dontDoThis: "Leave expensive views un-materialized — every query re-computes the entire aggregation",
        explanation: "Common pattern: analysts build a complex view and 20 dashboards query it. Each dashboard query re-computes the view. Materialize it once per hour and save 95% of compute costs.",
        tags: ["Materialization", "Views", "dbt"]
    },

    // Observability
    {
        id: "ob-1",
        title: "Monitor data freshness, not just pipeline success",
        category: "Observability",
        doThis: "Track when data was last updated AND when it was expected — alert on staleness, not just failures",
        dontDoThis: "Only alert when pipelines fail — a 'successful' pipeline can still produce stale or wrong data",
        explanation: "A pipeline can succeed but write zero rows, write duplicates, or be delayed. Freshness monitoring catches issues that pipeline-level monitoring misses. Track: last_updated_time vs SLA.",
        tags: ["Freshness", "Monitoring", "SLA"]
    },
    {
        id: "ob-2",
        title: "Add row count and schema checks between pipeline stages",
        category: "Observability",
        doThis: "Validate row counts, null rates, and schema after each major transformation",
        dontDoThis: "Only validate at the final output — by then the root cause is buried in a 10-stage pipeline",
        codeExample: `# ✅ DO: Check at each stage
def validate_stage(df, stage_name):
    assert df.count() > 0, f"{stage_name}: Empty DataFrame!"
    null_rate = df.filter(col("key").isNull()).count() / df.count()
    assert null_rate < 0.01, f"{stage_name}: {null_rate:.1%} nulls in key column!"
    log.info(f"{stage_name}: {df.count()} rows, {null_rate:.3%} null rate")`,
        explanation: "Quality checks between stages narrow the debugging surface area. When something breaks, you know exactly which stage introduced the problem.",
        tags: ["Data Quality", "Testing", "Assertions"]
    },
    {
        id: "ob-3",
        title: "Build data lineage from day one",
        category: "Observability",
        doThis: "Use tools like dbt, DataHub, or OpenLineage to track where data comes from and where it goes",
        dontDoThis: "Wait until something breaks to figure out data lineage — by then it's too late",
        explanation: "When a source table changes, lineage tells you every downstream table and dashboard affected. dbt provides this for free. For non-dbt pipelines, use OpenLineage or DataHub.",
        tags: ["Lineage", "DataHub", "dbt", "Governance"]
    },

    // Security
    {
        id: "sc-1",
        title: "Implement column-level access control for PII",
        category: "Security",
        doThis: "Use dynamic data masking or column-level security to restrict PII access to authorized roles",
        dontDoThis: "Give everyone access to production tables with raw PII — compliance violation waiting to happen",
        codeExample: `-- ✅ DO: Dynamic masking in Snowflake
CREATE MASKING POLICY mask_email AS (val STRING)
RETURNS STRING ->
    CASE WHEN CURRENT_ROLE() IN ('DATA_ANALYST') THEN '***@***.com'
         ELSE val
    END;

ALTER TABLE users MODIFY COLUMN email SET MASKING POLICY mask_email;`,
        explanation: "PII should be masked by default and only visible to authorized roles. Dynamic masking applies at query time, so the underlying data remains intact for authorized users.",
        tags: ["PII", "Masking", "RBAC", "GDPR"]
    },
    {
        id: "sc-2",
        title: "Encrypt data at rest AND in transit",
        category: "Security",
        doThis: "Enable server-side encryption for storage (S3, warehouses) and TLS for all data in motion",
        dontDoThis: "Leave data unencrypted because 'it's internal' — internal breaches happen too",
        explanation: "Encryption at rest (AES-256) protects against physical theft and unauthorized access. Encryption in transit (TLS 1.3) protects against network interception. Both are baseline requirements.",
        tags: ["Encryption", "TLS", "S3", "Compliance"]
    },

    // Cost Optimization
    {
        id: "co-1",
        title: "Implement storage tiering",
        category: "Cost Optimization",
        doThis: "Move old data to cheaper storage tiers automatically: Hot (S3 Standard) → Warm (S3 IA) → Cold (Glacier)",
        dontDoThis: "Keep 5 years of data on the most expensive storage tier because 'someone might need it'",
        codeExample: `# ✅ DO: S3 Lifecycle Policy (Terraform)
resource "aws_s3_bucket_lifecycle_configuration" "data_lake" {
  rule {
    id     = "tier-old-data"
    status = "Enabled"
    transition {
      days          = 90
      storage_class = "STANDARD_IA"   # 40% cheaper
    }
    transition {
      days          = 365
      storage_class = "GLACIER"       # 80% cheaper
    }
  }
}`,
        explanation: "90% of queries hit data from the last 30 days. Automatically tiering old data to cheaper storage can reduce storage costs by 60-80% with zero impact on most workloads.",
        tags: ["S3", "Storage", "Lifecycle", "AWS"]
    },
    {
        id: "co-2",
        title: "Set warehouse auto-suspend and right-size",
        category: "Cost Optimization",
        doThis: "Enable auto-suspend (60s idle) and match warehouse size to workload — XS for simple queries, L for heavy ETL",
        dontDoThis: "Leave a Large warehouse running 24/7 for a team that queries 8 hours/day",
        explanation: "Auto-suspend stops billing when the warehouse is idle. Right-sizing ensures you're not paying for compute you don't need. Most teams can save 30-50% just with these two settings.",
        tags: ["Snowflake", "Warehouse", "Auto-suspend", "FinOps"]
    },
    {
        id: "co-3",
        title: "Use incremental models instead of full refreshes",
        category: "Cost Optimization",
        doThis: "Process only new/changed data in transformations using incremental models",
        dontDoThis: "Rebuild entire tables every day when only 0.1% of data changed — wastes compute and time",
        codeExample: `-- ✅ DO: dbt incremental model
{{ config(materialized='incremental', unique_key='event_id') }}

SELECT * FROM {{ source('raw', 'events') }}
{% if is_incremental() %}
WHERE event_time > (SELECT MAX(event_time) FROM {{ this }})
{% endif %}`,
        explanation: "Incremental models only process new data, reducing compute time from hours to minutes. In dbt, use the `incremental` materialization with a reliable watermark column.",
        tags: ["dbt", "Incremental", "Performance", "Cost"]
    },
];
