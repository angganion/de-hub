export type InterviewLevel = "Junior" | "Mid" | "Senior" | "Staff";
export type InterviewCategory = "System Design" | "SQL Coding" | "Scenario-Based" | "Behavioral" | "Conceptual";

export interface InterviewQuestion {
    id: string;
    question: string;
    category: InterviewCategory;
    level: InterviewLevel;
    difficulty: "Easy" | "Medium" | "Hard";
    expectedTime: string;
    sampleAnswer: string;
    followUps: string[];
    tags: string[];
    source?: string;
}

export const INTERVIEW_QUESTIONS: InterviewQuestion[] = [
    // === SYSTEM DESIGN ===
    {
        id: "sd-1",
        question: "Design a real-time clickstream analytics pipeline that handles 100K events/second from a web application, supports real-time dashboards, and stores data for historical analysis.",
        category: "System Design",
        level: "Senior",
        difficulty: "Hard",
        expectedTime: "45 min",
        sampleAnswer: `**Requirements Clarification:** 100K events/sec, <5s latency for dashboards, 2-year retention, schema may evolve.

**High-Level Architecture:**
1. **Ingestion:** Web app → Kafka (partitioned by user_id, 12 partitions) → exactly-once semantics via idempotent producer
2. **Stream Processing:** Flink for real-time aggregations (page views, session metrics, funnels) with event-time windowing + watermarks for late data
3. **Serving Layer:** Pre-aggregated metrics → Redis for real-time dashboards; raw events → Iceberg on S3 for historical analysis
4. **Storage:** Iceberg with hourly partitioning, Parquet format, Z-order clustering on user_id
5. **Orchestration:** Airflow for batch compaction jobs and data quality checks

**Key Decisions:**
- Kafka over Kinesis: need replay capability and higher throughput
- Flink over Spark Streaming: true event-time processing, lower latency
- Iceberg over Delta: vendor-neutral, better partition evolution
- Separate hot (Redis) and cold (Iceberg) paths for cost optimization

**Failure Modes:**
- Kafka broker failure → replication factor 3, min.insync.replicas=2
- Flink checkpoint failure → exactly-once via Chandy-Lamport snapshots
- Late data → watermark + allowed lateness window of 5 minutes
- Schema evolution → Schema Registry with backward compatibility`,
        followUps: [
            "How would you handle a sudden 10x traffic spike?",
            "What if the business wants sub-second latency?",
            "How do you handle PII in the clickstream data?",
            "How would you migrate from batch-only to this streaming architecture?"
        ],
        tags: ["Kafka", "Flink", "Iceberg", "Real-time", "Event-driven"],
        source: "Common FAANG DE Interview"
    },
    {
        id: "sd-2",
        question: "Design a Change Data Capture (CDC) pipeline from a MySQL production database to a Snowflake data warehouse, ensuring exactly-once delivery and handling schema evolution.",
        category: "System Design",
        level: "Senior",
        difficulty: "Hard",
        expectedTime: "40 min",
        sampleAnswer: `**Architecture:**
1. **CDC Source:** Debezium connector reading MySQL binlog → captures INSERT, UPDATE, DELETE events
2. **Message Bus:** Kafka with Avro serialization + Confluent Schema Registry for schema evolution
3. **Processing:** Kafka Connect Snowflake Sink or Flink for transformation
4. **Target:** Snowflake staging tables → MERGE statements for upserts → final tables

**Exactly-Once Semantics:**
- Debezium: uses binlog position for exactly-once reads
- Kafka: idempotent producer + transactional writes
- Snowflake: MERGE with deduplication on primary key + event timestamp

**Schema Evolution Strategy:**
- Schema Registry enforces backward compatibility
- New columns: auto-add to Snowflake staging (schema-on-read)
- Removed columns: soft-deprecate, keep in warehouse for historical queries
- Type changes: version the table, transform in staging layer

**Monitoring:** Track replication lag, binlog position, Kafka consumer lag, Snowflake loading latency`,
        followUps: [
            "How do you handle DDL changes (ALTER TABLE) in the source?",
            "What happens if Kafka goes down for 2 hours?",
            "How would you backfill historical data that predates CDC setup?"
        ],
        tags: ["CDC", "Debezium", "Kafka", "Snowflake", "Schema Evolution"],
        source: "Fintech DE Interview"
    },
    {
        id: "sd-3",
        question: "Design an ML Feature Store that serves features for both batch training and real-time inference, handling 10M+ entities with sub-10ms serving latency.",
        category: "System Design",
        level: "Staff",
        difficulty: "Hard",
        expectedTime: "45 min",
        sampleAnswer: `**Two-Layer Architecture:**

**Offline Store (Batch):**
- Feature computation: Spark/dbt on data warehouse
- Storage: Iceberg tables partitioned by entity + feature group
- Serving: Point-in-time correct joins for training data (avoid leakage)
- Versioning: Feature definitions tracked in Git, data versioned via Iceberg snapshots

**Online Store (Real-Time):**
- Materialization: Flink streaming jobs compute real-time features
- Storage: Redis Cluster (or DynamoDB) for <10ms lookups
- Key design: entity_id → feature_vector (serialized Protobuf)
- TTL: Feature-specific expiration (user session = 30 min, user profile = 24h)

**Feature Registry:** Central metadata catalog with:
- Feature definitions, owners, SLAs
- Data lineage and freshness guarantees
- Feature quality monitoring (drift detection)

**Consistency:** Dual-write to both offline (Iceberg) and online (Redis) stores, with reconciliation job to detect drift.`,
        followUps: [
            "How do you handle feature backfills?",
            "How do you prevent training-serving skew?",
            "How would you implement feature versioning?"
        ],
        tags: ["ML", "Feature Store", "Redis", "Iceberg", "Real-time"],
        source: "ML Platform Engineer Interview"
    },
    {
        id: "sd-4",
        question: "Design a data quality monitoring system that automatically detects anomalies in data pipelines and can self-heal common issues.",
        category: "System Design",
        level: "Senior",
        difficulty: "Medium",
        expectedTime: "35 min",
        sampleAnswer: `**Five Pillars of Data Observability:**
1. **Freshness** — Is data arriving on time? Monitor last-updated timestamps.
2. **Volume** — Are row counts within expected ranges? Z-score anomaly detection.
3. **Schema** — Have columns changed? DDL change detection.
4. **Distribution** — Are value distributions normal? Statistical tests (KS test, chi-squared).
5. **Lineage** — Which downstream consumers are affected?

**Architecture:**
- **Collection Layer:** Lightweight agents in Airflow DAGs emit metrics after each task
- **Metrics Store:** Time-series database (InfluxDB/Prometheus) for historical baselines
- **Anomaly Detection:** Statistical models trained on 30-day rolling windows
- **Alerting:** PagerDuty/Slack with severity levels + runbook links
- **Self-Healing:** Rule-based remediation:
  - Missing partition → trigger backfill DAG
  - Schema change → pause pipeline + alert team
  - Volume spike/drop → auto-scale compute, quarantine suspicious data
  - Duplicate records → run deduplication job

**Tools:** Great Expectations for assertions, Elementary for dbt, Monte Carlo for full platform.`,
        followUps: [
            "How do you avoid alert fatigue with too many false positives?",
            "How do you build baselines for seasonally variant data?",
            "What's the ROI argument for investing in data observability?"
        ],
        tags: ["Data Quality", "Observability", "Self-Healing", "Monitoring"],
        source: "Data Platform Team Interview"
    },

    // === SQL CODING ===
    {
        id: "sql-1",
        question: "Write a SQL query to find users who made purchases on 3 or more consecutive days. Table: purchases(user_id, purchase_date, amount).",
        category: "SQL Coding",
        level: "Mid",
        difficulty: "Medium",
        expectedTime: "15 min",
        sampleAnswer: `WITH dated AS (
    SELECT DISTINCT user_id, purchase_date
    FROM purchases
),
grouped AS (
    SELECT
        user_id,
        purchase_date,
        purchase_date - INTERVAL '1 day' * ROW_NUMBER() OVER (
            PARTITION BY user_id ORDER BY purchase_date
        ) AS grp
    FROM dated
),
streaks AS (
    SELECT
        user_id,
        grp,
        COUNT(*) AS consecutive_days,
        MIN(purchase_date) AS streak_start,
        MAX(purchase_date) AS streak_end
    FROM grouped
    GROUP BY user_id, grp
)
SELECT DISTINCT user_id
FROM streaks
WHERE consecutive_days >= 3;

-- Technique: "Islands and Gaps" — subtracting ROW_NUMBER
-- from the date creates a constant group identifier
-- for consecutive sequences.`,
        followUps: [
            "How would you modify this for 'at least N consecutive days' where N is a parameter?",
            "What if we need the longest streak per user?",
            "How does this query perform at scale? Any optimization ideas?"
        ],
        tags: ["SQL", "Window Functions", "Islands and Gaps"],
        source: "E-commerce DE Interview"
    },
    {
        id: "sql-2",
        question: "Given tables: events(user_id, event_type, event_time) and users(user_id, signup_date, country). Write a query to calculate the 7-day rolling retention rate by signup cohort.",
        category: "SQL Coding",
        level: "Senior",
        difficulty: "Hard",
        expectedTime: "20 min",
        sampleAnswer: `WITH cohorts AS (
    SELECT
        user_id,
        DATE_TRUNC('week', signup_date) AS cohort_week
    FROM users
),
activity AS (
    SELECT DISTINCT
        e.user_id,
        c.cohort_week,
        DATE_TRUNC('week', e.event_time) AS activity_week
    FROM events e
    JOIN cohorts c ON e.user_id = c.user_id
),
retention AS (
    SELECT
        cohort_week,
        DATEDIFF('week', cohort_week, activity_week) AS weeks_since_signup,
        COUNT(DISTINCT user_id) AS active_users
    FROM activity
    GROUP BY cohort_week, weeks_since_signup
),
cohort_sizes AS (
    SELECT cohort_week, COUNT(DISTINCT user_id) AS cohort_size
    FROM cohorts
    GROUP BY cohort_week
)
SELECT
    r.cohort_week,
    r.weeks_since_signup,
    r.active_users,
    cs.cohort_size,
    ROUND(100.0 * r.active_users / cs.cohort_size, 2) AS retention_pct
FROM retention r
JOIN cohort_sizes cs ON r.cohort_week = cs.cohort_week
ORDER BY r.cohort_week, r.weeks_since_signup;

-- This produces a triangular retention matrix
-- commonly used in product analytics.`,
        followUps: [
            "How would you visualize this as a heatmap?",
            "How would you filter for only 'meaningful' activity (not just pageviews)?",
            "How does this query perform on 100M+ events?"
        ],
        tags: ["SQL", "Retention", "Cohort Analysis", "Product Analytics"],
        source: "Product Analytics Interview"
    },
    {
        id: "sql-3",
        question: "Write a recursive CTE to build an organizational hierarchy from an employees table with (employee_id, name, manager_id), showing each employee's level and full management chain.",
        category: "SQL Coding",
        level: "Mid",
        difficulty: "Medium",
        expectedTime: "15 min",
        sampleAnswer: `WITH RECURSIVE org_tree AS (
    -- Base case: CEO (no manager)
    SELECT
        employee_id,
        name,
        manager_id,
        1 AS level,
        name AS management_chain
    FROM employees
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive case: join children to parents
    SELECT
        e.employee_id,
        e.name,
        e.manager_id,
        ot.level + 1,
        ot.management_chain || ' → ' || e.name
    FROM employees e
    JOIN org_tree ot ON e.manager_id = ot.employee_id
)
SELECT
    employee_id,
    name,
    level,
    management_chain
FROM org_tree
ORDER BY management_chain;

-- Guard against infinite loops with MAXRECURSION
-- or a WHERE level < 20 safety check.`,
        followUps: [
            "How would you find the total headcount under each manager?",
            "What's the performance concern with recursive CTEs?",
            "How would you model this in a NoSQL database?"
        ],
        tags: ["SQL", "Recursive CTE", "Hierarchical Data"],
        source: "General DE Interview"
    },

    // === SCENARIO-BASED ===
    {
        id: "sc-1",
        question: "It's 3 AM and you get paged: your daily batch pipeline has produced 2x the expected row count in the output table. Walk me through your debugging process.",
        category: "Scenario-Based",
        level: "Mid",
        difficulty: "Medium",
        expectedTime: "15 min",
        sampleAnswer: `**Immediate Triage (5 min):**
1. Check if downstream consumers are affected — pause any active Reverse ETL or dashboard refreshes
2. Check the Airflow DAG logs for the specific run — any errors or warnings?
3. Compare today's input volume vs yesterday — did the source send more data?

**Root Cause Investigation:**
4. Check for duplicates: \`SELECT primary_key, COUNT(*) FROM table GROUP BY 1 HAVING COUNT(*) > 1\`
5. If duplicates exist → pipeline likely isn't idempotent:
   - Was the DAG re-triggered (manual or automatic retry)?
   - Is the write mode INSERT instead of MERGE/UPSERT?
   - Check if partition overwrite failed and appended instead
6. If no duplicates → legitimate data volume increase:
   - New data source added upstream?
   - Schema change adding rows (e.g., one-to-many join changed)?
   - Historical backfill running concurrently?

**Resolution:**
7. If duplicates: Run deduplication query, fix pipeline to use MERGE or partition overwrite
8. If legitimate increase: Update monitoring thresholds, document the change
9. If source issue: Contact upstream team, rollback to last good snapshot

**Post-Mortem:**
10. Update monitoring baseline
11. Add data quality test for expected row count ranges
12. If idempotency bug: fix and add integration test`,
        followUps: [
            "How would you prevent this from happening again?",
            "How do you decide whether to roll back or fix forward?",
            "What data quality checks should run BEFORE the pipeline writes output?"
        ],
        tags: ["Debugging", "Data Quality", "On-Call", "Incident Response"],
        source: "On-Call / Operational Interview"
    },
    {
        id: "sc-2",
        question: "Your company's data warehouse costs have doubled in the last quarter. The CFO wants a 30% reduction. How do you approach this?",
        category: "Scenario-Based",
        level: "Senior",
        difficulty: "Medium",
        expectedTime: "15 min",
        sampleAnswer: `**Phase 1: Diagnosis (Week 1)**
- Pull query history and compute usage by team, user, and query pattern
- Identify top 10 most expensive queries (compute cost × frequency)
- Audit storage: how much data is hot vs warm vs cold?
- Check for abandoned tables/dashboards nobody uses

**Phase 2: Quick Wins (Week 2-3, ~15% reduction)**
- Kill zombie queries (scheduled queries hitting stale tables)
- Downsize over-provisioned warehouses (e.g., XL → M for simple queries)
- Implement auto-suspend/auto-resume policies
- Convert full table scans to incremental models
- Add clustering keys to frequently filtered columns

**Phase 3: Structural Changes (Month 2, ~15% more)**
- Implement storage tiering: move >90 day data to cheaper storage
- Materialize expensive views that are queried repeatedly
- Consolidate redundant data models (often 3-4 teams build the same metric)
- Implement query quotas/budgets per team
- Replace expensive real-time refreshes with near-real-time where acceptable

**Phase 4: Governance (Ongoing)**
- Implement FinOps dashboard showing cost per team/pipeline
- Set up cost alerts for individual queries exceeding thresholds
- Quarterly review of unused tables and models
- Chargeback model so teams own their costs`,
        followUps: [
            "How do you balance cost reduction with data availability?",
            "How would you implement chargeback without causing organizational friction?",
            "What role does data quality play in cost — specifically, how does bad data increase costs?"
        ],
        tags: ["FinOps", "Cost Optimization", "Data Governance", "Leadership"],
        source: "Senior/Staff Level Interview"
    },
    {
        id: "sc-3",
        question: "A data scientist reports that their ML model's accuracy dropped 5% after the latest data pipeline update. How do you investigate and resolve this?",
        category: "Scenario-Based",
        level: "Senior",
        difficulty: "Hard",
        expectedTime: "20 min",
        sampleAnswer: `**Step 1: Reproduce and Quantify**
- Confirm the accuracy drop with a controlled test (same model, same hyperparams, old data vs new data)
- Isolate: is the issue in training data, feature data, or serving data?

**Step 2: Data Diff Analysis**
- Compare feature distributions before and after the pipeline change
- Check for:
  - NULL rate changes (new NULLs introduced?)
  - Value distribution shifts (data drift vs pipeline bug)
  - Schema changes (new column, type change, renamed field)
  - Row count differences (missing data or duplicates?)
  - Join fanout (did a join start producing more rows?)

**Step 3: Root Cause**
Common culprits:
- **Encoding change:** Categorical encoding different (e.g., label order changed)
- **Feature leakage removed:** The old pipeline accidentally included a leaky feature
- **Temporal change:** Training data now includes a different time range
- **NULL handling:** Pipeline change modified how NULLs are imputed
- **Normalization:** Scaling/normalization parameters changed

**Step 4: Resolution**
- If pipeline bug: rollback to last good version, fix, redeploy
- If legitimate data change: retrain model on new distribution
- If feature engineering change: work with DS team to validate

**Step 5: Prevention**
- Add feature quality monitoring (distribution drift alerts)
- Implement feature versioning in feature store
- Require DS sign-off before pipeline changes affecting ML features`,
        followUps: [
            "How would you set up monitoring to catch this earlier?",
            "How do you implement feature versioning practically?",
            "What's the difference between data drift and concept drift?"
        ],
        tags: ["ML", "Data Quality", "Feature Engineering", "Debugging"],
        source: "ML Platform Interview"
    },

    // === BEHAVIORAL ===
    {
        id: "bh-1",
        question: "Tell me about a time you had to make a difficult technical decision with incomplete information. What was the outcome?",
        category: "Behavioral",
        level: "Mid",
        difficulty: "Medium",
        expectedTime: "5 min",
        sampleAnswer: `**STAR Framework:**

**Situation:** "We needed to choose between Kafka and AWS Kinesis for our new streaming pipeline. We had 3 weeks before the project deadline and limited experience with both."

**Task:** "I was responsible for the architecture decision. Both tools could work, but we needed to consider long-term scalability, team skills, and vendor lock-in."

**Action:** "I ran a 3-day proof-of-concept with each tool, defined evaluation criteria (throughput, latency, operational complexity, cost, ecosystem), and scored each. I also consulted with 2 engineers at other companies who had made similar choices. I presented the trade-offs to the team with a clear recommendation."

**Result:** "We chose Kafka — it had a steeper learning curve but provided better replay capabilities and avoided AWS lock-in. Six months later, when we migrated part of our stack to GCP, the Kafka decision saved us 2 months of re-architecture work. The team appreciated the structured decision process and we now use the same framework for all major technical decisions."

**Key principles to demonstrate:**
- Structured decision-making under uncertainty
- Gathering evidence (POC, external advice)
- Transparency about trade-offs
- Long-term thinking beyond immediate deadlines`,
        followUps: [
            "What would you do differently with hindsight?",
            "How did you get buy-in from stakeholders who disagreed?",
            "How do you balance 'move fast' with 'make the right decision'?"
        ],
        tags: ["Decision Making", "Leadership", "Trade-offs"],
        source: "Behavioral Interview"
    },
    {
        id: "bh-2",
        question: "Describe a situation where you had to push back on a stakeholder's request. How did you handle it?",
        category: "Behavioral",
        level: "Senior",
        difficulty: "Medium",
        expectedTime: "5 min",
        sampleAnswer: `**STAR Framework:**

**Situation:** "A product manager wanted real-time dashboards updated every second for a campaign monitoring tool. Our current batch pipeline ran every hour."

**Task:** "I needed to evaluate whether the business need justified the engineering cost of building a real-time pipeline."

**Action:** "Instead of saying 'no', I asked clarifying questions: 'What decisions would you make differently with 1-second vs 5-minute vs 1-hour data?' This revealed that the actual need was 5-minute freshness for campaign budget decisions, not true real-time. I proposed a compromise: near-real-time micro-batch pipeline (5-min intervals) using Spark Structured Streaming, which was 80% less complex than true streaming."

**Result:** "The PM was happy with 5-minute freshness. We delivered in 2 weeks instead of the estimated 8 weeks for true real-time. The cost was 70% lower than a full Kafka+Flink setup. This became a template for how our team evaluates 'real-time' requests."

**Key principles:**
- Ask 'why' before saying 'no'
- Quantify the business need vs engineering cost
- Propose alternatives that meet the actual need
- Build frameworks for recurring decision patterns`,
        followUps: [
            "What if the PM insisted on true real-time?",
            "How do you maintain a good relationship with stakeholders while pushing back?",
            "Have you ever been wrong about pushing back?"
        ],
        tags: ["Stakeholder Management", "Communication", "Trade-offs"],
        source: "Behavioral Interview"
    },

    // === CONCEPTUAL ===
    {
        id: "cn-1",
        question: "Explain the differences between exactly-once, at-least-once, and at-most-once delivery semantics. When would you choose each?",
        category: "Conceptual",
        level: "Mid",
        difficulty: "Medium",
        expectedTime: "10 min",
        sampleAnswer: `**At-Most-Once (Fire and Forget):**
- Message sent once, no retry on failure
- Risk: data loss (messages can be dropped)
- Use case: metrics/logging where some loss is acceptable
- Example: UDP, Kafka with acks=0

**At-Least-Once (Guaranteed Delivery + Possible Duplicates):**
- Retry until acknowledged; may produce duplicates
- Risk: duplicate processing
- Use case: most data pipelines (deduplicate downstream)
- Example: Kafka with acks=all + consumer auto-commit disabled
- Mitigation: idempotent writes, deduplication keys

**Exactly-Once (Ideal but Expensive):**
- Each message processed exactly once, no loss, no duplicates
- Implementation: idempotent producers + transactional consumers + atomic writes
- Use case: financial transactions, billing, inventory
- Example: Kafka transactions + Flink checkpointing + Iceberg atomic commits
- Reality: "effectively exactly-once" — achieved through idempotency, not true exactly-once

**Key insight:** In distributed systems, true exactly-once is impossible (Two Generals Problem). What we call "exactly-once" is really "at-least-once delivery + idempotent processing."`,
        followUps: [
            "How does Kafka achieve exactly-once semantics internally?",
            "What is the performance cost of exactly-once vs at-least-once?",
            "How do you implement idempotent writes in a data warehouse?"
        ],
        tags: ["Distributed Systems", "Streaming", "Kafka", "Semantics"],
        source: "DDIA / Fundamentals of DE"
    },
    {
        id: "cn-2",
        question: "What is the difference between a Data Lake, Data Warehouse, and Data Lakehouse? When would you choose each?",
        category: "Conceptual",
        level: "Junior",
        difficulty: "Easy",
        expectedTime: "10 min",
        sampleAnswer: `**Data Warehouse:**
- Structured, schema-on-write, optimized for SQL analytics
- Pros: Fast queries, ACID transactions, strong governance
- Cons: Expensive, rigid schema, vendor lock-in
- Examples: Snowflake, BigQuery, Redshift
- Best for: BI dashboards, financial reporting, well-defined analytics

**Data Lake:**
- Raw files on object storage, schema-on-read
- Pros: Cheap storage, any data format, ML-friendly
- Cons: No ACID, "data swamp" risk, poor query performance on raw files
- Examples: S3 + Spark, GCS + Dataproc
- Best for: ML training data, unstructured data, data exploration

**Data Lakehouse:**
- Combines both: object storage + open table format with ACID
- Pros: Cheap storage, fast queries, ACID, time travel, multi-engine
- Cons: Newer ecosystem, compaction overhead
- Examples: Iceberg on S3, Delta Lake on ADLS, Hudi
- Best for: Modern unified platforms (the 2026 default)

**Decision Framework:**
- Budget-constrained + ML focus → Data Lake
- Pure BI/reporting + well-defined schema → Data Warehouse
- Need both + want flexibility → Data Lakehouse (recommended for new projects)`,
        followUps: [
            "What is an open table format and why does it matter?",
            "Can you use SQL on a data lake? How?",
            "How does a lakehouse handle schema evolution?"
        ],
        tags: ["Architecture", "Storage", "Lakehouse", "Data Lake"],
        source: "Fundamentals of Data Engineering"
    },
    {
        id: "cn-3",
        question: "Explain Slowly Changing Dimensions (SCD) Types 1, 2, and 3. Give a practical example for each.",
        category: "Conceptual",
        level: "Mid",
        difficulty: "Medium",
        expectedTime: "10 min",
        sampleAnswer: `**SCD Type 1: Overwrite (No History)**
- Simply update the row with new values
- Use case: correcting typos, non-critical attributes
- Example: Customer email changes → UPDATE customers SET email = 'new@email.com'
- Pro: Simple. Con: loses all history.

**SCD Type 2: Add New Row (Full History)**
- Creates a new row for each change, with effective_date, end_date, and is_current flag
- Use case: tracking changes over time for analytics
- Example: Customer moves to a new city →
  | id | name | city     | effective | end        | current |
  | 1  | John | NYC      | 2024-01-01 | 2025-06-15 | false  |
  | 1  | John | Chicago  | 2025-06-15 | 9999-12-31 | true   |
- Pro: full audit trail. Con: table growth, complex joins.
- Implementation: dbt snapshots, MERGE with surrogate keys.

**SCD Type 3: Add New Column (Limited History)**
- Adds columns for previous values (e.g., current_city, previous_city)
- Use case: only need to know the last change, not full history
- Example: | id | name | current_city | previous_city |
- Pro: simple schema. Con: only 1 level of history.

**In Practice:** SCD Type 2 is the most common in data warehousing. dbt's \`snapshot\` feature automates SCD2 tracking.`,
        followUps: [
            "How does dbt implement SCD Type 2?",
            "What is SCD Type 6 (hybrid)?",
            "How do SCDs interact with Iceberg's time travel?"
        ],
        tags: ["Data Modeling", "SCD", "Data Warehousing", "dbt"],
        source: "Data Warehousing / Kimball"
    },
    {
        id: "cn-4",
        question: "What are Data Contracts and why are they important in 2026? How do you implement them?",
        category: "Conceptual",
        level: "Senior",
        difficulty: "Medium",
        expectedTime: "10 min",
        sampleAnswer: `**What:** Formal agreements between data producers and consumers specifying:
- Schema (columns, types, nullability)
- Quality rules (freshness SLA, completeness thresholds)
- Semantics (what each field means, business definitions)
- Ownership (who to contact when things break)

**Why (2026 context):**
- Shifts quality responsibility to producers (where problems originate)
- Prevents "surprise" schema changes that break downstream pipelines
- Enables autonomous teams (Data Mesh) without chaos
- Machine-readable contracts enable automated validation

**Implementation:**
1. **Define contracts** in YAML (e.g., ODCS standard):
   schema:
     - name: user_id
       type: string
       not_null: true
     - name: event_time
       type: timestamp
       freshness_sla: 5 minutes

2. **Validate at boundaries:** Contract checks run at ingestion points
3. **Automate enforcement:** CI/CD pipeline validates contract compliance
4. **Registry:** Central catalog of all contracts (DataHub, Atlan)

**Tools:** Soda, Great Expectations, ODCS (Open Data Contract Standard), DataHub`,
        followUps: [
            "How do you version data contracts?",
            "What happens when a contract is broken?",
            "How do data contracts relate to Data Mesh?"
        ],
        tags: ["Data Contracts", "Governance", "Data Quality", "ODCS"],
        source: "2026 Trends / Fundamentals of DE"
    },
];
