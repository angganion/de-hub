export interface CareerLevel {
    id: string;
    title: string;
    yearsExperience: string;
    salaryRange: string;
    description: string;
    responsibilities: string[];
    keySkills: string[];
    tools: string[];
    color: string;
}

export interface Specialization {
    id: string;
    title: string;
    icon: string;
    description: string;
    keyTools: string[];
    salaryPremium: string;
    demandLevel: "Very High" | "High" | "Medium";
    dayInLife: string[];
}

export const CAREER_LEVELS: CareerLevel[] = [
    {
        id: "junior",
        title: "Junior Data Engineer",
        yearsExperience: "0–2 years",
        salaryRange: "$80K – $100K",
        description: "Building foundational skills. Writing SQL, basic ETL scripts, and learning how data flows through systems. Pair-programming with senior engineers.",
        responsibilities: [
            "Write and maintain SQL queries for data extraction",
            "Build simple ETL pipelines with Python",
            "Monitor pipeline health and triage alerts",
            "Document data sources and transformations",
            "Learn cloud platform basics (AWS/GCP/Azure)"
        ],
        keySkills: ["SQL", "Python", "Git", "Basic Cloud", "Data Modeling Fundamentals"],
        tools: ["PostgreSQL", "Python/Pandas", "Airflow (basics)", "dbt (basics)", "AWS S3/GCS"],
        color: "green"
    },
    {
        id: "mid",
        title: "Mid-Level Data Engineer",
        yearsExperience: "2–5 years",
        salaryRange: "$110K – $140K",
        description: "Independently owning pipelines and making architectural decisions. Building production-grade systems with proper testing, monitoring, and error handling.",
        responsibilities: [
            "Design and build production data pipelines end-to-end",
            "Implement data quality checks and monitoring",
            "Optimize query and pipeline performance",
            "Manage schema evolution and data migrations",
            "Collaborate with data scientists and analysts on data needs",
            "Participate in on-call rotation"
        ],
        keySkills: ["Advanced SQL", "Spark/PySpark", "Streaming basics", "Data Modeling", "CI/CD for data", "Performance tuning"],
        tools: ["Apache Spark", "Kafka (basics)", "Airflow", "dbt", "Docker", "Terraform"],
        color: "blue"
    },
    {
        id: "senior",
        title: "Senior Data Engineer",
        yearsExperience: "5–8 years",
        salaryRange: "$140K – $180K",
        description: "Leading architectural decisions, mentoring juniors, and designing systems that scale. Bridging the gap between technical implementation and business impact.",
        responsibilities: [
            "Architect data platforms and define technical standards",
            "Lead cross-team data infrastructure initiatives",
            "Design for scale, reliability, and cost efficiency",
            "Mentor junior and mid-level engineers",
            "Drive adoption of data quality and governance practices",
            "Evaluate and introduce new technologies",
            "Own incident response and post-mortems"
        ],
        keySkills: ["System Design", "Cloud Architecture", "Streaming (Kafka/Flink)", "Cost Optimization", "Technical Leadership", "Data Governance"],
        tools: ["Iceberg/Delta Lake", "Flink", "Kubernetes", "Terraform", "Snowflake/BigQuery", "Monitoring stacks"],
        color: "violet"
    },
    {
        id: "staff",
        title: "Staff / Principal Data Engineer",
        yearsExperience: "8+ years",
        salaryRange: "$180K – $250K+",
        description: "Defining the data strategy for the organization. Setting multi-year technical direction, influencing company-wide decisions, and building platforms that entire teams depend on.",
        responsibilities: [
            "Define organization-wide data architecture strategy",
            "Drive multi-quarter technical roadmaps",
            "Design platforms used by 50+ engineers",
            "Establish data engineering standards and best practices",
            "Partner with leadership on data-driven decisions",
            "Evaluate build vs buy decisions at scale",
            "Represent the company in industry conferences and open-source communities"
        ],
        keySkills: ["Platform Thinking", "Organizational Influence", "Strategic Planning", "Cost at Scale", "Data Mesh/Fabric", "Vendor Management"],
        tools: ["Unity Catalog/DataHub", "Custom Internal Platforms", "Multi-Cloud", "Advanced Orchestration", "FinOps Tooling"],
        color: "amber"
    }
];

