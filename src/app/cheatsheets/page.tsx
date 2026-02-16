"use client";

import { useState, useMemo } from "react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { Copy, Check, Search, Code2 } from "lucide-react";

interface CheatItem {
    title: string;
    code: string;
    notes?: string;
}

interface CheatSheet {
    id: string;
    title: string;
    technology: string;
    color: string;
    items: CheatItem[];
}

const CHEATSHEETS: CheatSheet[] = [
    {
        id: "sql-window",
        title: "SQL Window Functions",
        technology: "SQL",
        color: "from-blue-500 to-blue-400",
        items: [
            { title: "ROW_NUMBER — Unique row ranking", code: `SELECT *, ROW_NUMBER() OVER (PARTITION BY dept ORDER BY salary DESC) AS rn\nFROM employees;`, notes: "Always unique — no ties" },
            { title: "RANK & DENSE_RANK — Ranking with ties", code: `-- RANK: 1, 2, 2, 4 (skips)\n-- DENSE_RANK: 1, 2, 2, 3 (no skip)\nSELECT name, salary,\n  RANK() OVER (ORDER BY salary DESC) AS rank,\n  DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rank\nFROM employees;` },
            { title: "LAG / LEAD — Access prev/next row", code: `SELECT date, revenue,\n  LAG(revenue, 1) OVER (ORDER BY date) AS prev_day,\n  revenue - LAG(revenue, 1) OVER (ORDER BY date) AS daily_change\nFROM daily_sales;`, notes: "Perfect for day-over-day comparisons" },
            { title: "Running Total / Moving Avg", code: `SELECT date, amount,\n  SUM(amount) OVER (ORDER BY date ROWS UNBOUNDED PRECEDING) AS running_total,\n  AVG(amount) OVER (ORDER BY date ROWS BETWEEN 6 PRECEDING AND CURRENT ROW) AS moving_avg_7d\nFROM sales;` },
            { title: "NTILE — Split into buckets", code: `SELECT customer_id, total_spend,\n  NTILE(4) OVER (ORDER BY total_spend DESC) AS quartile\nFROM customer_summary;\n-- quartile 1 = top 25%, 4 = bottom 25%` },
            { title: "FIRST_VALUE / LAST_VALUE", code: `SELECT dept, employee, salary,\n  FIRST_VALUE(employee) OVER (PARTITION BY dept ORDER BY salary DESC) AS highest_paid\nFROM employees;` }
        ]
    },
    {
        id: "pyspark",
        title: "PySpark Essentials",
        technology: "Spark",
        color: "from-orange-500 to-red-500",
        items: [
            { title: "Read data", code: `df = spark.read.parquet("s3://bucket/data/")\ndf = spark.read.format("iceberg").load("catalog.db.table")\ndf = spark.read.csv("file.csv", header=True, inferSchema=True)` },
            { title: "Transformations", code: `from pyspark.sql import functions as F\n\ndf2 = (df\n  .filter(F.col("status") == "active")\n  .withColumn("year", F.year("created_at"))\n  .groupBy("year")\n  .agg(\n    F.count("*").alias("total"),\n    F.sum("revenue").alias("total_revenue")\n  )\n  .orderBy(F.desc("total_revenue"))\n)` },
            { title: "Window Functions in PySpark", code: `from pyspark.sql.window import Window\n\nw = Window.partitionBy("dept").orderBy(F.desc("salary"))\ndf = df.withColumn("rank", F.row_number().over(w))` },
            { title: "Write data (with partitioning)", code: `df.write \\\n  .mode("overwrite") \\\n  .partitionBy("year", "month") \\\n  .parquet("s3://bucket/output/")` },
            { title: "Deduplicate rows", code: `df_deduped = df.dropDuplicates(["id", "event_date"])\n# Or keep latest per key:\nw = Window.partitionBy("id").orderBy(F.desc("updated_at"))\ndf_latest = df.withColumn("rn", F.row_number().over(w)).filter("rn = 1").drop("rn")` },
            { title: "Performance Tips", code: `# Repartition before joins\ndf = df.repartition(200, "join_key")\n\n# Cache frequently used DataFrames\ndf.cache()\n\n# Broadcast small tables\nfrom pyspark.sql.functions import broadcast\nresult = big_df.join(broadcast(small_df), "key")` }
        ]
    },
    {
        id: "airflow",
        title: "Apache Airflow DAGs",
        technology: "Airflow",
        color: "from-teal-500 to-emerald-500",
        items: [
            { title: "Basic DAG with Taskflow API", code: `from airflow.decorators import dag, task\nfrom datetime import datetime\n\n@dag(schedule="@daily", start_date=datetime(2024, 1, 1), catchup=False)\ndef my_pipeline():\n    @task\n    def extract():\n        return {"data": [1, 2, 3]}\n\n    @task\n    def transform(raw: dict):\n        return [x * 2 for x in raw["data"]]\n\n    @task\n    def load(transformed: list):\n        print(f"Loading {len(transformed)} records")\n\n    raw = extract()\n    transformed = transform(raw)\n    load(transformed)\n\nmy_pipeline()`, notes: "Taskflow API auto-handles XCom" },
            { title: "Key Operators", code: `from airflow.operators.python import PythonOperator\nfrom airflow.operators.bash import BashOperator\nfrom airflow.providers.common.sql.operators.sql import SQLExecuteQueryOperator\n\n# Python\ntask1 = PythonOperator(task_id="py", python_callable=my_func)\n# Bash\ntask2 = BashOperator(task_id="bash", bash_command="echo hello")\n# SQL\ntask3 = SQLExecuteQueryOperator(\n    task_id="sql", conn_id="my_db", sql="SELECT 1"\n)` },
            { title: "Trigger Rules", code: `# Default: all_success (all upstream must succeed)\n# Common alternatives:\ntask = PythonOperator(\n    task_id="cleanup",\n    trigger_rule="all_done",  # Run regardless of upstream status\n    python_callable=cleanup_func\n)\n# Other rules: one_success, one_failed, none_failed, none_skipped` },
            { title: "Branching", code: `from airflow.operators.python import BranchPythonOperator\n\ndef choose_branch(**ctx):\n    if ctx["ds_nodash"] > "20240101":\n        return "new_path"\n    return "legacy_path"\n\nbranch = BranchPythonOperator(\n    task_id="branch", python_callable=choose_branch\n)` },
            { title: "Connections & Variables", code: `from airflow.hooks.base import BaseHook\nfrom airflow.models import Variable\n\n# Get connection details\nconn = BaseHook.get_connection("my_postgres")\nprint(conn.host, conn.port, conn.login)\n\n# Get variables\nenv = Variable.get("environment")  # string\nconfig = Variable.get("config", deserialize_json=True)  # dict` }
        ]
    },
    {
        id: "kafka",
        title: "Apache Kafka",
        technology: "Kafka",
        color: "from-slate-500 to-slate-700",
        items: [
            { title: "Core concepts summary", code: `Topic     → Named stream of records (like a table)\nPartition → Ordered, immutable sequence within a topic\nOffset    → Position of a record within a partition\nBroker    → A Kafka server in the cluster\nConsumer Group → Set of consumers sharing topic processing\nReplication Factor → Number of copies per partition` },
            { title: "Producer (Python)", code: `from confluent_kafka import Producer\n\nproducer = Producer({"bootstrap.servers": "localhost:9092"})\n\ndef delivery_report(err, msg):\n    if err: print(f"Failed: {err}")\n    else: print(f"Delivered to {msg.topic()}[{msg.partition()}]")\n\nproducer.produce(\n    topic="orders",\n    key="user-123",\n    value='{"amount": 99.99}',\n    callback=delivery_report\n)\nproducer.flush()` },
            { title: "Consumer (Python)", code: `from confluent_kafka import Consumer\n\nconsumer = Consumer({\n    "bootstrap.servers": "localhost:9092",\n    "group.id": "my-group",\n    "auto.offset.reset": "earliest"\n})\nconsumer.subscribe(["orders"])\n\nwhile True:\n    msg = consumer.poll(1.0)\n    if msg is None: continue\n    if msg.error(): continue\n    print(f"Key: {msg.key()}, Value: {msg.value()}")` },
            { title: "CLI essentials", code: `# Create topic\nkafka-topics --create --topic orders --partitions 6 --replication-factor 3\n\n# List topics\nkafka-topics --list --bootstrap-server localhost:9092\n\n# Consume from beginning\nkafka-console-consumer --topic orders --from-beginning\n\n# Describe consumer group lag\nkafka-consumer-groups --describe --group my-group` },
            { title: "Key configs for reliability", code: `# Producer: exactly-once\nenable.idempotence=true\nacks=all\n\n# Consumer: at-least-once\nenable.auto.commit=false\n# Manually commit after processing\n\n# Broker: durability\nmin.insync.replicas=2\nunclean.leader.election.enable=false` }
        ]
    },
    {
        id: "dbt",
        title: "dbt SQL & Jinja",
        technology: "dbt",
        color: "from-orange-400 to-amber-500",
        items: [
            { title: "Model reference & source", code: `-- Reference another model\nSELECT * FROM {{ ref('stg_orders') }}\n\n-- Reference a source\nSELECT * FROM {{ source('raw', 'orders') }}` },
            { title: "Incremental model", code: `{{ config(\n    materialized='incremental',\n    unique_key='order_id',\n    on_schema_change='sync_all_columns'\n) }}\n\nSELECT *\nFROM {{ ref('stg_orders') }}\n{% if is_incremental() %}\n  WHERE updated_at > (SELECT MAX(updated_at) FROM {{ this }})\n{% endif %}` },
            { title: "Jinja macros", code: `-- macros/cents_to_dollars.sql\n{% macro cents_to_dollars(column_name) %}\n    ({{ column_name }} / 100.0)::decimal(10,2)\n{% endmacro %}\n\n-- Usage in model:\nSELECT\n    order_id,\n    {{ cents_to_dollars('amount_cents') }} AS amount_dollars\nFROM {{ ref('stg_orders') }}` },
            { title: "Tests", code: `-- schema.yml\nmodels:\n  - name: dim_customers\n    columns:\n      - name: customer_id\n        tests:\n          - unique\n          - not_null\n      - name: email\n        tests:\n          - unique\n          - not_null\n      - name: status\n        tests:\n          - accepted_values:\n              values: ['active', 'inactive', 'churned']` },
            { title: "Useful commands", code: `dbt run                    # Run all models\ndbt run --select model_name  # Run specific model\ndbt run --select +model_name # Run model + all upstream\ndbt test                   # Run all tests\ndbt build                  # Run + test in DAG order\ndbt docs generate && dbt docs serve  # Generate docs` }
        ]
    },
    {
        id: "distributed",
        title: "Distributed Systems",
        technology: "Theory",
        color: "from-purple-500 to-violet-600",
        items: [
            { title: "CAP Theorem", code: `Consistency: Every read gets the most recent write\nAvailability: Every request gets a response (not necessarily latest)\nPartition Tolerance: System works despite network failures\n\nIn practice (during partitions):\n  CP: Refuse requests if unsure → Consistent (ZooKeeper, HBase)\n  AP: Serve possibly stale data → Available (Cassandra, DynamoDB)\n\nNote: Without partitions, you CAN have both C and A.` },
            { title: "Replication strategies", code: `Single-Leader:\n  All writes → 1 leader → replicated to followers\n  + No write conflicts\n  - Leader is single point of failure\n  Examples: PostgreSQL, MySQL, Kafka\n\nMulti-Leader:\n  Writes to any leader → async replication\n  + Multi-region low-latency writes\n  - Conflict resolution needed\n  Examples: CockroachDB (multi-region)\n\nLeaderless:\n  Read/write to multiple nodes (quorum)\n  + High availability\n  - Eventual consistency\n  Examples: Cassandra, DynamoDB` },
            { title: "Consistency levels", code: `Linearizable (strongest)\n  → Every read sees the latest write immediately\n  → Expensive: requires coordination\n\nSequential Consistency\n  → All ops appear in a single total order\n\nCausal Consistency\n  → Causally related ops are ordered\n  → Good balance of consistency + performance\n\nEventual Consistency (weakest)\n  → Given time, all replicas converge\n  → Best performance + availability` },
            { title: "Consensus (Raft simplified)", code: `1. Leader Election: Nodes vote for a leader\n2. Log Replication: Leader sends entries to followers\n3. Commit: Once majority (quorum) acknowledges, entry is committed\n4. If leader fails: New election with term increment\n\nQuorum formula: Majority = floor(N/2) + 1\n  3 nodes → need 2 (tolerate 1 failure)\n  5 nodes → need 3 (tolerate 2 failures)` }
        ]
    },
    {
        id: "docker",
        title: "Docker for Data Engineers",
        technology: "Docker",
        color: "from-blue-500 to-cyan-500",
        items: [
            { title: "Dockerfile (Python app)", code: `FROM python:3.11-slim\nWORKDIR /app\nCOPY requirements.txt .\nRUN pip install --no-cache-dir -r requirements.txt\nCOPY . .\nCMD ["python", "main.py"]`, notes: "Always use slim/alpine base images for smaller size" },
            { title: "Docker Compose (Airflow + Postgres)", code: `version: '3.8'\nservices:\n  postgres:\n    image: postgres:15\n    environment:\n      POSTGRES_DB: airflow\n      POSTGRES_USER: airflow\n      POSTGRES_PASSWORD: airflow\n    volumes:\n      - pg_data:/var/lib/postgresql/data\n  airflow:\n    image: apache/airflow:2.9.0\n    depends_on: [postgres]\n    ports: ["8080:8080"]\n    volumes:\n      - ./dags:/opt/airflow/dags\nvolumes:\n  pg_data:` },
            { title: "Essential commands", code: `# Build image\ndocker build -t my-app:latest .\n\n# Run container\ndocker run -d -p 8080:8080 --name app my-app:latest\n\n# View logs\ndocker logs -f app\n\n# Execute command in running container\ndocker exec -it app bash\n\n# List all containers (including stopped)\ndocker ps -a\n\n# Clean up everything\ndocker system prune -a --volumes` },
            { title: "Multi-stage build (Spark)", code: `# Stage 1: Build\nFROM maven:3.9 AS builder\nCOPY pom.xml .\nRUN mvn dependency:go-offline\nCOPY src/ src/\nRUN mvn package -DskipTests\n\n# Stage 2: Runtime (much smaller)\nFROM apache/spark-py:3.5.0\nCOPY --from=builder /target/app.jar /opt/spark/jars/\nENTRYPOINT ["spark-submit", "/opt/spark/jars/app.jar"]`, notes: "Multi-stage builds reduce final image size by 70%+" },
            { title: "Volume & network patterns", code: `# Named volume (persists data)\ndocker volume create pg_data\ndocker run -v pg_data:/var/lib/postgresql/data postgres:15\n\n# Bind mount (dev mode — live code reload)\ndocker run -v $(pwd)/src:/app/src my-app:dev\n\n# Custom network (service discovery by name)\ndocker network create data-net\ndocker run --network data-net --name kafka wurstmeister/kafka\ndocker run --network data-net my-consumer  # can reach "kafka:9092"` }
        ]
    },
    {
        id: "python-pandas",
        title: "Python & Pandas",
        technology: "Python",
        color: "from-green-500 to-emerald-500",
        items: [
            { title: "Read / Write data", code: `import pandas as pd\n\n# Read\ndf = pd.read_csv("data.csv")\ndf = pd.read_parquet("data.parquet")\ndf = pd.read_json("data.json", lines=True)\ndf = pd.read_sql("SELECT * FROM orders", connection)\n\n# Write\ndf.to_parquet("output.parquet", index=False)\ndf.to_csv("output.csv", index=False)` },
            { title: "Clean & Transform", code: `# Drop nulls & duplicates\ndf = df.dropna(subset=["id", "email"])\ndf = df.drop_duplicates(subset=["id"], keep="last")\n\n# Type casting\ndf["amount"] = df["amount"].astype(float)\ndf["date"] = pd.to_datetime(df["date"])\n\n# Rename & reorder\ndf = df.rename(columns={"old_name": "new_name"})\ndf = df[["id", "name", "amount", "date"]]  # reorder` },
            { title: "GroupBy & Aggregation", code: `# Basic groupby\nresult = df.groupby("category").agg(\n    total_revenue=("amount", "sum"),\n    order_count=("order_id", "count"),\n    avg_amount=("amount", "mean")\n).reset_index()\n\n# Multiple aggregations\nresult = df.groupby(["year", "month"]).agg({\n    "amount": ["sum", "mean", "max"],\n    "order_id": "nunique"\n})` },
            { title: "Merge / Join", code: `# Inner join (default)\nmerged = orders.merge(customers, on="customer_id")\n\n# Left join\nmerged = orders.merge(customers, on="customer_id", how="left")\n\n# Join on different column names\nmerged = orders.merge(\n    products,\n    left_on="product_id",\n    right_on="id",\n    how="left",\n    suffixes=("_order", "_product")\n)` },
            { title: "Apply & Vectorized ops", code: `# Vectorized (fast) — prefer this\ndf["total"] = df["price"] * df["quantity"]\ndf["status"] = df["amount"].apply(lambda x: "high" if x > 1000 else "low")\n\n# np.where for conditional columns (fastest)\nimport numpy as np\ndf["tier"] = np.where(df["amount"] > 1000, "premium", "standard")\n\n# .apply() on rows (slower — avoid for large data)\ndf["full_name"] = df.apply(lambda r: f'{r["first"]} {r["last"]}', axis=1)`, notes: "Always prefer vectorized operations over .apply()" },
            { title: "Quick data profiling", code: `df.shape           # (rows, cols)\ndf.dtypes          # column types\ndf.describe()      # statistics\ndf.isnull().sum()  # null count per column\ndf.nunique()       # unique values per column\ndf.value_counts("status")  # frequency distribution\ndf.memory_usage(deep=True).sum() / 1e6  # MB used` }
        ]
    }
];

