import { Tool } from "@/types";

export const TOOLS: Tool[] = [
    {
        id: "apache-airflow",
        name: "Apache Airflow",
        tagline: "The Modern Way to Orchestrate Data Pipelines",
        description: "Apache Airflow is an open-source platform for developing, scheduling, and monitoring batch-oriented workflows. It uses Directed Acyclic Graphs (DAGs) defined in Python code. Originally created at Airbnb in 2014, it became an Apache top-level project. Airflow is NOT a data processing tool — it orchestrates other tools (Spark, dbt, etc.) and manages dependencies between tasks.",
        category: "Orchestration",
        slug: "apache-airflow",
        icon: "Wind",
        color: "red-500",
        website: "https://airflow.apache.org/",
        features: [
            "Pure Python DAGs — define workflows as code",
            "Cron-based & data-aware scheduling",
            "Rich Web UI for monitoring & debugging",
            "Extensible with 80+ Provider packages (AWS, GCP, Azure, etc.)",
            "Dynamic Pipeline Generation via Jinja templating",
            "XCom for inter-task communication",
            "Connection & Variable management",
            "Task Groups & SubDAGs for organization"
        ],
        useCases: [
            "ETL/ELT Orchestration",
            "Machine Learning Workflows",
            "Infrastructure Management",
            "Data Quality Auditing",
            "Scheduled Report Generation",
            "Cross-system Data Sync"
        ],
        pros: ["Extremely flexible", "Large community & ecosystem", "Infrastructure-as-Code", "Battle-tested at scale", "Rich monitoring UI"],
        cons: ["Steep learning curve", "Resource intensive (needs Redis/Celery/K8s)", "Python-only", "Not designed for streaming", "DAG parsing overhead at scale"],
        codeSnippet: `from airflow import DAG\nfrom airflow.operators.python import PythonOperator\nfrom airflow.providers.apache.spark.operators.spark_submit import SparkSubmitOperator\nfrom datetime import datetime, timedelta\n\ndefault_args = {\n    'retries': 3,\n    'retry_delay': timedelta(minutes=5),\n    'on_failure_callback': slack_alert,\n}\n\nwith DAG(\n    'daily_etl_pipeline',\n    schedule='0 2 * * *',  # Setiap jam 2 pagi\n    start_date=datetime(2024, 1, 1),\n    catchup=False,\n    default_args=default_args,\n) as dag:\n    extract = SparkSubmitOperator(task_id='extract_data', application='extract.py')\n    transform = BashOperator(task_id='dbt_run', bash_command='dbt run --target prod')\n    quality = PythonOperator(task_id='check_quality', python_callable=run_great_expectations)\n    notify = SlackOperator(task_id='notify_team', message='Pipeline selesai!')\n\n    extract >> transform >> quality >> notify`,
        alternatives: ["Prefect", "Dagster", "Mage"],
        learningResources: [
            { title: "Official Docs", url: "https://airflow.apache.org/docs/" },
            { title: "Astronomer Academy", url: "https://www.astronomer.io/academy/" },
            { title: "Airflow Best Practices", url: "https://airflow.apache.org/docs/apache-airflow/stable/best-practices.html" }
        ],
        architecture: "Airflow terdiri dari 4 komponen utama: (1) Webserver — UI untuk monitoring DAGs, (2) Scheduler — membaca DAG files dan menjadwalkan task, (3) Executor — menjalankan task (bisa CeleryExecutor, KubernetesExecutor, atau LocalExecutor), (4) Metadata Database — PostgreSQL/MySQL yang menyimpan state semua DAGs dan task instances. Scheduler membaca DAG files dari folder dags/, mem-parse-nya, lalu menjadwalkan task sesuai schedule_interval. Executor mengeksekusi task di worker. Semua state disimpan di database.",
        keyCommands: [
            { command: "airflow dags list", description: "Menampilkan semua DAGs yang ter-register" },
            { command: "airflow dags trigger <dag_id>", description: "Trigger manual run sebuah DAG" },
            { command: "airflow tasks test <dag_id> <task_id> <date>", description: "Test satu task tanpa dependency" },
            { command: "airflow dags backfill -s <start> -e <end> <dag_id>", description: "Run ulang DAG untuk rentang tanggal tertentu" },
            { command: "airflow connections list", description: "Lihat semua connection (DB, API, cloud)" },
            { command: "airflow db migrate", description: "Migrasi metadata database ke versi terbaru" }
        ],
        interviewQuestions: [
            { question: "Apa perbedaan antara Operator, Sensor, dan Hook di Airflow?", answer: "Operator adalah unit kerja (menjalankan task), Sensor menunggu kondisi terpenuhi (misal file ada di S3), Hook adalah koneksi ke external system (database, API). Operator menggunakan Hook di belakang layar." },
            { question: "Apa itu XCom dan kapan sebaiknya digunakan?", answer: "XCom (Cross-Communication) memungkinkan task saling bertukar data kecil. Cocok untuk metadata (file path, row count). JANGAN gunakan untuk data besar — simpan di S3/GCS lalu pass path-nya via XCom." },
            { question: "Perbedaan CeleryExecutor vs KubernetesExecutor?", answer: "CeleryExecutor: worker persistent, cepat start, butuh Redis/RabbitMQ. KubernetesExecutor: setiap task = Pod baru, isolasi penuh, lebih lambat startup tapi hemat resource saat idle." },
            { question: "Bagaimana cara handle DAG yang gagal di production?", answer: "Gunakan retries + retry_delay di default_args, on_failure_callback untuk alert (Slack/email), SLA miss callback, dan airflow tasks clear untuk re-run task yang gagal." }
        ],
        realWorldExample: "E-commerce company menjalankan daily pipeline jam 2 pagi: (1) Extract data transaksi dari PostgreSQL via Spark, (2) Load ke S3 sebagai Parquet, (3) Run dbt models untuk transformasi, (4) Run Great Expectations quality checks, (5) Jika lolos, notify tim analytics via Slack. Jika gagal, auto-retry 3x lalu alert on-call engineer.",
        bestPractices: [
            "Gunakan Idempotent tasks — re-run harus aman tanpa duplikasi",
            "Jangan taruh logic berat di DAG file — panggil external script/container",
            "Gunakan Jinja templating {{ ds }} untuk tanggal, bukan hardcode",
            "Set catchup=False kecuali memang butuh backfill",
            "Gunakan TaskGroups bukan SubDAGs (deprecated)",
            "Simpan credentials di Connections/Variables, bukan di kode",
            "Monitor DAG parsing time — keep imports minimal di file DAG"
        ],
        keyConcepts: [
            { term: "DAG (Directed Acyclic Graph)", explanation: "Representasi workflow sebagai graf terarah tanpa cycle. Setiap node = task, setiap edge = dependency." },
            { term: "Operator", explanation: "Template untuk satu unit kerja: PythonOperator, BashOperator, SparkSubmitOperator, dll." },
            { term: "Executor", explanation: "Mekanisme untuk menjalankan task. LocalExecutor (single machine), CeleryExecutor (distributed), KubernetesExecutor (pod per task)." },
            { term: "Schedule Interval", explanation: "Seberapa sering DAG dijadwalkan. Bisa cron ('0 2 * * *') atau preset ('@daily', '@hourly')." },
            { term: "Backfill", explanation: "Menjalankan DAG untuk periode waktu yang terlewat. Penting untuk historical data processing." }
        ]
    },
    {
        id: "apache-kafka",
        name: "Apache Kafka",
        tagline: "Event Streaming Platform for Real-time Data",
        description: "Kafka is a distributed event store and stream-processing platform capable of handling trillions of events per day. Originally built at LinkedIn, it's the backbone for real-time data pipelines and event-driven architectures. Kafka stores events durably and in order, making it both a messaging system AND a database of events.",
        category: "Ingestion/Streaming",
        slug: "apache-kafka",
        icon: "MessageSquare",
        color: "purple-500",
        website: "https://kafka.apache.org/",
        features: [
            "High Throughput (millions of msgs/sec)",
            "Horizontal Scalability & Fault Tolerance",
            "Durable Storage with configurable retention",
            "Kafka Streams API for stream processing",
            "Kafka Connect for source/sink integrations",
            "Schema Registry (Avro/Protobuf/JSON Schema)",
            "Exactly-once semantics (EOS)",
            "KRaft mode (no more ZooKeeper since 3.3+)"
        ],
        useCases: [
            "Real-time Data Ingestion to Data Lake",
            "Log & Event Aggregation",
            "Event Sourcing & CQRS",
            "Microservice Communication",
            "CDC Event Streaming",
            "Real-time Fraud Detection"
        ],
        pros: ["High durability & zero data loss", "Massive horizontal scale", "Rich ecosystem (Connect, Streams, Schema Registry)", "Decouples producers & consumers"],
        cons: ["Complex to manage self-hosted", "Infrastructure heavy (disk, network)", "Learning curve for tuning", "Ordering only within partition"],
        codeSnippet: `# Python Producer (confluent-kafka)\nfrom confluent_kafka import Producer\n\nproducer = Producer({'bootstrap.servers': 'localhost:9092'})\nproducer.produce(\n    topic='user-events',\n    key='user-123',\n    value=json.dumps({'event': 'purchase', 'amount': 50000}),\n    callback=delivery_report\n)\nproducer.flush()\n\n# Consumer\nfrom confluent_kafka import Consumer\nconsumer = Consumer({\n    'bootstrap.servers': 'localhost:9092',\n    'group.id': 'analytics-group',\n    'auto.offset.reset': 'earliest'\n})\nconsumer.subscribe(['user-events'])`,
        alternatives: ["Redpanda", "Apache Pulsar", "RabbitMQ", "Amazon Kinesis"],
        learningResources: [
            { title: "Kafka Quickstart", url: "https://kafka.apache.org/quickstart" },
            { title: "Confluent Cloud Docs", url: "https://docs.confluent.io/" },
            { title: "Kafka: The Definitive Guide (Book)", url: "https://www.confluent.io/resources/kafka-the-definitive-guide-v2/" }
        ],
        architecture: "Kafka cluster terdiri dari beberapa Broker (server). Data disimpan di Topic yang di-partisi. Setiap Partition adalah append-only log. Producer menulis ke partition berdasarkan key (hash). Consumer membaca dari partition dalam Consumer Group — setiap partition hanya dibaca oleh 1 consumer dalam group. Replication factor menentukan berapa copy data. Leader partition melayani read/write, follower replica untuk failover. Offset = posisi baca consumer di partition.",
        keyCommands: [
            { command: "kafka-topics.sh --create --topic events --partitions 6 --replication-factor 3", description: "Buat topic baru dengan 6 partisi dan 3 replika" },
            { command: "kafka-console-consumer.sh --topic events --from-beginning", description: "Baca semua message dari awal" },
            { command: "kafka-consumer-groups.sh --describe --group my-group", description: "Cek consumer lag (seberapa tertinggal consumer)" },
            { command: "kafka-topics.sh --describe --topic events", description: "Lihat detail topic: partisi, replika, ISR" }
        ],
        interviewQuestions: [
            { question: "Apa perbedaan Kafka dengan RabbitMQ?", answer: "Kafka = distributed log (data di-retain, bisa di-replay, consumer-driven). RabbitMQ = message queue tradisional (data dihapus setelah diproses, broker-driven push). Kafka lebih cocok untuk event streaming, RabbitMQ untuk task queue." },
            { question: "Bagaimana Kafka menjamin ordering?", answer: "Ordering dijamin HANYA di dalam satu partition. Producer harus menggunakan key yang sama untuk events yang perlu urut (misal: user_id sebagai key). Across partitions, tidak ada ordering guarantee." },
            { question: "Apa itu Consumer Group dan kenapa penting?", answer: "Consumer Group memungkinkan parallel consumption. Setiap partition di-assign ke tepat 1 consumer dalam group. Jika consumer mati, partition-nya di-rebalance ke consumer lain. Scaling = tambah consumer (max = jumlah partition)." }
        ],
        realWorldExample: "Ride-hailing app: setiap GPS update driver masuk ke Kafka topic 'driver-locations' (jutaan events/detik). Consumer Group A memproses untuk live map. Consumer Group B aggregasi untuk analytics. Consumer Group C trigger surge pricing. Data di-retain 7 hari untuk replay jika ada bug.",
        bestPractices: [
            "Pilih partition key yang merata — hindari hot partition",
            "Set replication factor minimal 3 untuk production",
            "Gunakan Schema Registry untuk kontrak schema antara producer/consumer",
            "Monitor consumer lag — lag tinggi = consumer terlalu lambat",
            "Gunakan idempotent producer (enable.idempotence=true) untuk exactly-once",
            "Jangan buat terlalu banyak partisi — setiap partisi = overhead memory"
        ],
        keyConcepts: [
            { term: "Topic", explanation: "Kategori/nama stream data. Mirip table di database. Contoh: 'user-events', 'order-created'." },
            { term: "Partition", explanation: "Sub-divisi topic untuk parallelism. Setiap partition = append-only log yang ordered." },
            { term: "Offset", explanation: "Posisi unik setiap message di dalam partition. Consumer menyimpan offset untuk tracking progress." },
            { term: "Consumer Group", explanation: "Sekelompok consumer yang bekerja sama membaca topic. Load balancing otomatis antar member." },
            { term: "ISR (In-Sync Replicas)", explanation: "Set replika yang up-to-date dengan leader. Jika leader mati, ISR member jadi leader baru." }
        ]
    },
    {
        id: "apache-spark",
        name: "Apache Spark",
        tagline: "Unified Analytics Engine for Large-scale Data Processing",
        description: "Spark is a multi-language engine for executing data engineering, data science, and machine learning on single-node machines or clusters. Originally created at UC Berkeley's AMPLab, Spark replaced MapReduce as the de facto standard for big data processing because of its in-memory computing model that is up to 100x faster. Supports Python (PySpark), Scala, Java, R, and SQL.",
        category: "Processing",
        slug: "apache-spark",
        icon: "Zap",
        color: "orange-500",
        website: "https://spark.apache.org/",
        features: [
            "In-memory Distributed Computing",
            "Spark SQL & DataFrames API",
            "Structured Streaming (micro-batch & continuous)",
            "Machine Learning Library (MLlib)",
            "Graph Processing (GraphX)",
            "Adaptive Query Execution (AQE)",
            "Dynamic Partition Pruning",
            "Delta Lake / Iceberg integration"
        ],
        useCases: [
            "Large-scale ETL (TB/PB scale)",
            "Real-time Stream Processing",
            "Data Lake Transformations",
            "ML Model Training at Scale",
            "Ad-hoc Data Exploration",
            "Data Quality Validation"
        ],
        pros: ["100x faster than MapReduce (in-memory)", "Unified API for batch + streaming", "Multi-language support", "Run on K8s, YARN, or standalone", "Massive community & ecosystem"],
        cons: ["Memory intensive (OOM common)", "Configuration complexity (200+ settings)", "Overkill for small data (<10GB)", "Driver = single point of failure", "Debugging distributed errors is hard"],
        codeSnippet: `from pyspark.sql import SparkSession\nfrom pyspark.sql.functions import col, sum, window\n\nspark = SparkSession.builder \\\n    .appName("DailyRevenue") \\\n    .config("spark.sql.adaptive.enabled", "true") \\\n    .getOrCreate()\n\n# Read from data lake\ndf = spark.read.format("iceberg").load("catalog.db.transactions")\n\n# Transform: hitung revenue per hari per kategori\nresult = df \\\n    .filter(col("event_date") >= "2024-01-01") \\\n    .groupBy("category", "event_date") \\\n    .agg(sum("amount").alias("total_revenue")) \\\n    .orderBy("event_date")\n\n# Write to warehouse\nresult.write.format("iceberg").mode("overwrite").save("catalog.db.daily_revenue")`,
        alternatives: ["Apache Flink", "Trino", "Dask", "Polars"],
        learningResources: [
            { title: "Spark Documentation", url: "https://spark.apache.org/docs/latest/" },
            { title: "Databricks Academy", url: "https://www.databricks.com/learn" },
            { title: "Learning Spark (O'Reilly)", url: "https://pages.databricks.com/rs/094-YMS-629/images/LearningSpark2.0.pdf" }
        ],
        architecture: "Spark menggunakan arsitektur Driver-Executor. Driver program menjalankan SparkContext yang terhubung ke Cluster Manager (YARN/K8s/Standalone). Driver membuat execution plan (DAG of stages). Cluster Manager mengalokasikan Executor (JVM process) di worker nodes. Executor menjalankan Tasks (unit terkecil kerja). Data diproses dalam Partition yang tersebar di executor. Transformations bersifat lazy (tidak dieksekusi sampai Action dipanggil). Catalyst Optimizer mengoptimasi query plan, Tungsten engine mengoptimasi memory management.",
        keyCommands: [
            { command: "spark-submit --master yarn --deploy-mode cluster app.py", description: "Submit job ke YARN cluster" },
            { command: "spark-submit --master k8s://https://k8s-api:443 app.py", description: "Submit job ke Kubernetes" },
            { command: "pyspark --master local[*]", description: "Buka PySpark shell dengan semua CPU lokal" },
            { command: "spark-sql --master local", description: "Interactive SQL shell" },
            { command: "spark.conf.set('spark.sql.shuffle.partitions', '200')", description: "Set jumlah partition saat shuffle" }
        ],
        interviewQuestions: [
            { question: "Apa perbedaan Transformation dan Action di Spark?", answer: "Transformation (map, filter, groupBy) bersifat LAZY — hanya membuat execution plan. Action (count, show, write) TRIGGER eksekusi seluruh DAG. Ini memungkinkan Catalyst Optimizer mengoptimasi seluruh pipeline sebelum dijalankan." },
            { question: "Apa itu Shuffle dan kenapa mahal?", answer: "Shuffle terjadi saat data perlu di-redistribute antar partisi (misal: groupBy, join). Mahal karena: (1) data ditulis ke disk, (2) ditransfer via network, (3) dibaca ulang. Minimalisir dengan broadcast join untuk table kecil dan proper partitioning." },
            { question: "Perbedaan repartition() vs coalesce()?", answer: "repartition(n) melakukan full shuffle — bisa menambah/mengurangi partisi. coalesce(n) HANYA mengurangi partisi tanpa shuffle (lebih efisien). Gunakan coalesce sebelum write untuk mengurangi small files." },
            { question: "Bagaimana handle data skew di Spark?", answer: "Data skew = beberapa partisi jauh lebih besar. Solusi: (1) Salting key — tambah random prefix lalu aggregate 2 tahap, (2) Adaptive Query Execution (AQE) otomatis handle skew join, (3) Broadcast join untuk dimension table kecil." }
        ],
        realWorldExample: "Fintech company memproses 2TB transaksi harian: (1) Spark read dari Kafka topic ke Iceberg table (streaming micro-batch tiap 5 menit), (2) Nightly batch job: aggregate transaksi per merchant, hitung fraud score dengan MLlib model, (3) Hasilnya ditulis ke Iceberg table untuk query Trino oleh tim analytics, (4) Spark on K8s dengan auto-scaling: 10 executor siang, 50 executor saat batch malam.",
        bestPractices: [
            "Hindari collect() di production — bisa OOM driver",
            "Gunakan Adaptive Query Execution (AQE) — spark.sql.adaptive.enabled=true",
            "Broadcast join untuk table < 100MB — hindari shuffle",
            "Partition data by date — prune unneeded partitions",
            "Cache/persist hanya DataFrame yang digunakan berulang kali",
            "Monitor via Spark UI — cek stage duration dan shuffle read/write",
            "Gunakan coalesce sebelum write untuk menghindari small files problem"
        ],
        keyConcepts: [
            { term: "RDD (Resilient Distributed Dataset)", explanation: "Abstraksi data terdistribusi level rendah. Immutable, partitioned collection. DataFrame/Dataset dibangun di atasnya." },
            { term: "DataFrame", explanation: "Distributed collection of data organized into named columns. Mirip table SQL/Pandas. Lebih efisien dari RDD karena Catalyst optimization." },
            { term: "Partition", explanation: "Unit parallelism di Spark. Setiap partition diproses oleh 1 task. Terlalu sedikit = underutilized, terlalu banyak = overhead." },
            { term: "Catalyst Optimizer", explanation: "Query optimizer yang menganalisis logical plan dan menghasilkan physical plan optimal. Predicate pushdown, column pruning, join reordering." },
            { term: "Stage & Task", explanation: "Job dipecah jadi Stages (dibatasi oleh shuffle). Stage dipecah jadi Tasks (1 task per partition). Task = unit eksekusi di executor." }
        ]
    },
    {
        id: "apache-iceberg",
        name: "Apache Iceberg",
        tagline: "Open Table Format for Huge Analytic Datasets",
        description: "Iceberg is a high-performance, open table format for huge analytic datasets. Created at Netflix, it brings ACID transactions, schema evolution, and time travel to data lakes — giving you warehouse-like reliability on cheap object storage (S3/GCS/ADLS). Iceberg is engine-agnostic: Spark, Trino, Flink, Hive can all read/write the same table simultaneously.",
        category: "Storage/Table Format",
        slug: "apache-iceberg",
        icon: "Snowflake",
        color: "slate-400",
        website: "https://iceberg.apache.org/",
        features: [
            "ACID Transactions on Object Storage",
            "Schema Evolution (add/rename/drop columns safely)",
            "Hidden Partitioning (no user-facing partition columns)",
            "Time Travel & Snapshot Rollback",
            "Data Compaction & File Rewriting",
            "Row-level Deletes (Merge-on-Read / Copy-on-Write)",
            "Multi-engine Support (Spark, Trino, Flink)",
            "Catalog Integration (Hive, Nessie, REST)"
        ],
        useCases: [
            "Modern Data Lakehouse Architecture",
            "Data Warehousing on S3/GCS/ADLS",
            "Multi-engine Analytics (Spark + Trino)",
            "Streaming Ingest to Lakehouse",
            "GDPR Compliance (row-level delete)",
            "Replacing Hive Tables"
        ],
        pros: ["Engine agnostic — no vendor lock-in", "Hidden partitioning eliminates user errors", "Time travel for auditing & debugging", "Handles petabyte-scale tables", "Community momentum very strong"],
        cons: ["Metadata management overhead (many small files)", "Compaction needs to be scheduled", "Catalog setup complexity", "Relatively newer ecosystem vs Hive"],
        codeSnippet: `-- Create Iceberg table with partitioning\nCREATE TABLE catalog.db.orders (\n    order_id BIGINT,\n    customer_id BIGINT,\n    amount DECIMAL(10,2),\n    order_date DATE,\n    status STRING\n) USING iceberg\nPARTITIONED BY (month(order_date));\n\n-- Time Travel: query data as of yesterday\nSELECT * FROM catalog.db.orders\nFOR SYSTEM_TIME AS OF '2024-01-15 00:00:00';\n\n-- Rollback to previous snapshot\nCALL catalog.system.rollback_to_snapshot('db.orders', 123456789);\n\n-- Expire old snapshots\nCALL catalog.system.expire_snapshots('db.orders', TIMESTAMP '2024-01-01');`,
        alternatives: ["Delta Lake", "Apache Hudi"],
        learningResources: [
            { title: "Iceberg Docs", url: "https://iceberg.apache.org/docs/latest/" },
            { title: "Tabular Blog", url: "https://tabular.io/blog/" },
            { title: "Iceberg Spec", url: "https://iceberg.apache.org/spec/" }
        ],
        architecture: "Iceberg menggunakan 3 layer metadata: (1) Catalog — pointer ke metadata location terkini, (2) Metadata File (JSON) — berisi table schema, partition spec, dan snapshot list, (3) Manifest List & Manifest Files — tree structure yang mentrack setiap data file beserta statistics-nya (min/max values, null count). Saat query, engine membaca manifest untuk pruning file yang tidak relevan TANPA listing semua file di storage. Setiap write menghasilkan snapshot baru (atomic commit). Snapshot lama tetap tersedia untuk time travel.",
        keyCommands: [
            { command: "CALL system.expire_snapshots('table', timestamp)", description: "Hapus snapshot lama untuk hemat storage" },
            { command: "CALL system.rewrite_data_files('table')", description: "Compaction: gabungkan small files jadi file besar" },
            { command: "SELECT * FROM table.snapshots", description: "Lihat semua snapshot (history) table" },
            { command: "ALTER TABLE t SET TBLPROPERTIES('write.target-file-size-bytes'='536870912')", description: "Set target file size 512MB" }
        ],
        interviewQuestions: [
            { question: "Apa perbedaan Iceberg vs Delta Lake vs Hudi?", answer: "Iceberg: engine-agnostic, hidden partitioning, strongest multi-engine support. Delta Lake: Databricks native, deep Delta/Spark integration, Liquid Clustering. Hudi: focus di streaming upserts dan CDC, record-level indexing. Iceberg paling populer di open ecosystem, Delta paling kuat di Databricks." },
            { question: "Apa itu Hidden Partitioning di Iceberg?", answer: "User TIDAK perlu menambah partition column di data. Cukup definisikan partition transform (month(date), bucket(id, 16)). Iceberg otomatis partition tanpa user tahu. Ini mencegah error 'lupa filter partition'." },
            { question: "Bagaimana Iceberg handle schema evolution?", answer: "Iceberg track schema by column ID, bukan nama. Jadi bisa rename column, reorder, add, drop tanpa rewrite data. Setiap snapshot bisa punya schema berbeda — backward compatible." }
        ],
        realWorldExample: "Streaming e-commerce: Flink streaming job menulis order events ke Iceberg table di S3 setiap 5 menit. Spark nightly compaction job menggabungkan small files. Trino melayani dashboard analytics (query langsung ke S3). dbt menjalankan transformation models di atas Iceberg tables. Semua engine mengakses table yang SAMA secara concurrent tanpa conflict.",
        bestPractices: [
            "Schedule kompaksi berkala — small files = query lambat",
            "Expire snapshots secara reguler — hemat storage metadata",
            "Gunakan hidden partitioning — jangan buat partition column manual",
            "Set target file size 256MB-512MB untuk balance antara parallelism dan overhead",
            "Gunakan Nessie atau REST catalog untuk multi-engine support"
        ],
        keyConcepts: [
            { term: "Snapshot", explanation: "Representasi state table pada satu titik waktu. Atomic commit — all-or-nothing. Memungkinkan time travel." },
            { term: "Manifest File", explanation: "File metadata yang list semua data files beserta column-level statistics (min, max, null count). Digunakan untuk file pruning." },
            { term: "Partition Evolution", explanation: "Kemampuan mengubah partitioning strategy tanpa rewrite data. Misal: dari monthly ke daily partitioning." },
            { term: "Copy-on-Write vs Merge-on-Read", explanation: "COW: delete/update langsung rewrite file (query cepat, write lambat). MOR: tulis delete file terpisah, merge saat baca (write cepat, query sedikit lambat)." }
        ]
    },
    {
        id: "dbt",
        name: "dbt (data build tool)",
        tagline: "Transform Data in Your Warehouse Using SQL",
        description: "dbt is a development framework that combines modular SQL with software engineering best practices like testing, CI/CD, version control, and documentation. dbt HANYA menangani T (Transform) di ELT — ia membangun model SQL yang modular di dalam warehouse Anda. Dibuat oleh Fishtown Analytics (sekarang dbt Labs), dbt telah menjadi standar de facto untuk analytics engineering.",
        category: "Transformation",
        slug: "dbt",
        icon: "Box",
        color: "orange-600",
        website: "https://www.getdbt.com/",
        features: [
            "SQL-only transformations (+ Jinja templating)",
            "Automated Documentation & DAG visualization",
            "Built-in Data Testing (unique, not_null, relationships)",
            "Git-based Version Control",
            "Modular Code with Macros & Packages",
            "Incremental Materializations",
            "Snapshot (SCD Type 2)",
            "dbt Cloud for CI/CD & scheduling"
        ],
        useCases: [
            "Analytics Engineering",
            "Data Modeling (Star Schema / OBT)",
            "Data Quality Testing",
            "Building Semantic Layer",
            "Data Documentation & Lineage",
            "Metric Definitions"
        ],
        pros: ["SQL familiarity — anyone can contribute", "Built-in testing & documentation", "Packages ecosystem (dbt Hub)", "Lineage graph for impact analysis", "Works with any SQL warehouse"],
        cons: ["Warehouse dependent (needs ELT not ETL)", "Limited to T in ELT", "Jinja can get complex", "dbt Cloud pricing"],
        codeSnippet: `-- models/marts/fct_orders.sql\n{{ config(\n    materialized='incremental',\n    unique_key='order_id',\n    partition_by={'field': 'order_date', 'data_type': 'date'}\n) }}\n\nWITH orders AS (\n    SELECT * FROM {{ ref('stg_orders') }}\n    {% if is_incremental() %}\n    WHERE order_date >= (SELECT MAX(order_date) FROM {{ this }})\n    {% endif %}\n),\npayments AS (\n    SELECT * FROM {{ ref('stg_payments') }}\n)\n\nSELECT\n    o.order_id,\n    o.customer_id,\n    o.order_date,\n    SUM(p.amount) AS total_amount,\n    COUNT(p.payment_id) AS payment_count\nFROM orders o\nLEFT JOIN payments p ON o.order_id = p.order_id\nGROUP BY 1, 2, 3`,
        alternatives: ["Dataform", "SQLMesh"],
        learningResources: [
            { title: "dbt Learn", url: "https://learn.getdbt.com/" },
            { title: "dbt Documentation", url: "https://docs.getdbt.com/" },
            { title: "dbt Best Practices", url: "https://docs.getdbt.com/best-practices" }
        ],
        architecture: "dbt mengompilasi model SQL (dengan Jinja) menjadi query SQL murni, lalu mengeksekusinya di warehouse Anda. Alurnya: (1) dbt parse model files dan resolve ref() dependencies → DAG, (2) Compile Jinja → SQL murni, (3) Execute SQL di warehouse sesuai urutan DAG, (4) Run tests setelah model selesai. dbt TIDAK memindahkan data — ia hanya mengeksekusi SQL di dalam warehouse yang sudah ada (BigQuery, Snowflake, Redshift, dll).",
        keyCommands: [
            { command: "dbt run", description: "Build semua models di project" },
            { command: "dbt run --select model_name+", description: "Build model tertentu beserta downstream" },
            { command: "dbt test", description: "Jalankan semua data tests" },
            { command: "dbt docs generate && dbt docs serve", description: "Generate dan serve dokumentasi + lineage" },
            { command: "dbt snapshot", description: "Jalankan SCD Type 2 snapshots" },
            { command: "dbt build", description: "Run + test semua models dalam satu command" }
        ],
        interviewQuestions: [
            { question: "Apa perbedaan materialization table, view, incremental, ephemeral?", answer: "Table: CREATE TABLE AS (rebuild setiap run). View: CREATE VIEW (lightweight, no storage). Incremental: hanya proses data baru (MERGE/INSERT), paling efisien untuk table besar. Ephemeral: CTE — tidak dibuat di warehouse, hanya inline di model hilir." },
            { question: "Apa itu ref() dan kenapa penting?", answer: "ref('model_name') membuat dependency antar model. dbt otomatis membangun DAG dari ref() calls. ref() juga menangani cross-database references dan memungkinkan dbt menentukan urutan eksekusi." },
            { question: "Bagaimana dbt handle data quality?", answer: "Dengan tests: (1) Generic tests: unique, not_null, accepted_values, relationships, (2) Singular tests: SQL query custom yang return rows yang gagal, (3) Packages: dbt_expectations, dbt_utils. Tests dijalankan setelah model build via dbt test atau dbt build." },
            { question: "Apa itu dbt Snapshot dan kapan digunakan?", answer: "Snapshot = SCD Type 2 implementation. dbt track perubahan row di source table dan menyimpan history (valid_from, valid_to). Digunakan saat perlu track perubahan dimensi: status order, harga produk, alamat customer." }
        ],
        realWorldExample: "Tim analytics engineering mengelola 200+ dbt models di Snowflake: (1) Staging layer: stg_* models clean raw data, (2) Intermediate: int_* models join dan aggregate, (3) Marts: fct_* dan dim_* models untuk BI, (4) CI: setiap PR auto-run dbt build di Snowflake CI schema, (5) Production: dbt Cloud scheduled run jam 5 pagi, tests alert ke Slack jika gagal, (6) Documentation auto-generated dan di-host di dbt Cloud.",
        bestPractices: [
            "Ikuti naming convention: stg_, int_, fct_, dim_",
            "Satu model = satu file SQL",
            "Test semua primary keys (unique + not_null)",
            "Gunakan incremental models untuk table >10M rows",
            "Document semua models dan columns di schema.yml",
            "Gunakan dbt packages (dbt_utils, dbt_expectations) — jangan reinvent",
            "Jangan hardcode schema/database — gunakan generate_schema_name macro"
        ],
        keyConcepts: [
            { term: "Model", explanation: "File SQL yang mendefinisikan satu transformation. Setiap model = satu table/view di warehouse." },
            { term: "ref()", explanation: "Function yang membuat dependency antar model. ref('stg_users') → dbt tahu harus build stg_users dulu." },
            { term: "Materialization", explanation: "Cara model di-persist di warehouse: table (rebuild), view (lazy), incremental (append/merge), ephemeral (CTE)." },
            { term: "Source", explanation: "Raw data yang masuk ke dbt. Didefinisikan di sources.yml. Bisa freshness-checked: 'warn after 12 hours'." },
            { term: "Macro", explanation: "Reusable Jinja function. Bisa untuk DRY code (pivot, union_all) atau override dbt behavior (generate_schema_name)." }
        ]
    },
    {
        id: "databricks",
        name: "Databricks",
        tagline: "The Data Intelligence Platform",
        description: "Databricks provides a unified platform for data engineering, data science, and analytics, built on the Lakehouse architecture (Delta Lake, Spark, MLflow).",
        category: "Cloud Platforms & Managed Services",
        slug: "databricks",
        icon: "Zap",
        color: "orange-500",
        website: "https://www.databricks.com/",
        features: ["Delta Lake Integration", "Unity Catalog", "MLFlow", "Serverless SQL"],
        useCases: ["Enterprise Data Lakehouse", "ML Lifecycle Management", "Real-time Data Engineering"],
        pros: ["Integrated experience", "High performance", "Auto-scaling"],
        cons: ["High cost", "Vendor lock-in", "Complex pricing"],
        alternatives: ["Snowflake", "Google BigQuery"],
        learningResources: [{ title: "Databricks Learning", url: "https://www.databricks.com/learn" }]
    },
    {
        id: "snowflake",
        name: "Snowflake",
        tagline: "The AI Data Cloud",
        description: "Snowflake is a fully-managed SaaS data platform that simplifies data warehousing, data lakes, and data engineering in the cloud.",
        category: "Cloud Platforms & Managed Services",
        slug: "snowflake",
        icon: "Snowflake",
        color: "blue-400",
        website: "https://www.snowflake.com/",
        features: ["Zero-Copy Cloning", "Time Travel", "Secure Sharing", "Snowpark"],
        useCases: ["Cloud Data Warehousing", "Data Sharing Marketplace", "Modern BI Analytics"],
        pros: ["Zero management", "True multi-cloud", "User friendly"],
        cons: ["Credit billing", "Proprietary format", "Storage costs"],
        alternatives: ["Google BigQuery", "Databricks", "Amazon Redshift"],
        learningResources: [{ title: "Snowflake University", url: "https://university.snowflake.com/" }]
    },
    {
        id: "google-bigquery",
        name: "Google BigQuery",
        tagline: "Serverless, Highly Scalable Data Warehouse",
        description: "BigQuery is a serverless SaaS data warehouse on Google Cloud Platform that enables super-fast SQL queries using the processing power of Google's infrastructure.",
        category: "Cloud Platforms & Managed Services",
        slug: "google-bigquery",
        icon: "Database",
        color: "blue-600",
        website: "https://cloud.google.com/bigquery",
        features: ["BigQuery ML", "Partitioning & Clustering", "Analytics Hub"],
        useCases: ["Petabyte-scale Analytics", "Marketing Data Hub", "ML on Tabular Data"],
        pros: ["No infrastructure", "Auto-scaling", "Generous free tier"],
        cons: ["Pricing can be unpredictable", "Limited procedural SQL"],
        alternatives: ["Snowflake", "Amazon Redshift", "Databricks"],
        learningResources: [{ title: "BigQuery Documentation", url: "https://cloud.google.com/bigquery/docs" }]
    },
    {
        id: "sources",
        name: "Data Sources",
        tagline: "Transactional & External Data",
        description: "The origin of all data entering the pipeline.",
        category: "Sources",
        slug: "sources",
        icon: "Database",
        color: "slate-400",
        features: ["PostgreSQL", "REST APIs", "SaaS Apps", "Log Files"],
        useCases: ["Business Transactions", "Partner Data"],
        pros: ["Source of truth"],
        cons: ["Diverse schemas"],
        alternatives: [],
        learningResources: []
    },
    {
        id: "consumption",
        name: "Data Consumption",
        tagline: "Unlocking Business Value",
        description: "The final layer where data is turned into insights.",
        category: "BI/Visualization",
        slug: "consumption",
        icon: "BarChart3",
        color: "green-500",
        features: ["Dashboards", "Notebooks", "Ad-hoc SQL"],
        useCases: ["Executive Reporting", "Data Science"],
        pros: ["Drives decision making"],
        cons: ["Requires clean data"],
        alternatives: [],
        learningResources: []
    },
    {
        id: "infrastructure",
        name: "Infrastructure Foundation",
        tagline: "The Bedrock of Data Operations — Docker, Kubernetes, and Terraform",
        description: "The computing, orchestration, and provisioning substrate that underpins every data pipeline. Docker containerizes applications for consistency, Kubernetes/K3s orchestrates containers at scale across clusters, and Terraform provisions all cloud resources as code. Without this layer, nothing else runs.",
        category: "Infrastructure",
        slug: "infrastructure",
        icon: "Ship",
        color: "blue-500",
        features: [
            "Docker Container Packaging",
            "Kubernetes / K3s Orchestration",
            "Terraform Infrastructure-as-Code",
            "Helm Charts for K8s Deployments",
            "Auto-scaling & Self-healing",
            "Namespace-based Environment Isolation",
            "CI/CD Pipeline Integration",
            "Prometheus + Grafana Monitoring"
        ],
        useCases: [
            "Cluster Management (EKS/GKE/AKS)",
            "Spark on Kubernetes",
            "Airflow KubernetesPodOperator",
            "Kafka via Strimzi Operator",
            "Resource Provisioning via Terraform",
            "Dev/Staging/Prod Environment Isolation"
        ],
        pros: ["Reproducibility", "Scalability", "Version-controlled Infrastructure", "Cloud-agnostic"],
        cons: ["Operational complexity", "Steep learning curve", "Requires dedicated platform team"],
        codeSnippet: `# Dockerfile for Spark Job
FROM apache/spark-py:3.5.0
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY src/ /opt/spark/work-dir/
ENTRYPOINT ["spark-submit", "--master", "k8s://...", "main.py"]

# Terraform for K8s Cluster
module "eks" {
  source       = "terraform-aws-modules/eks/aws"
  cluster_name = "data-platform-prod"
}`,
        alternatives: [],
        learningResources: [
            { title: "Kubernetes Docs", url: "https://kubernetes.io/docs/" },
            { title: "K3s Documentation", url: "https://docs.k3s.io/" },
            { title: "Docker Getting Started", url: "https://docs.docker.com/get-started/" },
            { title: "Terraform Learn", url: "https://developer.hashicorp.com/terraform/tutorials" }
        ]
    },
    {
        id: "great-expectations",
        name: "Great Expectations",
        tagline: "Data Quality Validation & Documentation Framework",
        description: "Great Expectations (GX) adalah framework Python open-source untuk validasi, dokumentasi, dan profiling data. GX memungkinkan kamu mendefinisikan 'expectations' (aturan) tentang data, lalu otomatis memvalidasi setiap batch data yang masuk. Jika data tidak sesuai expectations, pipeline bisa di-stop sebelum data buruk masuk ke warehouse.",
        category: "Data Quality",
        slug: "great-expectations",
        icon: "Shield",
        color: "yellow-500",
        website: "https://greatexpectations.io/",
        features: [
            "300+ Built-in Expectations",
            "Data Docs (auto-generated HTML reports)",
            "Checkpoint Validation (integrate ke pipeline)",
            "Profiling (auto-generate expectations dari data)",
            "Multi-backend (Pandas, Spark, SQL)",
            "Slack/Email/PagerDuty Alerts",
            "Store validation results di S3/GCS",
            "Custom Expectations support"
        ],
        useCases: [
            "Pipeline Data Quality Gates",
            "Source Data Validation",
            "Schema Drift Detection",
            "Regulatory Compliance Checks",
            "Data SLA Monitoring",
            "Data Contract Enforcement"
        ],
        pros: ["Comprehensive built-in expectations", "Beautiful HTML Data Docs", "Integrates with Airflow/Spark/dbt", "Open-source & extensible", "Supports batch & streaming validation"],
        cons: ["Learning curve for configuration", "YAML-heavy setup", "Can be slow on very large datasets", "GX Cloud pricing"],
        codeSnippet: `import great_expectations as gx\n\ncontext = gx.get_context()\n\n# Define expectations\nvalidator = context.sources.pandas_default.read_csv("orders.csv")\nvalidator.expect_column_values_to_not_be_null("order_id")\nvalidator.expect_column_values_to_be_between("amount", min_value=0, max_value=1000000)\nvalidator.expect_column_values_to_be_in_set("status", ["pending", "completed", "cancelled"])\nvalidator.expect_column_pair_values_a_to_be_greater_than_b("ship_date", "order_date")\n\n# Run validation\nresults = validator.validate()\nprint(f"Success: {results.success}")  # True/False`,
        alternatives: ["Soda Core", "dbt Tests", "Monte Carlo", "Deequ"],
        learningResources: [
            { title: "GX Documentation", url: "https://docs.greatexpectations.io/" },
            { title: "GX Gallery (Expectations)", url: "https://greatexpectations.io/expectations/" }
        ],
        architecture: "GX terdiri dari: (1) Data Context — konfigurasi utama project, (2) Data Sources — koneksi ke data (Pandas, Spark, SQL), (3) Expectations — aturan validasi individual, (4) Expectation Suites — kumpulan expectations untuk satu dataset, (5) Checkpoints — eksekusi validasi + actions (alert, store results), (6) Data Docs — HTML report hasil validasi. Alur: define expectations → run checkpoint → cek results → trigger action (pass/fail).",
        keyCommands: [
            { command: "great_expectations init", description: "Inisialisasi project GX baru" },
            { command: "great_expectations suite new", description: "Buat expectation suite baru" },
            { command: "great_expectations checkpoint run my_checkpoint", description: "Jalankan validasi checkpoint" },
            { command: "great_expectations docs build", description: "Generate HTML Data Docs" }
        ],
        interviewQuestions: [
            { question: "Apa perbedaan Great Expectations dengan dbt tests?", answer: "GX: validasi data DI LUAR warehouse, sebelum atau sesudah ingestion, 300+ expectations, rich HTML reports. dbt tests: validasi data DI DALAM warehouse setelah transformation, SQL-based, lebih simple tapi terbatas. Idealnya gunakan keduanya: GX sebelum load, dbt tests setelah transform." },
            { question: "Bagaimana GX cocok di data pipeline?", answer: "GX biasanya jadi 'quality gate': (1) Setelah ingestion — validasi raw data sebelum masuk warehouse, (2) Setelah transformation — validasi hasil dbt models, (3) Sebelum serving — pastikan data siap untuk dashboard. Jika gagal, pipeline berhenti dan alert dikirim." }
        ],
        realWorldExample: "Fintech: setiap batch transaksi harian divalidasi GX sebelum masuk Snowflake. Expectations: amount > 0, no null customer_id, status di set yang valid, tidak ada duplikasi transaction_id. Jika GX fail, Airflow task gagal dan alert Slack dikirim. Data Docs di-host di S3 sebagai audit trail untuk compliance.",
        bestPractices: [
            "Mulai dengan auto-profiling lalu refine expectations",
            "Gunakan Checkpoints di Airflow DAG sebagai quality gate",
            "Store validation results di persistent store (S3/GCS) untuk audit",
            "Set up alerts (Slack/email) untuk validation failures",
            "Separate expectations untuk raw data vs transformed data"
        ],
        keyConcepts: [
            { term: "Expectation", explanation: "Satu aturan validasi. Contoh: expect_column_values_to_not_be_null('email'). Ada 300+ built-in." },
            { term: "Expectation Suite", explanation: "Kumpulan expectations untuk satu dataset. Misal: 'orders_suite' berisi 20 expectations untuk table orders." },
            { term: "Checkpoint", explanation: "Eksekusi validasi yang menjalankan suite terhadap data + actions (alert, store). Bisa di-schedule via Airflow." },
            { term: "Data Docs", explanation: "Auto-generated HTML report yang menampilkan hasil validasi, statistics, dan history. Bisa di-host di S3 untuk tim." }
        ]
    },
    {
        id: "apache-flink",
        name: "Apache Flink",
        tagline: "Stateful Stream Processing at Any Scale",
        description: "Apache Flink adalah framework open-source untuk stream processing dan batch processing terdistribusi. Berbeda dengan Spark yang 'streaming via micro-batch', Flink adalah TRUE streaming engine — memproses events satu per satu (event-at-a-time) dengan latency milidetik. Flink unggul di use case yang membutuhkan state management, event-time processing, dan exactly-once guarantees.",
        category: "Processing",
        slug: "apache-flink",
        icon: "Zap",
        color: "pink-500",
        website: "https://flink.apache.org/",
        features: [
            "True Stream Processing (event-at-a-time)",
            "Stateful Processing with checkpointing",
            "Event-time & Watermark support",
            "Exactly-once Semantics",
            "Flink SQL for streaming queries",
            "Complex Event Processing (CEP)",
            "Savepoints for versioned state",
            "Kubernetes native deployment"
        ],
        useCases: [
            "Real-time Analytics & Dashboards",
            "Fraud Detection in Milliseconds",
            "IoT Sensor Data Processing",
            "Real-time Recommendations",
            "CDC Stream Processing",
            "Real-time ETL to Data Lake"
        ],
        pros: ["True streaming (not micro-batch)", "Powerful state management", "Event-time processing built-in", "Exactly-once guarantees", "Lower latency than Spark Streaming"],
        cons: ["Smaller community than Spark", "More complex to debug", "State management requires understanding", "Fewer ML/analytics libraries"],
        codeSnippet: `// Flink SQL - Real-time aggregation\nCREATE TABLE orders (\n    order_id BIGINT,\n    amount DECIMAL(10,2),\n    order_time TIMESTAMP(3),\n    WATERMARK FOR order_time AS order_time - INTERVAL '5' SECOND\n) WITH ('connector' = 'kafka', 'topic' = 'orders');\n\nSELECT\n    TUMBLE_START(order_time, INTERVAL '1' MINUTE) AS window_start,\n    COUNT(*) AS order_count,\n    SUM(amount) AS total_amount\nFROM orders\nGROUP BY TUMBLE(order_time, INTERVAL '1' MINUTE);`,
        alternatives: ["Apache Spark Streaming", "Kafka Streams", "Apache Beam"],
        learningResources: [
            { title: "Flink Documentation", url: "https://nightlies.apache.org/flink/flink-docs-stable/" },
            { title: "Flink Training", url: "https://nightlies.apache.org/flink/flink-docs-stable/docs/learn-flink/overview/" }
        ],
        architecture: "Flink cluster terdiri dari JobManager (master) dan TaskManagers (workers). JobManager menerima job, membuat execution graph, dan mendistribusikan tasks ke TaskManagers. State disimpan di embedded RocksDB dan di-checkpoint ke durable storage (S3/HDFS) secara periodik. Jika task gagal, Flink restore dari checkpoint terakhir — ini memungkinkan exactly-once processing. Flink memproses data dalam streaming dataflow graph (DAG) di mana setiap operator bisa stateful.",
        keyCommands: [
            { command: "flink run -d job.jar", description: "Submit job ke cluster (detached mode)" },
            { command: "flink list", description: "Lihat semua running jobs" },
            { command: "flink savepoint <jobId>", description: "Buat savepoint untuk versioned state" },
            { command: "flink cancel <jobId>", description: "Cancel running job" }
        ],
        interviewQuestions: [
            { question: "Apa perbedaan Flink vs Spark Streaming?", answer: "Flink: true event-at-a-time streaming, native state management, event-time processing built-in, lower latency (ms). Spark Streaming: micro-batch (detik), lebih mature ecosystem, lebih banyak library (ML, Graph), comunity lebih besar. Flink > Spark untuk use case yang butuh low latency dan complex event processing." },
            { question: "Apa itu Watermark di Flink?", answer: "Watermark = sinyal bahwa semua events sampai timestamp tertentu sudah sampai. Digunakan untuk handle out-of-order events. Contoh: watermark = event_time - 5 seconds artinya Flink mentolerir keterlambatan 5 detik. Events yang datang setelah watermark = 'late events' (bisa di-drop atau side-output)." },
            { question: "Bagaimana Flink menjamin exactly-once?", answer: "Melalui checkpointing: (1) Flink secara periodik snapshot state semua operators ke durable storage, (2) Jika failure, restore dari checkpoint terakhir, (3) Dengan sinks yang support (Kafka, Iceberg), end-to-end exactly-once tercapai via 2-phase commit." }
        ],
        realWorldExample: "Ride-hailing fraud detection: Flink membaca event stream dari Kafka (requests, rides, payments). Stateful processor menyimpan user behavior window (5 menit terakhir). CEP pattern matching: jika user request >10x dalam 1 menit dari lokasi berbeda, flag sebagai fraud. Alert real-time ke fraud team dalam <100ms.",
        bestPractices: [
            "Gunakan event-time bukan processing-time untuk windowing",
            "Set checkpoint interval sesuai trade-off latency vs durability",
            "Gunakan RocksDB state backend untuk state besar (>GB)",
            "Monitor backpressure — indicator bottleneck di pipeline",
            "Gunakan savepoints sebelum upgrade job",
            "Handle late data dengan side outputs, jangan drop silently"
        ],
        keyConcepts: [
            { term: "Event Time vs Processing Time", explanation: "Event time: kapan event terjadi (di-embed di data). Processing time: kapan event diproses. Selalu gunakan event time untuk akurasi." },
            { term: "Watermark", explanation: "Mekanisme untuk track progress event time. Menentukan kapan window bisa di-close meskipun ada late events." },
            { term: "Checkpoint", explanation: "Periodic snapshot of state ke durable storage. Memungkinkan exactly-once recovery saat failure." },
            { term: "Savepoint", explanation: "User-triggered snapshot. Digunakan untuk upgrade job, rescale, atau migrasi. Bisa di-restore ke cluster berbeda." }
        ]
    },
    {
        id: "airbyte",
        name: "Airbyte",
        tagline: "Open-Source Data Integration Platform (EL in ELT)",
        description: "Airbyte adalah platform open-source untuk data integration (Extract & Load). Ia menyediakan 300+ pre-built connectors untuk memindahkan data dari berbagai sumber (databases, APIs, SaaS apps) ke destinations (warehouses, lakes) tanpa menulis kode. Airbyte menangani EL di ELT — biarkan dbt handle Transformation setelah data masuk warehouse.",
        category: "Ingestion/Streaming",
        slug: "airbyte",
        icon: "ArrowLeftRight",
        color: "violet-500",
        website: "https://airbyte.com/",
        features: [
            "300+ Pre-built Connectors",
            "CDC Support (Change Data Capture)",
            "Incremental Sync (upsert)",
            "Full Refresh & Append modes",
            "Schema Detection & Normalization",
            "dbt Integration for post-load transforms",
            "Self-hosted or Airbyte Cloud",
            "Connector Builder (low-code custom connectors)"
        ],
        useCases: [
            "Database Replication (Postgres → Snowflake)",
            "SaaS Data Sync (Stripe, HubSpot, Salesforce)",
            "API Data Ingestion",
            "Data Lake Loading (S3, GCS)",
            "Cross-cloud Data Movement",
            "Replace Fivetran (open-source alternative)"
        ],
        pros: ["Open-source & self-hostable", "300+ connectors growing fast", "CDC support for databases", "No vendor lock-in", "Connector Builder for custom sources"],
        cons: ["Self-hosted needs maintenance", "Some connectors are community-quality", "Resource intensive (Docker-based)", "Airbyte Cloud can be pricey at scale"],
        codeSnippet: `# Airbyte Terraform Provider\nresource "airbyte_source_postgres" "my_db" {\n  name = "production-postgres"\n  configuration = {\n    host     = "db.example.com"\n    port     = 5432\n    database = "app_db"\n    replication_method = {\n      method = "CDC"\n      replication_slot = "airbyte_slot"\n      publication = "airbyte_pub"\n    }\n  }\n}\n\nresource "airbyte_connection" "pg_to_snowflake" {\n  source_id      = airbyte_source_postgres.my_db.source_id\n  destination_id = airbyte_destination_snowflake.warehouse.destination_id\n  schedule       = { schedule_type = "cron", cron_expression = "0 2 * * *" }\n}`,
        alternatives: ["Fivetran", "Stitch", "Meltano", "Singer"],
        learningResources: [
            { title: "Airbyte Docs", url: "https://docs.airbyte.com/" },
            { title: "Airbyte Quickstart", url: "https://docs.airbyte.com/quickstart" },
            { title: "Connector Catalog", url: "https://docs.airbyte.com/integrations/" }
        ],
        architecture: "Airbyte menggunakan arsitektur container-based: (1) Webapp — UI untuk konfigurasi, (2) Server — API & orchestration, (3) Scheduler — menjadwalkan sync jobs, (4) Workers — menjalankan sync di Docker containers, (5) Database — menyimpan konfigurasi & state. Setiap sync menjalankan Source container (read data) dan Destination container (write data) yang berkomunikasi via Airbyte Protocol (JSON messages). CDC menggunakan Debezium di belakang layar.",
        interviewQuestions: [
            { question: "Apa perbedaan Airbyte vs Fivetran?", answer: "Airbyte: open-source, self-hostable, 300+ connectors, community-driven, lebih murah. Fivetran: fully-managed SaaS, enterprise-grade reliability, 400+ connectors, lebih polished, lebih mahal. Pilih Airbyte jika butuh control & cost-saving, Fivetran jika butuh zero-ops reliability." },
            { question: "Apa perbedaan Full Refresh vs Incremental sync?", answer: "Full Refresh: baca SEMUA data setiap sync (simple tapi lambat & mahal). Incremental: hanya baca data baru/berubah sejak sync terakhir (menggunakan cursor column atau CDC). CDC paling efisien karena membaca WAL database." }
        ],
        realWorldExample: "Startup SaaS menggunakan Airbyte self-hosted untuk sync 15+ data sources: PostgreSQL (CDC), Stripe API, HubSpot, Google Analytics, ke Snowflake. Incremental sync setiap 6 jam. dbt transform setelah load. Total cost: $0 (self-hosted di existing K8s cluster) vs $2000+/bulan jika pakai Fivetran.",
        bestPractices: [
            "Gunakan CDC (bukan cursor-based) untuk database sources — lebih akurat",
            "Set up alerting untuk sync failures",
            "Monitor resource usage — Airbyte workers bisa memory-intensive",
            "Normalize data selectively — tidak semua table perlu normalization",
            "Gunakan Airbyte Terraform provider untuk Infrastructure-as-Code"
        ],
        keyConcepts: [
            { term: "Source / Destination", explanation: "Source: tempat asal data (database, API). Destination: tempat tujuan (warehouse, lake). Connection = pasangan source-destination." },
            { term: "Sync Mode", explanation: "Full Refresh (baca semua), Incremental Append (data baru saja), Incremental Dedup (upsert berdasarkan primary key)." },
            { term: "CDC (Change Data Capture)", explanation: "Membaca perubahan dari database WAL (Write-Ahead Log). Lebih efisien dari cursor-based karena menangkap INSERT, UPDATE, DELETE." },
            { term: "Airbyte Protocol", explanation: "Format standar komunikasi source-destination: AirbyteMessage (RECORD, STATE, LOG). Semua connectors implement protocol ini." }
        ]
    }
];