export const SPECIALIZATIONS: Specialization[] = [
    {
        id: "streaming",
        title: "Streaming / Real-Time Engineer",
        icon: "Waves",
        description: "Builds low-latency, event-driven systems for real-time analytics, fraud detection, and live dashboards. The hottest specialization in 2026.",
        keyTools: ["Apache Kafka", "Apache Flink", "Spark Streaming", "Apache Paimon", "Redis"],
        salaryPremium: "+15-20%",
        demandLevel: "Very High",
        dayInLife: [
            "Debug a Flink checkpoint failure causing processing lag",
            "Design windowing strategy for a new real-time metric",
            "Optimize Kafka consumer group rebalancing",
            "Review PR for new exactly-once sink connector",
            "Analyze backpressure patterns in production"
        ]
    },
    {
        id: "cloud",
        title: "Cloud / Serverless Engineer",
        icon: "Cloud",
        description: "Focuses on scalable cloud-native pipelines, infrastructure-as-code, cost optimization, and multi-cloud strategies. Master of managed services.",
        keyTools: ["AWS (Glue, EMR, Lambda)", "GCP (Dataflow, BigQuery)", "Terraform", "Kubernetes", "Pulumi"],
        salaryPremium: "+10-15%",
        demandLevel: "Very High",
        dayInLife: [
            "Migrate a Spark pipeline to serverless Dataflow",
            "Optimize cloud costs — reduce monthly bill by 20%",
            "Implement IaC for a new data platform environment",
            "Debug a Lambda cold start issue in an event-driven pipeline",
            "Design multi-region failover for the data platform"
        ]
    },
    {
        id: "analytics",
        title: "Analytics / Warehouse Engineer",
        icon: "BarChart3",
        description: "Specializes in SQL, dbt, data modeling, and building the 'single source of truth' for business metrics. The bridge between data and business value.",
        keyTools: ["dbt", "Snowflake/BigQuery", "Looker/Tableau", "Great Expectations", "Census"],
        salaryPremium: "+5-10%",
        demandLevel: "High",
        dayInLife: [
            "Build a new dbt model for customer lifetime value",
            "Debug a metric discrepancy between two dashboards",
            "Review data model PR for Kimball conformity",
            "Implement SCD Type 2 for a slowly changing dimension",
            "Write data quality tests for a new business-critical table"
        ]
    },
    {
        id: "ml-platform",
        title: "AI/ML Platform Engineer",
        icon: "Bot",
        description: "Prepares data for ML models, builds feature stores, and manages ML-focused pipelines. The intersection of data engineering and machine learning.",
        keyTools: ["Feature Stores (Feast/Tecton)", "MLflow", "Vector DBs", "Ray", "Spark ML"],
        salaryPremium: "+20-30%",
        demandLevel: "Very High",
        dayInLife: [
            "Build a real-time feature pipeline for fraud detection model",
            "Debug training-serving skew in the feature store",
            "Design a RAG pipeline for internal knowledge base",
            "Optimize vector embedding pipeline throughput",
            "Implement feature monitoring for data drift detection"
        ]
    },
    {
        id: "platform",
        title: "Data Platform / Lakehouse Architect",
        icon: "Layers",
        description: "Designs organization-wide data infrastructure, governance frameworks, and self-serve platforms. A Staff+ level specialization.",
        keyTools: ["Apache Iceberg", "Unity Catalog", "DataHub", "Terraform", "Kubernetes"],
        salaryPremium: "+15-25%",
        demandLevel: "High",
        dayInLife: [
            "Design a new lakehouse architecture for multi-team access",
            "Evaluate Iceberg vs Delta Lake for the organization",
            "Build a self-serve data platform with automated onboarding",
            "Implement data mesh principles across 5 domain teams",
            "Present quarterly data platform roadmap to leadership"
        ]
    }
];
