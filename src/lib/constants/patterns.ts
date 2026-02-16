import { ArchitecturePattern } from "@/types";

export const PATTERNS: ArchitecturePattern[] = [
    {
        id: "medallion",
        title: "Medallion Architecture",
        description: "A data design pattern used to logically organize data in a lakehouse, with the goal of incrementally improving the structure and quality of data as it flows through each layer: Bronze (raw), Silver (cleaned), and Gold (business-ready).",
        pros: [
            "Consistent data quality progression",
            "Easy to understand and debug flow",
            "Supports ACID transactions",
            "Point-in-time recovery via time travel",
            "Clear ownership at each layer"
        ],
        cons: [
            "Storage redundancy across layers",
            "Increased latency from Bronze to Gold",
            "Can become rigid with too many layers"
        ],
        whenToUse: "The standard for modern lakehouse implementations on Databricks, with Iceberg, or any cloud data platform using open table formats.",
        diagram: "flowchart LR\n    S[\"Sources\\n(APIs, DBs, Files)\"]-->B[\"🥉 Bronze\\n(Raw, As-Is)\"]\n    B-->Si[\"🥈 Silver\\n(Cleaned, Typed)\"]\n    Si-->G[\"🥇 Gold\\n(Aggregated, Business-Ready)\"]\n    G-->C[\"📊 Consumption\\n(BI, ML, APIs)\"]"
    },
    {
        id: "lambda",
        title: "Lambda Architecture",
        description: "A data-processing architecture that handles massive quantities of data by taking advantage of both batch and stream-processing methods. Results from both paths are merged at the serving layer.",
        pros: [
            "Fault-tolerant batch layer for accuracy",
            "Speed layer for real-time results",
            "Handles both historical and real-time data",
            "High scalability"
        ],
        cons: [
            "Code duplication (batch + stream logic)",
            "High operational complexity",
            "Difficult to maintain and keep in sync",
            "Debugging is challenging across two paths"
        ],
        whenToUse: "When you need sub-second latency for new data while maintaining 100% accuracy for historical data. Being replaced by Kappa and unified architectures in many cases.",
        diagram: "flowchart TD\n    S[\"Data Source\"]-->B[\"Batch Layer\\n(Spark, Hive)\"]\n    S-->SP[\"Speed Layer\\n(Flink, Kafka Streams)\"]\n    B-->SV[\"Serving Layer\\n(Merge Results)\"]\n    SP-->SV\n    SV-->Q[\"Queries\"]"
    },
    {
        id: "kappa",
        title: "Kappa Architecture",
        description: "A simplification of Lambda architecture that removes the batch layer entirely. All data is processed as a stream, and historical data reprocessing is done by replaying the stream from the beginning.",
        pros: [
            "Single code base for all processing",
            "Reduced infrastructure complexity",
            "Simpler logic and maintenance",
            "Lower operational overhead"
        ],
        cons: [
            "Requires powerful stream processing engine",
            "Reprocessing historical data can be resource-intensive",
            "Not suitable for complex historical aggregations",
            "Stream retention costs can be high"
        ],
        whenToUse: "When your stream processing engine (like Flink) can handle historical data re-processing efficiently and you want to avoid the complexity of two separate processing paths.",
        diagram: "flowchart LR\n    S[\"Data Source\"]-->K[\"Stream Layer\\n(Kafka)\"]\n    K-->P[\"Stream Processing\\n(Flink)\"]\n    P-->SV[\"Serving Layer\"]\n    SV-->Q[\"Queries\"]\n    K-.->|Replay for\\nReprocessing|P"
    },
    // ── NEW ARCHITECTURE PATTERNS ────────────────────────────
    {
        id: "data-mesh",
        title: "Data Mesh",
        description: "A decentralized sociotechnical architecture where data ownership and responsibility are distributed to cross-functional domain teams. Each domain treats its data as a product with discoverability, quality SLAs, and interoperability standards. A federated governance layer maintains global policies.",
        pros: [
            "Scales with organizational growth",
            "Domain teams own and understand their data best",
            "Reduces bottlenecks on central data teams",
            "Encourages data-as-a-product thinking",
            "Federated governance prevents chaos"
        ],
        cons: [
            "Requires organizational maturity",
            "Cross-domain joins and queries are harder",
            "Needs strong self-serve infrastructure platform",
            "Risk of inconsistency without good governance",
            "Not suitable for small organizations"
        ],
        whenToUse: "Large organizations (100+ engineers) where centralized data teams are a bottleneck, and domains have the maturity to own their data products. Requires investment in self-serve data infrastructure.",
        diagram: "flowchart TD\n    subgraph FG[\"Federated Governance\"]\n        POL[\"Global Policies\\n& Standards\"]\n    end\n    subgraph D1[\"🛒 Orders Domain\"]\n        DP1[\"Orders\\nData Product\"]\n    end\n    subgraph D2[\"💳 Payments Domain\"]\n        DP2[\"Payments\\nData Product\"]\n    end\n    subgraph D3[\"👤 Users Domain\"]\n        DP3[\"Users\\nData Product\"]\n    end\n    subgraph INFRA[\"Self-Serve Data Platform\"]\n        INF[\"Storage | Compute | Catalog\"]\n    end\n    POL-.->D1\n    POL-.->D2\n    POL-.->D3\n    D1-->INF\n    D2-->INF\n    D3-->INF\n    DP1<-->|Data Contract|DP2\n    DP2<-->|Data Contract|DP3"
    },
    {
        id: "data-fabric",
        title: "Data Fabric",
        description: "An architecture that uses metadata, AI/ML, and automation to create a unified data management layer across heterogeneous environments (cloud, on-premises, edge). It automatically discovers data, recommends governance policies, and optimizes data access paths.",
        pros: [
            "Unified view across hybrid environments",
            "AI-driven automation reduces manual effort",
            "Active metadata layer for intelligent governance",
            "Supports multi-cloud and on-prem seamlessly",
            "Self-service data access for all users"
        ],
        cons: [
            "High implementation complexity",
            "Requires mature metadata management",
            "Vendor-dependent tooling (IBM, Informatica)",
            "Can be expensive to implement fully",
            "AI recommendations need training data"
        ],
        whenToUse: "Enterprise organizations with data spread across multiple clouds, on-premises systems, and edge locations. Best when manual data management is no longer sustainable.",
        diagram: "flowchart TD\n    subgraph Sources\n        S1[\"☁️ Cloud\"]\n        S2[\"🏢 On-Prem\"]\n        S3[\"📡 Edge/IoT\"]\n    end\n    subgraph Fabric[\"🧵 Data Fabric Layer\"]\n        MD[\"Active Metadata\"]\n        AI[\"AI/ML Engine\"]\n        GOV[\"Auto-Governance\"]\n        CAT[\"Data Catalog\"]\n    end\n    subgraph Consumers\n        C1[\"Analysts\"]\n        C2[\"Data Scientists\"]\n        C3[\"Applications\"]\n    end\n    S1-->Fabric\n    S2-->Fabric\n    S3-->Fabric\n    Fabric-->C1\n    Fabric-->C2\n    Fabric-->C3\n    MD<-->AI\n    AI<-->GOV"
    },
    {
        id: "unified-batch-stream",
        title: "Dataflow Model (Unified Batch + Stream)",
        description: "A processing model (pioneered by Google's Dataflow/Apache Beam) that treats batch and stream processing as a single API. Data is always a stream — batch is just a bounded stream. Eliminates Lambda's code duplication problem.",
        pros: [
            "Single codebase for batch and stream",
            "Portable across runners (Spark, Flink, Dataflow)",
            "Elegant windowing and trigger semantics",
            "Reduces operational complexity vs Lambda",
            "Future-proof — write once, run anywhere"
        ],
        cons: [
            "Abstraction can limit engine-specific optimizations",
            "Apache Beam SDK learning curve",
            "Runner compatibility varies by feature",
            "Debugging across abstractions is harder"
        ],
        whenToUse: "When you need both batch and real-time processing with a single API, or want to avoid vendor lock-in by writing portable pipelines. Ideal on GCP (Cloud Dataflow) or with Flink.",
        diagram: "flowchart LR\n    subgraph Sources\n        BS[\"Bounded\\n(Files, Tables)\"]\n        US[\"Unbounded\\n(Kafka, Pub/Sub)\"]\n    end\n    subgraph Unified[\"Apache Beam / Dataflow\"]\n        P[\"Unified Pipeline\\nAPI\"]\n        W[\"Windowing +\\nTriggers\"]\n    end\n    subgraph Runners\n        R1[\"Spark Runner\"]\n        R2[\"Flink Runner\"]\n        R3[\"Cloud Dataflow\"]\n    end\n    BS-->P\n    US-->P\n    P-->W\n    W-->R1\n    W-->R2\n    W-->R3"
    },
    {
        id: "event-driven",
        title: "Event-Driven Architecture",
        description: "A design pattern where systems produce, detect, and react to events (state changes) rather than using traditional request-response patterns. Components are loosely coupled via an event broker (Kafka, Pub/Sub). Aligns with Airflow's asset-aware scheduling in v3.",
        pros: [
            "Loose coupling between services",
            "Real-time reactivity to state changes",
            "Excellent scalability and fault tolerance",
            "Natural fit for microservices",
            "Enables event sourcing and CQRS patterns"
        ],
        cons: [
            "Harder to debug and trace",
            "Event ordering guarantees are complex",
            "Eventual consistency by default",
            "Requires robust monitoring and observability",
            "Infrastructure overhead (event broker)"
        ],
        whenToUse: "When you need real-time reactions to data changes across multiple services. Common in microservices architectures, IoT platforms, and modern data pipelines with CDC.",
        diagram: "flowchart LR\n    P1[\"Order Service\"]-->|order_placed|EB[\"Event Broker\\n(Kafka)\"]\n    EB-->|order_placed|C1[\"Payment Service\"]\n    EB-->|order_placed|C2[\"Inventory Service\"]\n    EB-->|order_placed|C3[\"Notification Service\"]\n    C1-->|payment_completed|EB\n    EB-->|payment_completed|C4[\"Shipping Service\"]"
    },
    {
        id: "streaming-lakehouse",
        title: "Streaming-First Lakehouse (2026)",
        description: "An evolution of the traditional lakehouse where real-time streaming ingestion is the default mode, not an add-on. Data flows continuously from sources through Kafka/Flink into open table formats (Iceberg/Delta), with both streaming and batch queries served from the same tables.",
        pros: [
            "Near real-time data freshness as default",
            "Single storage layer for all query patterns",
            "Reduced pipeline complexity vs separate batch+stream",
            "Native support for CDC and event streams",
            "Cost-efficient with auto-compaction"
        ],
        cons: [
            "Higher compute costs (always-on processing)",
            "Requires mature streaming infrastructure",
            "Small file problem needs continuous compaction",
            "More complex monitoring and observability",
            "Schema evolution must be handled carefully"
        ],
        whenToUse: "When your business requires data freshness in seconds-to-minutes rather than hours. The emerging 2026 standard for organizations with real-time analytics, ML serving, and agentic AI needs.",
        diagram: "flowchart LR\n    subgraph Sources\n        DB[\"CDC (Debezium)\"]\n        API[\"Event APIs\"]\n        IOT[\"IoT Streams\"]\n    end\n    subgraph Streaming[\"Streaming Layer\"]\n        K[\"Kafka\"]\n        F[\"Flink\"]\n    end\n    subgraph Lakehouse[\"Lakehouse (Iceberg/Delta)\"]\n        B[\"🥉 Bronze\"]\n        S[\"🥈 Silver\"]\n        G[\"🥇 Gold\"]\n    end\n    subgraph Serve[\"Query Engines\"]\n        T[\"Trino / Spark SQL\"]\n        BI[\"BI Dashboards\"]\n        AI[\"AI/ML Models\"]\n    end\n    DB-->K\n    API-->K\n    IOT-->K\n    K-->F\n    F-->B\n    B-->S\n    S-->G\n    G-->T\n    T-->BI\n    T-->AI"
    },
    {
        id: "iot-architecture",
        title: "IoT Data Architecture",
        description: "A specialized architecture for ingesting, processing, and analyzing high-volume, high-velocity data from Internet of Things (IoT) devices and sensors. Emphasizes edge computing, time-series storage, and real-time alerting.",
        pros: [
            "Handles massive device scale (millions)",
            "Edge processing reduces bandwidth costs",
            "Real-time anomaly detection at the edge",
            "Time-series optimized storage",
            "Supports both hot and cold analytics paths"
        ],
        cons: [
            "Device management complexity",
            "Network unreliability challenges",
            "Data quality varies wildly by device",
            "Security surface area is very large",
            "Schema heterogeneity across devices"
        ],
        whenToUse: "When building platforms for connected devices, industrial monitoring, smart infrastructure, or any system generating continuous sensor/telemetry data at scale.",
        diagram: "flowchart TD\n    subgraph Edge[\"Edge Layer\"]\n        D1[\"🌡️ Sensors\"]\n        D2[\"📹 Cameras\"]\n        D3[\"🔧 Machines\"]\n        EP[\"Edge Processing\\n(Filter + Aggregate)\"]\n    end\n    subgraph Cloud[\"Cloud Layer\"]\n        GW[\"IoT Gateway\\n(MQTT/HTTP)\"]\n        K[\"Stream Processing\\n(Kafka + Flink)\"]\n        TS[\"Time-Series DB\\n(InfluxDB/TimescaleDB)\"]\n        DL[\"Data Lake\\n(S3/GCS)\"]\n    end\n    subgraph Analytics\n        RT[\"Real-time\\nDashboard\"]\n        ML[\"Predictive\\nMaintenance ML\"]\n        AL[\"Alerting\"]\n    end\n    D1-->EP\n    D2-->EP\n    D3-->EP\n    EP-->GW\n    GW-->K\n    K-->TS\n    K-->DL\n    TS-->RT\n    DL-->ML\n    K-->AL"
    }
];