export default function CheatsheetsPage() {
    const [activeSheet, setActiveSheet] = useState<string>(CHEATSHEETS[0].id);
    const [searchQuery, setSearchQuery] = useState("");
    const [copiedId, setCopiedId] = useState<string | null>(null);

    const currentSheet = CHEATSHEETS.find(s => s.id === activeSheet) || CHEATSHEETS[0];

    const filteredItems = currentSheet.items.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.code.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleCopy = (code: string, id: string) => {
        navigator.clipboard.writeText(code);
        setCopiedId(id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Interactive Cheat Sheets"
                subtitle="Quick-reference cards for essential data engineering technologies. Copy and use."
                gradient="from-indigo-400 to-blue-600"
            />

            {/* Technology tabs */}
            <div className="max-w-5xl mx-auto mb-8">
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                    {CHEATSHEETS.map(sheet => (
                        <button
                            key={sheet.id}
                            onClick={() => { setActiveSheet(sheet.id); setSearchQuery(""); }}
                            className={cn(
                                "px-4 py-2 rounded-xl text-xs font-bold transition-all border",
                                activeSheet === sheet.id
                                    ? "bg-slate-800 border-slate-600 text-slate-200"
                                    : "bg-slate-900/50 border-slate-700 text-slate-500 hover:border-slate-500 hover:text-slate-300"
                            )}
                        >
                            <Code2 className="w-3 h-3 inline mr-1.5 -mt-0.5" />
                            {sheet.title}
                        </button>
                    ))}
                </div>

                <div className="relative max-w-lg mx-auto">
                    <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                    <input
                        type="text"
                        placeholder={`Search in ${currentSheet.title}...`}
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="w-full bg-slate-900/50 border border-slate-700 rounded-xl py-3 pl-10 pr-4 text-sm text-slate-100 focus:outline-none focus:border-slate-500 transition-all"
                    />
                </div>
            </div>

            {/* Cheat sheet items */}
            <div className="max-w-5xl mx-auto space-y-6">
                <AnimatePresence mode="popLayout">
                    {filteredItems.map((item, idx) => {
                        const itemId = `${currentSheet.id}-${idx}`;
                        return (
                            <motion.div
                                key={itemId}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ duration: 0.2 }}
                            >
                                <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                    <div className="flex items-center justify-between px-5 py-3 bg-slate-900/60 border-b border-slate-800">
                                        <h3 className="text-sm font-bold text-slate-200">{item.title}</h3>
                                        <button
                                            onClick={() => handleCopy(item.code, itemId)}
                                            className="flex items-center gap-1.5 text-[10px] text-slate-500 hover:text-slate-300 transition-colors"
                                        >
                                            {copiedId === itemId ? (
                                                <><Check className="w-3.5 h-3.5 text-emerald-400" /> Copied!</>
                                            ) : (
                                                <><Copy className="w-3.5 h-3.5" /> Copy</>
                                            )}
                                        </button>
                                    </div>
                                    <pre className="p-5 text-xs text-slate-300 font-mono leading-relaxed overflow-x-auto whitespace-pre">
                                        <code>{item.code}</code>
                                    </pre>
                                    {item.notes && (
                                        <div className="px-5 py-2.5 bg-slate-900/30 border-t border-slate-800">
                                            <p className="text-[10px] text-slate-400 italic">Note: {item.notes}</p>
                                        </div>
                                    )}
                                </GlassPanel>
                            </motion.div>
                        );
                    })}
                </AnimatePresence>

                {filteredItems.length === 0 && (
                    <div className="text-center py-16">
                        <p className="text-slate-500 font-mono text-sm">No matching items in {currentSheet.title}.</p>
                    </div>
                )}
            </div>
        </div>
    );
}
