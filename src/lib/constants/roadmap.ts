import { RoadmapPhase } from "@/types";

export const ROADMAP: RoadmapPhase[] = [
    {
        title: "Phase 1: Foundational Skills",
        description: "The absolute basics every data engineer must master before touching big data tools.",
        skills: [
            {
                name: "SQL Mastery",
                description: "Complex joins, CTEs, Window Functions, Subqueries, Performance Tuning (EXPLAIN ANALYZE), and Indexing strategies.",
                difficulty: "Medium",
                estimatedTime: "4-6 weeks",
                resources: [
                    { name: "Mode SQL Tutorial", url: "https://mode.com/sql-tutorial/" },
                    { name: "SQLBolt Interactive", url: "https://sqlbolt.com/" },
                    { name: "LeetCode SQL Track", url: "https://leetcode.com/problemset/database/" }
                ]
            },
            {
                name: "Python Proficiency",
                description: "Data structures, OOP, generators, decorators, and key libraries: Pandas, NumPy, Requests, and asyncio for pipeline scripting.",
                difficulty: "Medium",
                estimatedTime: "4-8 weeks",
                resources: [
                    { name: "Real Python Tutorials", url: "https://realpython.com/" },
                    { name: "Python for Data Engineering (DataCamp)", url: "https://www.datacamp.com/" }
                ]
            },
            {
                name: "Linux & CLI",
                description: "Bash scripting, cron jobs, file permissions, grep/awk/sed, SSH, environment variables, and process management.",
                difficulty: "Easy",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "Learn Enough CLI", url: "https://www.learnenough.com/command-line-tutorial" },
                    { name: "Linux Journey", url: "https://linuxjourney.com/" }
                ]
            },
            {
                name: "Git & Version Control",
                description: "Branching strategies (GitFlow, Trunk-based), pull requests, rebasing, merge conflicts, and CI/CD integration.",
                difficulty: "Easy",
                estimatedTime: "1 week",
                resources: [
                    { name: "Pro Git Book", url: "https://git-scm.com/book/en/v2" },
                    { name: "GitHub Skills", url: "https://skills.github.com/" }
                ]
            },
            {
                name: "Networking Basics & APIs",
                description: "HTTP methods, REST APIs, JSON/XML parsing, authentication (OAuth2, API keys), and webhook patterns.",
                difficulty: "Easy",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "Postman Learning Center", url: "https://learning.postman.com/" }
                ]
            }
        ]
    },
    {
        title: "Phase 2: Core Data Concepts",
        description: "Understanding how data is structured, modeled, and moved in modern systems.",
        skills: [
            {
                name: "Data Modeling",
                description: "Star/Snowflake schema, Normalization (1NF-3NF), Slowly Changing Dimensions (SCD Type 1-4), Data Vault 2.0, and dimensional modeling.",
                difficulty: "Medium",
                estimatedTime: "2-4 weeks",
                resources: [
                    { name: "The Data Warehouse Toolkit (Kimball)", url: "https://www.kimballgroup.com/" },
                    { name: "Data Vault 2.0 Guide", url: "https://datavaultalliance.com/" }
                ]
            },
            {
                name: "ETL vs ELT Patterns",
                description: "Batch vs. streaming, push-down transformations, reverse ETL, and the modern ELT paradigm (extract-load-transform in the warehouse).",
                difficulty: "Easy",
                estimatedTime: "1 week",
                resources: [
                    { name: "dbt ELT Guide", url: "https://docs.getdbt.com/" }
                ]
            },
            {
                name: "Data Formats & Serialization",
                description: "JSON, CSV, Avro, Parquet (columnar), ORC — understanding trade-offs between row and column orientation, compression, and schema evolution.",
                difficulty: "Medium",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "Apache Parquet Docs", url: "https://parquet.apache.org/" },
                    { name: "Avro Specification", url: "https://avro.apache.org/" }
                ]
            },
            {
                name: "RDBMS Deep Dive",
                description: "PostgreSQL internals, transactions (ACID), isolation levels, connection pooling, replication, and partitioning.",
                difficulty: "Medium",
                estimatedTime: "2-3 weeks",
                resources: [
                    { name: "PostgreSQL Official Docs", url: "https://www.postgresql.org/docs/" },
                    { name: "Use The Index, Luke!", url: "https://use-the-index-luke.com/" }
                ]
            }
        ]
    },
    {
        title: "Phase 3: Big Data & Distributed Systems",
        description: "Scaling data processing to petabytes using distributed computing engines and cloud storage.",
        skills: [
            {
                name: "Apache Spark / PySpark",
                description: "DataFrames API, RDDs, partitioning strategies, shuffle optimization, memory management, Spark SQL, and Structured Streaming.",
                difficulty: "Hard",
                estimatedTime: "6-10 weeks",
                resources: [
                    { name: "Spark Official Documentation", url: "https://spark.apache.org/docs/latest/" },
                    { name: "Databricks Academy (Free)", url: "https://www.databricks.com/learn" },
                    { name: "Learning Spark O'Reilly", url: "https://www.oreilly.com/library/view/learning-spark/9781492050049/" }
                ]
            },
            {
                name: "Data Lakes & Object Storage",
                description: "AWS S3, GCS, ADLS — understanding object storage patterns, partitioning by date, lifecycle policies, and cost optimization.",
                difficulty: "Medium",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "AWS S3 Best Practices", url: "https://docs.aws.amazon.com/AmazonS3/latest/userguide/" }
                ]
            },
            {
                name: "Open Table Formats (Iceberg / Delta / Hudi)",
                description: "ACID on data lakes, schema evolution, partition evolution, time-travel, data compaction, and catalog integration (Unity Catalog, Nessie).",
                difficulty: "Hard",
                estimatedTime: "3-5 weeks",
                resources: [
                    { name: "Apache Iceberg Docs", url: "https://iceberg.apache.org/docs/latest/" },
                    { name: "Delta Lake Guide", url: "https://docs.delta.io/latest/" },
                    { name: "Tabular Blog", url: "https://tabular.io/blog/" }
                ]
            },
            {
                name: "Data Lakehouse Architecture",
                description: "Unifying Data Lake + Warehouse: Medallion (Bronze/Silver/Gold), unified governance, multi-engine support, and cost-efficient analytics.",
                difficulty: "Hard",
                estimatedTime: "2-4 weeks",
                resources: [
                    { name: "Databricks Lakehouse Whitepaper", url: "https://www.databricks.com/research/lakehouse-a-new-generation-of-open-platforms-that-unify-data-warehousing-and-advanced-analytics" },
                    { name: "Medallion Architecture Guide", url: "https://www.databricks.com/glossary/medallion-architecture" }
                ]
            }
        ]
    },
    {
        title: "Phase 4: Workflow & Real-time Processing",
        description: "Orchestrating complex dependencies, handling event streams, and building reliable real-time pipelines.",
        skills: [
            {
                name: "Apache Airflow",
                description: "Building DAGs in Python, managing task dependencies, sensors, XComs, providers, connections, and Kubernetes executor.",
                difficulty: "Medium",
                estimatedTime: "3-5 weeks",
                resources: [
                    { name: "Airflow Official Docs", url: "https://airflow.apache.org/docs/" },
                    { name: "Astronomer Academy", url: "https://www.astronomer.io/academy/" }
                ]
            },
            {
                name: "Modern Orchestrators (Dagster / Prefect)",
                description: "Data-aware orchestration (Dagster's Software-Defined Assets), Prefect's functional API, declarative scheduling, and cloud-native deployments.",
                difficulty: "Medium",
                estimatedTime: "2-3 weeks",
                resources: [
                    { name: "Dagster University", url: "https://dagster.io/university" },
                    { name: "Prefect Docs", url: "https://docs.prefect.io/" }
                ]
            },
            {
                name: "Apache Kafka & Event Streaming",
                description: "Topics, partitions, producers, consumers, consumer groups, Kafka Connect, Kafka Streams, Schema Registry, and exactly-once semantics.",
                difficulty: "Hard",
                estimatedTime: "4-8 weeks",
                resources: [
                    { name: "Kafka Quickstart", url: "https://kafka.apache.org/quickstart" },
                    { name: "Confluent Developer", url: "https://developer.confluent.io/" }
                ]
            },
            {
                name: "Apache Flink",
                description: "Stateful stream processing, event time vs processing time, watermarks, windowing, checkpointing, and the Flink SQL API.",
                difficulty: "Hard",
                estimatedTime: "4-6 weeks",
                resources: [
                    { name: "Flink Official Training", url: "https://nightlies.apache.org/flink/flink-docs-stable/" },
                    { name: "Ververica Flink Academy", url: "https://www.ververica.com/" }
                ]
            },
            {
                name: "ELT Ingestion Tools (Airbyte / Fivetran)",
                description: "Connector-based data ingestion, CDC replication, schema mapping, incremental syncs, and managing 300+ source connectors.",
                difficulty: "Easy",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "Airbyte Docs", url: "https://docs.airbyte.com/" },
                    { name: "Fivetran Setup Guides", url: "https://fivetran.com/docs/" }
                ]
            }
        ]
    },
    {
        title: "Phase 5: Transformation & Analytics Engineering",
        description: "Building clean, tested, and documented data models inside the warehouse using modern frameworks.",
        skills: [
            {
                name: "dbt (Data Build Tool)",
                description: "Modular SQL models, Jinja macros, ref() and source(), testing (unique, not_null, relationships), documentation, and dbt Cloud/Core.",
                difficulty: "Medium",
                estimatedTime: "3-5 weeks",
                resources: [
                    { name: "dbt Learn (Official)", url: "https://learn.getdbt.com/" },
                    { name: "dbt Documentation", url: "https://docs.getdbt.com/" },
                    { name: "dbt Best Practices", url: "https://docs.getdbt.com/best-practices" }
                ]
            },
            {
                name: "SQLMesh / Dataform",
                description: "Alternative transformation frameworks: SQLMesh for incremental models with built-in CI, and Dataform (Google Cloud) for BigQuery transformations.",
                difficulty: "Medium",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "SQLMesh Docs", url: "https://sqlmesh.com/" },
                    { name: "Dataform Documentation", url: "https://cloud.google.com/dataform/docs" }
                ]
            }
        ]
    },
    {
        title: "Phase 6: Cloud Platforms & Managed Services",
        description: "Mastering cloud-native data services on AWS, GCP, and Azure — the backbone of enterprise data engineering.",
        skills: [
            {
                name: "Snowflake",
                description: "Multi-cluster architecture, virtual warehouses, Snowpark (Python UDFs), Time Travel, Zero-Copy Cloning, Secure Data Sharing, and Snowpipe.",
                difficulty: "Medium",
                estimatedTime: "3-4 weeks",
                resources: [
                    { name: "Snowflake University", url: "https://university.snowflake.com/" },
                    { name: "Snowflake Hands-on Lab", url: "https://quickstarts.snowflake.com/" }
                ]
            },
            {
                name: "Databricks Lakehouse Platform",
                description: "Delta Lake, Unity Catalog, Workflows, MLflow, AutoML, Photon engine, and the Medallion architecture. The leading Lakehouse platform in 2025.",
                difficulty: "Hard",
                estimatedTime: "4-6 weeks",
                resources: [
                    { name: "Databricks Academy", url: "https://www.databricks.com/learn" },
                    { name: "Databricks Certified DE Associate", url: "https://www.databricks.com/learn/certification/data-engineer-associate" }
                ]
            },
            {
                name: "Google BigQuery & GCP",
                description: "Serverless warehouse, BigQuery ML, BI Engine, BigLake (external tables), GCS, Dataflow (Beam), Pub/Sub, and Composer (managed Airflow).",
                difficulty: "Medium",
                estimatedTime: "3-4 weeks",
                resources: [
                    { name: "Google Cloud Skills Boost", url: "https://www.cloudskillsboost.google/" },
                    { name: "BigQuery Documentation", url: "https://cloud.google.com/bigquery/docs" }
                ]
            },
            {
                name: "AWS Data Stack",
                description: "S3, Glue (ETL), Athena (serverless SQL), Redshift, Kinesis (streaming), Step Functions, MWAA (managed Airflow), and Lake Formation.",
                difficulty: "Medium",
                estimatedTime: "3-5 weeks",
                resources: [
                    { name: "AWS Data Engineering Path", url: "https://aws.amazon.com/training/learn-about/data-engineering/" },
                    { name: "AWS Certified DE Associate", url: "https://aws.amazon.com/certification/certified-data-engineer-associate/" }
                ]
            }
        ]
    },
    {
        title: "Phase 7: Infrastructure & DevOps for Data",
        description: "Containerization, Infrastructure-as-Code, and CI/CD for building production-grade, reproducible data platforms.",
        skills: [
            {
                name: "Docker & Containerization",
                description: "Dockerfiles, multi-stage builds, Docker Compose for local dev (Airflow + Postgres + Kafka stack), and container registries.",
                difficulty: "Medium",
                estimatedTime: "2-3 weeks",
                resources: [
                    { name: "Docker Official Getting Started", url: "https://docs.docker.com/get-started/" },
                    { name: "Docker for Data Engineering (YouTube)", url: "https://youtube.com/" }
                ]
            },
            {
                name: "Kubernetes (K8s)",
                description: "Pods, Deployments, Services, Helm charts, KubernetesExecutor for Airflow, and Spark-on-Kubernetes patterns.",
                difficulty: "Hard",
                estimatedTime: "4-6 weeks",
                resources: [
                    { name: "Kubernetes.io Tutorials", url: "https://kubernetes.io/docs/tutorials/" },
                    { name: "K8s the Hard Way", url: "https://github.com/kelseyhightower/kubernetes-the-hard-way" }
                ]
            },
            {
                name: "Terraform / Infrastructure-as-Code",
                description: "Provisioning cloud resources (VPC, S3, Redshift, GKE) declaratively, state management, modules, and Pulumi as a typed IaC alternative.",
                difficulty: "Medium",
                estimatedTime: "2-4 weeks",
                resources: [
                    { name: "Terraform Learn", url: "https://developer.hashicorp.com/terraform/tutorials" },
                    { name: "Pulumi Docs", url: "https://www.pulumi.com/docs/" }
                ]
            },
            {
                name: "CI/CD for Data Pipelines",
                description: "GitHub Actions / GitLab CI for automated testing (dbt tests, great_expectations), linting (SQLFluff), and blue-green deployments.",
                difficulty: "Medium",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "GitHub Actions Docs", url: "https://docs.github.com/en/actions" }
                ]
            }
        ]
    },
    {
        title: "Phase 8: Data Quality, Governance & Observability",
        description: "Ensuring trust in data: quality checks, lineage tracking, monitoring, and compliance — the hallmarks of a senior data engineer.",
        skills: [
            {
                name: "Data Quality Frameworks",
                description: "Great Expectations, Soda Core, dbt tests — writing contract tests, anomaly detection, freshness checks, and schema validation.",
                difficulty: "Medium",
                estimatedTime: "2-3 weeks",
                resources: [
                    { name: "Great Expectations Docs", url: "https://docs.greatexpectations.io/" },
                    { name: "Soda Core Docs", url: "https://docs.soda.io/" }
                ]
            },
            {
                name: "Data Observability (Monte Carlo / Elementary)",
                description: "Detecting data downtime, data freshness monitoring, volume anomalies, schema drift alerts, and SLA management.",
                difficulty: "Medium",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "Monte Carlo Data", url: "https://www.montecarlodata.com/" },
                    { name: "Elementary Data", url: "https://www.elementary-data.com/" }
                ]
            },
            {
                name: "Data Lineage & Cataloging",
                description: "OpenLineage standard, Apache Atlas, DataHub, Amundsen — tracking data flow from source to dashboard and enabling discovery.",
                difficulty: "Medium",
                estimatedTime: "2-3 weeks",
                resources: [
                    { name: "OpenLineage Spec", url: "https://openlineage.io/" },
                    { name: "DataHub Docs", url: "https://datahubproject.io/" }
                ]
            },
            {
                name: "Data Governance & Security",
                description: "RBAC, column-level security, data masking, PII handling, GDPR/CCPA compliance, Unity Catalog, and policy-as-code.",
                difficulty: "Hard",
                estimatedTime: "2-4 weeks",
                resources: [
                    { name: "Unity Catalog Overview", url: "https://www.databricks.com/product/unity-catalog" },
                    { name: "Snowflake Access Control", url: "https://docs.snowflake.com/en/user-guide/security-access-control-overview" }
                ]
            }
        ]
    },
    {
        title: "Phase 9: AI/ML & GenAI for Data Engineering (2025 Trend)",
        description: "The frontier: using AI to augment data engineering, operationalizing ML models, and staying ahead of the curve.",
        skills: [
            {
                name: "MLOps & Feature Stores",
                description: "MLflow, Feast, Tecton — versioning ML models, serving features, and building ML pipelines as part of the data platform.",
                difficulty: "Hard",
                estimatedTime: "3-5 weeks",
                resources: [
                    { name: "MLflow Documentation", url: "https://mlflow.org/docs/latest/" },
                    { name: "Feast Feature Store", url: "https://feast.dev/" }
                ]
            },
            {
                name: "GenAI & LLM Integration",
                description: "Using LLMs (GPT, Gemini) as copilots for SQL generation, pipeline debugging, doc generation, and building RAG (Retrieval Augmented Generation) pipelines.",
                difficulty: "Medium",
                estimatedTime: "2-3 weeks",
                resources: [
                    { name: "LangChain Docs", url: "https://python.langchain.com/" },
                    { name: "AWS Bedrock", url: "https://aws.amazon.com/bedrock/" }
                ]
            },
            {
                name: "Vector Databases & Embeddings",
                description: "Pinecone, Weaviate, Chroma — storing and querying embeddings for semantic search, recommendation systems, and LLM memory.",
                difficulty: "Medium",
                estimatedTime: "1-2 weeks",
                resources: [
                    { name: "Pinecone Learning Center", url: "https://www.pinecone.io/learn/" }
                ]
            }
        ]
    }
];
