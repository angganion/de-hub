import { Tool } from "@/types";

export const TOOLS: Tool[] = [
    {
        id: "apache-airflow",
        name: "Apache Airflow",
        tagline: "The Modern Way to Orchestrate Data Pipelines",
        description: "Apache Airflow is an open-source platform for developing, scheduling, and monitoring batch-oriented workflows. It uses Directed Acyclic Graphs (DAGs) defined in Python code.",
        category: "Orchestration",
        slug: "apache-airflow",
        icon: "Wind",
        color: "red-500",
        website: "https://airflow.apache.org/",
        features: [
            "Pure Python DAGs",
            "Robust Scheduling",
            "Rich UI for monitoring",
            "Extensible with Providers (AWS, GCP, etc.)",
            "Dynamic Pipeline Generation"
        ],
        useCases: [
            "ETL/ELT Orchestration",
            "Machine Learning Workflows",
            "Infrastructure Management",
            "Data Quality Auditing"
        ],
        pros: ["Extremely flexible", "Large community", "Infrastructure-as-Code"],
        cons: ["Steep learning curve", "Resource intensive", "Python-only"],
        codeSnippet: `from airflow import DAG
from airflow.operators.python import PythonOperator
from datetime import datetime

with DAG('my_pipeline', start_date=datetime(2024, 1, 1)) as dag:
    task_1 = PythonOperator(task_id='process', python_callable=my_func)`,
        alternatives: ["Prefect", "Dagster", "Mage"],
        learningResources: [
            { title: "Official Docs", url: "https://airflow.apache.org/docs/" },
            { title: "Astronomer Academy", url: "https://www.astronomer.io/academy/" }
        ]
    },
    {
        id: "apache-kafka",
        name: "Apache Kafka",
        tagline: "Event Streaming Platform for Real-time Data",
        description: "Kafka is a distributed event store and stream-processing platform. It's used for high-performance data pipelines, streaming analytics, and data integration.",
        category: "Ingestion/Streaming",
        slug: "apache-kafka",
        icon: "MessageSquare",
        color: "purple-500",
        website: "https://kafka.apache.org/",
        features: [
            "High Throughput",
            "Scalability & Fault Tolerance",
            "Permanent Storage",
            "Stream Processing (Kafka Streams)",
            "Connect API for Integrations"
        ],
        useCases: [
            "Real-time Data Ingestion",
            "Log Aggregation",
            "Event Sourcing",
            "Message Broker"
        ],
        pros: ["High durability", "Massive scale", "Ecosystem support"],
        cons: ["Complex to manage", "Infrastructure heavy", "Zookeeper dependency (legacy)"],
        codeSnippet: `Properties props = new Properties();
props.put("bootstrap.servers", "localhost:9092");
props.put("key.serializer", "org.apache...StringSerializer");
Producer<String, String> producer = new KafkaProducer<>(props);`,
        alternatives: ["Redpanda", "Pulsar", "RabbitMQ"],
        learningResources: [
            { title: "Kafka Quickstart", url: "https://kafka.apache.org/quickstart" },
            { title: "Confluent Cloud Docs", url: "https://docs.confluent.io/" }
        ]
    },
    {
        id: "apache-spark",
        name: "Apache Spark",
        tagline: "Unified Analytics Engine for Large-scale Data Processing",
        description: "Spark is a multi-language engine for executing data engineering, data science, and machine learning on single-node machines or clusters.",
        category: "Processing",
        slug: "apache-spark",
        icon: "Zap",
        color: "orange-500",
        website: "https://spark.apache.org/",
        features: [
            "Distributed Computing",
            "Spark SQL & DataFrames",
            "Structured Streaming",
            "Machine Learning (MLlib)",
            "Graph Processing"
        ],
        useCases: [
            "Large-scale ETL",
            "Real-time Stream Processing",
            "Data Exploratory Analysis",
            "ML Model Training"
        ],
        pros: ["Fast (Memory-heavy)", "Universal APIs", "Cluster-aware"],
        cons: ["Memory intensive", "Configuration complexity", "Overkill for small data"],
        codeSnippet: `df = spark.read.json("data.json")
df.groupBy("category").count().show()`,
        alternatives: ["Apache Flink", "Trino", "Dask"],
        learningResources: [
            { title: "Spark Documentation", url: "https://spark.apache.org/docs/latest/" },
            { title: "Databricks Academy", url: "https://www.databricks.com/learn" }
        ]
    },
    {
        id: "apache-iceberg",
        name: "Apache Iceberg",
        tagline: "Open Table Format for Huge Analytic Datasets",
        description: "Iceberg is a high-performance format for huge analytic tables. It brings reliability and simplicity to big data, while making it possible for engines to work with the same tables safely.",
        category: "Storage/Table Format",
        slug: "apache-iceberg",
        icon: "Snowflake",
        color: "cyan-500",
        website: "https://iceberg.apache.org/",
        features: [
            "ACID Transactions",
            "Schema Evolution",
            "Partition Evolution",
            "Time Travel & Rollback",
            "Data Compaction"
        ],
        useCases: [
            "Modern Data Lakehouse",
            "Data Warehousing on Object Storage",
            "Large-scale Multi-engine Analytics"
        ],
        pros: ["Engine agnostic", "Avoids file listing", "Clean schema updates"],
        cons: ["Metadata management overhead", "Newer ecosystem"],
        codeSnippet: `CREATE TABLE catalogs.db.table (id bigint, data string) USING iceberg;`,
        alternatives: ["Delta Lake", "Apache Hudi"],
        learningResources: [
            { title: "Iceberg Docs", url: "https://iceberg.apache.org/docs/latest/" },
            { title: "Tabular Blog", url: "https://tabular.io/blog/" }
        ]
    },
    {
        id: "dbt",
        name: "dbt (data build tool)",
        tagline: "Transform Data in Your Warehouse Using SQL",
        description: "dbt is a development framework that combines modular SQL with software engineering best practices like testing and version control.",
        category: "Transformation",
        slug: "dbt",
        icon: "Box",
        color: "orange-600",
        website: "https://www.getdbt.com/",
        features: [
            "SQL-only transformations",
            "Automated Documentation",
            "Data Testing",
            "Version Control Integrations",
            "Modular Code (Macros)"
        ],
        useCases: [
            "Analytics Engineering",
            "Data Modeling",
            "Data Quality Auditing",
            "Building Star Schemas"
        ],
        pros: ["SQL familiarity", "Built-in documentation", "Testing built-in"],
        cons: ["Warehouse dependent", "Limited to T in ELT"],
        codeSnippet: `{{ config(materialized='table') }}
SELECT * FROM {{ ref('stg_users') }} WHERE is_active = true`,
        alternatives: ["Dataform", "SQLMesh"],
        learningResources: [
            { title: "dbt Learn", url: "https://learn.getdbt.com/" },
            { title: "dbt Documentation", url: "https://docs.getdbt.com/" }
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
        tagline: "The Bedrock of Data Operations",
        description: "The computing and orchestration substrate.",
        category: "Infrastructure",
        slug: "infrastructure",
        icon: "Ship",
        color: "blue-500",
        features: ["Kubernetes", "Docker", "Terraform"],
        useCases: ["Cluster Management", "Resource Provisioning"],
        pros: ["Stability", "Scalability"],
        cons: ["Operational complexity"],
        alternatives: [],
        learningResources: []
    }
];
