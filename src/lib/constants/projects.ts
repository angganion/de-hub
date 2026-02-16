export type ProjectLevel = "Beginner" | "Intermediate" | "Advanced";
export type ProjectCategory = "Batch ETL" | "Streaming" | "Lakehouse" | "Data Quality" | "ML Pipeline" | "Cloud-Native";

export interface ProjectIdea {
    id: string;
    title: string;
    level: ProjectLevel;
    category: ProjectCategory;
    description: string;
    businessContext: string;
    techStack: string[];
    steps: string[];
    deliverables: string[];
    skillsDemonstrated: string[];
    estimatedTime: string;
}

export const PROJECT_IDEAS: ProjectIdea[] = [
    // BEGINNER
    {
        id: "csv-etl",
        title: "CSV → PostgreSQL ETL Pipeline",
        level: "Beginner",
        category: "Batch ETL",
        description: "Build a Python script that extracts data from CSV files, transforms it (cleaning, type casting, deduplication), and loads it into a PostgreSQL database. Add scheduling with cron.",
        businessContext: "Many companies still receive data via CSV exports from vendors or internal systems. This is the simplest form of data pipeline.",
        techStack: ["Python", "Pandas", "PostgreSQL", "Docker Compose", "cron"],
        steps: [
            "Set up PostgreSQL with Docker Compose",
            "Create target schema and tables",
            "Write Python extraction script (read CSV, handle encoding)",
            "Implement transformations (clean nulls, cast types, deduplicate)",
            "Load into PostgreSQL with upsert logic (INSERT ON CONFLICT)",
            "Add error handling and logging",
            "Schedule with cron or systemd timer",
            "Write basic tests for transformation functions"
        ],
        deliverables: [
            "Working ETL script with CLI arguments",
            "Docker Compose setup for local development",
            "README with architecture diagram",
            "Unit tests for transformation logic"
        ],
        skillsDemonstrated: ["Python scripting", "SQL DDL/DML", "Data cleaning", "Docker basics", "Error handling"],
        estimatedTime: "1-2 weeks"
    },
    {
        id: "api-dashboard",
        title: "API-to-Dashboard Data Pipeline",
        level: "Beginner",
        category: "Batch ETL",
        description: "Build a pipeline that extracts data from a public REST API (e.g., weather, stock prices, GitHub), stores it in a database, and visualizes it with a simple dashboard.",
        businessContext: "Companies routinely ingest data from third-party APIs. Handling pagination, rate limits, and incremental loads are essential skills.",
        techStack: ["Python", "Requests", "SQLite/PostgreSQL", "Metabase/Streamlit", "GitHub Actions"],
        steps: [
            "Choose a public API (OpenWeather, Alpha Vantage, GitHub API)",
            "Implement extraction with rate limiting and pagination",
            "Design incremental load strategy (track last-fetched timestamp)",
            "Write data to SQLite or PostgreSQL",
            "Build a simple dashboard with Streamlit or Metabase",
            "Schedule daily runs with GitHub Actions"
        ],
        deliverables: [
            "ETL pipeline with incremental loading",
            "Interactive dashboard with key metrics",
            "Documentation of API handling (auth, rate limits, pagination)",
            "GitHub Actions workflow for scheduling"
        ],
        skillsDemonstrated: ["API integration", "Incremental loading", "Data visualization", "CI/CD basics"],
        estimatedTime: "1-2 weeks"
    },
    {
        id: "dbt-starter",
        title: "dbt Analytics Project",
        level: "Beginner",
        category: "Batch ETL",
        description: "Set up a dbt project with staging, intermediate, and marts layers. Use dbt tests, documentation, and sources. Target DuckDB or PostgreSQL.",
        businessContext: "dbt is the standard for SQL-based transformation. Understanding its layered architecture and testing framework is essential.",
        techStack: ["dbt Core", "DuckDB/PostgreSQL", "YAML", "Jinja SQL", "Git"],
        steps: [
            "Initialize dbt project with `dbt init`",
            "Configure connection to DuckDB or PostgreSQL",
            "Create source definitions for raw data tables",
            "Build staging models (1:1 mapping, renaming, type casting)",
            "Build intermediate models (joins, business logic)",
            "Build mart models (final analytics tables)",
            "Add dbt tests (not_null, unique, accepted_values, relationships)",
            "Generate and review documentation with `dbt docs generate`"
        ],
        deliverables: [
            "Complete dbt project with 3-layer architecture",
            "10+ tests covering data quality",
            "Generated documentation site",
            "Git history showing iterative development"
        ],
        skillsDemonstrated: ["dbt", "SQL modeling", "Data testing", "Documentation", "Version control"],
        estimatedTime: "1-2 weeks"
    },

    // INTERMEDIATE
    {
        id: "streaming-sentiment",
        title: "Real-Time Social Media Sentiment Pipeline",
        level: "Intermediate",
        category: "Streaming",
        description: "Build a streaming pipeline that consumes social media posts (Reddit/Twitter API or simulated), analyzes sentiment in real-time, and visualizes trends on a live dashboard.",
        businessContext: "Brand monitoring, political analysis, and market sentiment tracking all rely on real-time NLP processing of social data.",
        techStack: ["Apache Kafka", "Python", "Spark Structured Streaming / Flink", "PostgreSQL/TimescaleDB", "Grafana"],
        steps: [
            "Set up Kafka cluster with Docker Compose",
            "Build a producer that streams posts to Kafka topic",
            "Implement Spark Structured Streaming consumer",
            "Add sentiment analysis (TextBlob or pre-trained model)",
            "Aggregate sentiment by topic/time window (5-min tumbling)",
            "Write aggregated results to TimescaleDB",
            "Build Grafana dashboard with real-time refresh",
            "Add error handling and dead-letter queue for failed messages"
        ],
        deliverables: [
            "End-to-end streaming pipeline",
            "Real-time Grafana dashboard",
            "Architecture diagram",
            "Performance benchmarks (events/second)"
        ],
        skillsDemonstrated: ["Kafka", "Spark Streaming", "Windowing", "Real-time analytics", "Docker Compose"],
        estimatedTime: "2-3 weeks"
    },
    {
        id: "airflow-warehouse",
        title: "Orchestrated Data Warehouse Pipeline",
        level: "Intermediate",
        category: "Batch ETL",
        description: "Build a production-grade batch pipeline orchestrated by Airflow: extract from multiple sources, load into a data warehouse, transform with dbt, and add data quality checks.",
        businessContext: "This is the bread-and-butter of data engineering. An orchestrated ELT pipeline with quality gates is what most DE teams build and maintain.",
        techStack: ["Apache Airflow", "dbt", "PostgreSQL/DuckDB", "Great Expectations", "Docker"],
        steps: [
            "Set up Airflow with Docker Compose (official docker-compose.yaml)",
            "Create extraction DAG: pull from API + CSV + database source",
            "Load raw data into staging schema (EL phase)",
            "Integrate dbt for transformation (dbt run via BashOperator)",
            "Add Great Expectations data quality checks between stages",
            "Implement alerting on failures (Slack/email notifications)",
            "Add idempotency: make DAG re-runnable without duplicates",
            "Write DAG integrity tests"
        ],
        deliverables: [
            "3-source ELT pipeline orchestrated by Airflow",
            "dbt transformation layer with tests",
            "Data quality checks with Great Expectations",
            "Alert notifications on failures",
            "Documentation and architecture diagram"
        ],
        skillsDemonstrated: ["Airflow", "dbt", "Data quality", "ELT pattern", "Idempotency", "DevOps"],
        estimatedTime: "3-4 weeks"
    },
    {
        id: "cdc-project",
        title: "Change Data Capture with Debezium",
        level: "Intermediate",
        category: "Streaming",
        description: "Set up CDC from a MySQL/PostgreSQL database to a downstream analytics store using Debezium + Kafka. Handle schema changes and implement exactly-once delivery.",
        businessContext: "CDC eliminates the need for full table scans. It's the foundation of real-time data warehousing and is increasingly standard in modern data platforms.",
        techStack: ["Debezium", "Apache Kafka", "Kafka Connect", "MySQL/PostgreSQL", "DuckDB/Iceberg"],
        steps: [
            "Set up source database with sample app generating changes",
            "Deploy Debezium connector via Kafka Connect",
            "Monitor CDC events in Kafka topic (use kcat/kafkacat)",
            "Build consumer that applies changes to analytics store",
            "Implement exactly-once: use upsert/merge in target",
            "Test schema evolution: add column, change type",
            "Monitor: track replication lag and consumer offset",
            "Document failure scenarios and recovery procedures"
        ],
        deliverables: [
            "Working CDC pipeline with Debezium",
            "Handles INSERT, UPDATE, DELETE events",
            "Schema evolution handled gracefully",
            "Monitoring dashboard for replication lag",
            "Failure recovery documentation"
        ],
        skillsDemonstrated: ["CDC", "Debezium", "Kafka", "Schema evolution", "Exactly-once semantics"],
        estimatedTime: "2-3 weeks"
    },

    // ADVANCED
    {
        id: "lakehouse-project",
        title: "Full Lakehouse on AWS with Iceberg",
        level: "Advanced",
        category: "Lakehouse",
        description: "Build a complete lakehouse architecture: ingest from multiple sources into S3, organize with Apache Iceberg, transform with Spark + dbt, add data quality gates, and serve via Trino.",
        businessContext: "The lakehouse is the 2026 default architecture. This project demonstrates end-to-end mastery of modern data platform design.",
        techStack: ["Apache Iceberg", "Apache Spark", "dbt", "Trino", "AWS S3", "Airflow", "Great Expectations"],
        steps: [
            "Set up S3 buckets for bronze/silver/gold layers",
            "Configure Iceberg catalog (Glue Catalog or Nessie)",
            "Ingest raw data to bronze layer (Spark, various formats)",
            "Transform bronze → silver with Spark (cleaning, dedup, schema enforcement)",
            "Transform silver → gold with dbt-trino (business logic, metrics)",
            "Add data quality checks at each layer boundary",
            "Implement partition evolution and table maintenance (compaction, expiry)",
            "Query gold layer via Trino for ad-hoc analytics",
            "Orchestrate with Airflow, monitor with data quality dashboards",
            "Document the entire architecture and operational procedures"
        ],
        deliverables: [
            "3-layer lakehouse architecture (bronze/silver/gold)",
            "Iceberg tables with time travel and partition evolution",
            "dbt project for gold-layer transformations",
            "Data quality framework at layer boundaries",
            "Architecture documentation and cost analysis"
        ],
        skillsDemonstrated: ["Iceberg", "Lakehouse architecture", "Spark", "dbt", "Trino", "AWS", "Data governance"],
        estimatedTime: "4-6 weeks"
    },
    {
        id: "streaming-anomaly",
        title: "Real-Time Anomaly Detection System",
        level: "Advanced",
        category: "Streaming",
        description: "Build a streaming system that detects anomalies in real-time from a simulated IoT/financial data stream, using statistical methods and ML models, with automated alerting.",
        businessContext: "Real-time anomaly detection is critical for fraud prevention, infrastructure monitoring, and IoT systems. It combines streaming, ML, and operational excellence.",
        techStack: ["Apache Kafka", "Apache Flink", "Python ML (scikit-learn/PyTorch)", "Redis", "Grafana", "PagerDuty/Slack"],
        steps: [
            "Build a data generator simulating normal + anomalous events",
            "Set up Kafka for event ingestion",
            "Implement Flink streaming job with sliding windows",
            "Add statistical anomaly detection (Z-score, IQR on windowed stats)",
            "Train an ML model offline, deploy for inline inference in Flink",
            "Store real-time metrics in Redis for dashboard",
            "Build Grafana dashboard with anomaly visualization",
            "Implement PagerDuty/Slack alerting for detected anomalies",
            "Add feedback loop: false positive marking → model retraining"
        ],
        deliverables: [
            "End-to-end streaming anomaly detection pipeline",
            "Statistical + ML-based detection comparison",
            "Real-time monitoring dashboard",
            "Alert integration with runbook",
            "Performance analysis (detection latency, false positive rate)"
        ],
        skillsDemonstrated: ["Flink", "Kafka", "ML integration", "Real-time systems", "Monitoring", "Alerting"],
        estimatedTime: "4-6 weeks"
    },
    {
        id: "data-mesh",
        title: "Data Mesh Implementation",
        level: "Advanced",
        category: "Cloud-Native",
        description: "Implement a Data Mesh architecture with 3 domains, each owning their data products. Includes a self-serve data platform, data contracts, and federated governance.",
        businessContext: "Data Mesh is the organizational architecture for large companies scaling data beyond a central team. This project demonstrates platform thinking at scale.",
        techStack: ["Kubernetes", "Terraform", "Apache Iceberg", "DataHub/Unity Catalog", "dbt", "Great Expectations"],
        steps: [
            "Design 3 domain schemas (e.g., Orders, Customers, Inventory)",
            "Build self-serve infrastructure templates (Terraform modules)",
            "Implement data contracts in YAML for each domain's data products",
            "Set up DataHub for dataset discovery and lineage",
            "Build domain-level dbt projects with cross-domain dependencies",
            "Implement automated data quality validation per contract",
            "Add federated governance: global standards, domain autonomy",
            "Create onboarding pipeline: new domain → production in 1 day"
        ],
        deliverables: [
            "3-domain Data Mesh with data products",
            "Self-serve infrastructure templates",
            "Data contracts with automated validation",
            "Data discovery portal (DataHub)",
            "Architecture decision records (ADRs)"
        ],
        skillsDemonstrated: ["Data Mesh", "Platform engineering", "Data contracts", "Governance", "Terraform", "Organizational design"],
        estimatedTime: "6-8 weeks"
    },
    {
        id: "data-quality-framework",
        title: "Data Quality Framework with Observability",
        level: "Intermediate",
        category: "Data Quality",
        description: "Build a reusable data quality framework that monitors freshness, volume, schema, and distribution across multiple tables, with automated alerting and historical trend tracking.",
        businessContext: "Data quality is the #1 concern for data teams. A proactive quality framework catches issues before they affect downstream consumers.",
        techStack: ["Great Expectations / Soda", "dbt tests", "Airflow", "Prometheus", "Grafana", "Slack"],
        steps: [
            "Define quality dimensions: freshness, volume, schema, distribution, uniqueness",
            "Implement checks using Great Expectations or Soda for 10+ tables",
            "Integrate checks into Airflow DAGs (run after each pipeline)",
            "Store quality metrics in Prometheus time-series DB",
            "Build Grafana dashboard showing quality trends over time",
            "Add anomaly detection on quality metrics (volume spike/drop)",
            "Implement Slack alerts with severity levels",
            "Create runbooks for common quality failures"
        ],
        deliverables: [
            "Reusable data quality check library",
            "Quality monitoring dashboard",
            "Automated alerting with severity levels",
            "Runbook documentation",
            "Historical quality trend analysis"
        ],
        skillsDemonstrated: ["Data quality", "Great Expectations", "Monitoring", "Observability", "Automation"],
        estimatedTime: "2-3 weeks"
    },
    {
        id: "rag-pipeline",
        title: "RAG Pipeline for Knowledge Base",
        level: "Advanced",
        category: "ML Pipeline",
        description: "Build a Retrieval-Augmented Generation pipeline that ingests documents, generates vector embeddings, stores them in a vector database, and serves a chatbot with semantic search.",
        businessContext: "RAG is the dominant pattern for grounding LLMs in enterprise data. Building this pipeline is increasingly expected of modern data/ML platform engineers.",
        techStack: ["Python", "LangChain/LlamaIndex", "OpenAI/Ollama", "Pinecone/Weaviate/pgvector", "FastAPI", "Airflow"],
        steps: [
            "Set up document ingestion pipeline (PDFs, Markdown, web pages)",
            "Implement chunking strategy (recursive, by heading, sliding window)",
            "Generate embeddings using OpenAI API or local model (Ollama)",
            "Store in vector database (Pinecone, Weaviate, or pgvector)",
            "Build retrieval API: semantic search with similarity scoring",
            "Implement RAG chain: retrieve context → prompt LLM → generate answer",
            "Add evaluation: relevance scoring, hallucination detection",
            "Build simple chat interface with FastAPI + React",
            "Orchestrate document refresh with Airflow"
        ],
        deliverables: [
            "Document ingestion + embedding pipeline",
            "Vector search API",
            "RAG chatbot with source citations",
            "Evaluation metrics dashboard",
            "Architecture documentation"
        ],
        skillsDemonstrated: ["RAG", "Vector databases", "LLM integration", "Embeddings", "API design", "Chunking strategies"],
        estimatedTime: "3-4 weeks"
    }
];
