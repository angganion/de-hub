export interface AISection {
    id: string;
    title: string;
    icon: string;
    description: string;
    content: {
        subtitle: string;
        text: string;
        codeExample?: string;
    }[];
    tools: string[];
    tags: string[];
}

export const AI_SECTIONS: AISection[] = [
    {
        id: "copilots",
        title: "AI Copilots for Data Engineering",
        icon: "Sparkles",
        description: "How to effectively use AI coding assistants to accelerate pipeline development, SQL writing, debugging, and documentation.",
        content: [
            {
                subtitle: "SQL Generation & Optimization",
                text: "AI copilots excel at generating complex SQL queries from natural language descriptions. They can write window functions, CTEs, and even suggest query optimizations by analyzing execution plans.",
                codeExample: `-- Prompt: "Write a query to find users whose spending increased
-- 50% month-over-month for 3 consecutive months"

WITH monthly_spend AS (
    SELECT
        user_id,
        DATE_TRUNC('month', order_date) AS month,
        SUM(amount) AS total_spend
    FROM orders
    GROUP BY 1, 2
),
with_growth AS (
    SELECT *,
        LAG(total_spend) OVER (PARTITION BY user_id ORDER BY month) AS prev_spend,
        (total_spend - LAG(total_spend) OVER (PARTITION BY user_id ORDER BY month))
            / NULLIF(LAG(total_spend) OVER (PARTITION BY user_id ORDER BY month), 0) AS growth_rate
    FROM monthly_spend
),
consecutive AS (
    SELECT user_id, month, growth_rate,
        SUM(CASE WHEN growth_rate >= 0.5 THEN 0 ELSE 1 END)
            OVER (PARTITION BY user_id ORDER BY month) AS grp
    FROM with_growth
)
SELECT DISTINCT user_id
FROM consecutive
WHERE growth_rate >= 0.5
GROUP BY user_id, grp
HAVING COUNT(*) >= 3;`
            },
            {
                subtitle: "Pipeline Code Generation",
                text: "Copilots can generate boilerplate for Airflow DAGs, Spark jobs, dbt models, and data quality checks. The key is providing clear context about your data schema and requirements in comments.",
            },
            {
                subtitle: "Debugging & Root Cause Analysis",
                text: "Paste error logs and pipeline code to AI for root cause analysis. Copilots are particularly good at identifying common issues like: serialization errors, memory issues, join skew, and configuration mistakes.",
            },
            {
                subtitle: "Best Practices for Using AI Copilots",
                text: "1. Always REVIEW generated code — AI can produce plausible-looking but incorrect SQL\n2. Provide schema context in comments before asking for queries\n3. Ask for explanations alongside code to verify correctness\n4. Use AI for boilerplate, not for complex business logic without review\n5. Never paste production credentials or PII into AI tools",
            }
        ],
        tools: ["GitHub Copilot", "Gemini Code Assist", "Cursor", "ChatGPT", "Claude"],
        tags: ["Copilot", "Code Generation", "Productivity"]
    },
    {
        id: "rag",
        title: "RAG & Vector Pipelines",
        icon: "Database",
        description: "Building data pipelines for Retrieval-Augmented Generation — the architecture that grounds LLMs in your organization's data.",
        content: [
            {
                subtitle: "What is RAG?",
                text: "Retrieval-Augmented Generation augments LLM responses with relevant context from your own data. Instead of fine-tuning the model, you retrieve relevant documents at query time and include them in the prompt. This is cheaper, more controllable, and keeps data private.",
            },
            {
                subtitle: "RAG Pipeline Architecture",
                text: "1. **Document Ingestion:** Extract text from PDFs, web pages, databases, Confluence, Slack\n2. **Chunking:** Split documents into optimal-sized chunks (500-1000 tokens)\n3. **Embedding:** Convert chunks to vector representations using embedding models\n4. **Vector Storage:** Store embeddings in a vector database for similarity search\n5. **Retrieval:** At query time, embed the user's question and find similar chunks\n6. **Generation:** Send question + retrieved context to LLM for answer generation",
            },
            {
                subtitle: "Chunking Strategies",
                text: "Chunking is the most impactful design decision in RAG:\n- **Fixed-size:** Simple but may split mid-sentence\n- **Recursive:** Splits by paragraph, then sentence, then character\n- **Semantic:** Uses embeddings to find natural breakpoints\n- **By heading:** Preserves document structure (best for technical docs)\n- **Sliding window:** Overlapping chunks preserve context across boundaries",
            },
            {
                subtitle: "Vector Database Options",
                text: "- **Pinecone:** Fully managed, easiest to start with\n- **Weaviate:** Open-source, supports hybrid search (vector + keyword)\n- **Milvus:** High-performance, open-source, good for large-scale\n- **pgvector:** PostgreSQL extension — great if you already use Postgres\n- **Chroma:** Lightweight, developer-friendly, good for prototyping",
                codeExample: `# RAG with pgvector + LangChain
from langchain_community.vectorstores import PGVector
from langchain_openai import OpenAIEmbeddings
from langchain.text_splitter import RecursiveCharacterTextSplitter

# 1. Chunk documents
splitter = RecursiveCharacterTextSplitter(
    chunk_size=800, chunk_overlap=200
)
chunks = splitter.split_documents(documents)

# 2. Store in pgvector
vectorstore = PGVector.from_documents(
    chunks,
    embedding=OpenAIEmbeddings(),
    connection_string="postgresql://...",
    collection_name="knowledge_base"
)

# 3. Retrieve & generate
retriever = vectorstore.as_retriever(search_kwargs={"k": 5})
docs = retriever.invoke("How do we handle schema evolution?")
# Pass docs + question to LLM for answer generation`
            }
        ],
        tools: ["LangChain", "LlamaIndex", "Pinecone", "Weaviate", "pgvector", "Chroma"],
        tags: ["RAG", "Vectors", "Embeddings", "LLM"]
    },
    {
        id: "context-engineering",
        title: "Context Engineering for LLMs",
        icon: "Layers",
        description: "Designing data systems that provide the right context to LLM applications — the emerging discipline that sits between data engineering and AI engineering.",
        content: [
            {
                subtitle: "What is Context Engineering?",
                text: "Context engineering is the practice of designing systems that dynamically provide the right information, at the right time, in the right format to an AI model. It's NOT just RAG — it encompasses knowledge graphs, tool calling, conversation memory, and structured data retrieval.",
            },
            {
                subtitle: "The Context Stack",
                text: "1. **System Prompt:** Static instructions and persona definition\n2. **Knowledge Context:** Retrieved documents, database records, APIs\n3. **Tool Context:** Available functions the model can call\n4. **Conversation History:** Previous messages and context window management\n5. **User Context:** User profile, permissions, preferences\n\nData engineers build the infrastructure that powers layers 2-5.",
            },
            {
                subtitle: "Why DEs Should Care",
                text: "Every enterprise AI application needs data infrastructure:\n- RAG needs vector pipelines\n- Agents need real-time data APIs\n- Chatbots need conversation storage\n- AI analytics need semantic layers\n\nData engineers who understand context engineering are the most valuable hires in 2026.",
            },
            {
                subtitle: "Design Patterns",
                text: "- **Retrieval Router:** Route queries to different data sources (vectors, SQL, APIs) based on intent\n- **Context Window Optimization:** Compress and prioritize context to fit token limits\n- **Hybrid Search:** Combine vector similarity with keyword/metadata filtering\n- **Guardrails Pipeline:** Filter PII, validate outputs, enforce policies before serving to users",
            }
        ],
        tools: ["LangChain", "LlamaIndex", "Semantic Kernel", "DSPy", "Custom APIs"],
        tags: ["Context", "LLM", "Architecture", "AI"]
    },
    {
        id: "agentic",
        title: "Agentic DataOps",
        icon: "Bot",
        description: "Autonomous AI agents that monitor, diagnose, and self-heal data pipelines — the frontier of AI in data engineering.",
        content: [
            {
                subtitle: "What are Data Agents?",
                text: "Agentic DataOps uses AI agents (LLMs with tool access) to autonomously perform operational tasks: monitoring pipeline health, diagnosing failures, executing remediation steps, and even optimizing pipeline performance without human intervention.",
            },
            {
                subtitle: "Agent Capabilities in 2026",
                text: "- **Alert Triage:** Agent reads alert, queries logs, identifies root cause, and drafts incident report\n- **Auto-Remediation:** Agent detects stale data, triggers backfill DAG, validates results\n- **Query Optimization:** Agent analyzes slow queries, suggests indexes/clustering, estimates cost savings\n- **Schema Change Management:** Agent detects upstream schema changes, assesses downstream impact, creates migration PRs\n- **Documentation Agent:** Monitors code changes and auto-updates data documentation",
            },
            {
                subtitle: "Architecture Pattern",
                text: "1. **Observation:** Agent monitors dashboards, alerts, logs via APIs\n2. **Analysis:** Agent uses LLM reasoning to diagnose the situation\n3. **Planning:** Agent creates an action plan with human-in-the-loop approval\n4. **Execution:** Agent runs approved actions via tool calling (Airflow API, SQL, Git)\n5. **Learning:** Agent stores outcomes for future reference\n\nKey principle: Start with 'agent suggests, human approves' before moving to full autonomy.",
            },
            {
                subtitle: "Getting Started",
                text: "Build a simple agent that can:\n1. Check Airflow DAG status via API\n2. Read logs from failed tasks\n3. Query data quality metrics\n4. Write a Slack message with diagnosis and recommended action\n\nThis is achievable in 2-3 days with LangChain + OpenAI function calling.",
            }
        ],
        tools: ["LangChain Agents", "CrewAI", "AutoGen", "OpenAI Function Calling", "Airflow API"],
        tags: ["Agents", "Automation", "Self-Healing", "DataOps"]
    },
    {
        id: "prompting",
        title: "Prompt Engineering for Data Engineers",
        icon: "MessageSquare",
        description: "Effective prompting techniques specifically for data engineering tasks — SQL generation, schema design, debugging, and documentation.",
        content: [
            {
                subtitle: "Schema-First Prompting",
                text: "Always provide the database schema BEFORE asking SQL questions. The model needs context to generate correct queries.",
                codeExample: `-- Effective prompt structure:
-- 1. Provide schema
"""
Tables:
- orders(order_id INT PK, user_id INT FK, order_date DATE, total DECIMAL, status VARCHAR)
- users(user_id INT PK, name VARCHAR, country VARCHAR, signup_date DATE)
- order_items(item_id INT PK, order_id INT FK, product_id INT, qty INT, price DECIMAL)

Relationships: orders.user_id -> users.user_id, order_items.order_id -> orders.order_id
"""

-- 2. Ask specific question
"Write a query to find the top 10 users by total revenue in 2024,
including their country and number of unique products purchased.
Use CTEs for readability. Target: PostgreSQL."`
            },
            {
                subtitle: "Debugging with Context",
                text: "When debugging with AI, provide:\n1. The code that's failing\n2. The exact error message\n3. What you expected to happen\n4. What actually happened\n5. Any relevant configuration\n\nThe more context, the better the diagnosis.",
            },
            {
                subtitle: "Code Review Prompts",
                text: "Ask AI to review your data pipeline code for:\n- 'Review for idempotency issues'\n- 'Check for potential data quality problems'\n- 'Identify performance bottlenecks in this Spark job'\n- 'What failure modes am I not handling?'\n- 'Suggest improvements for testability'\n\nThese targeted prompts produce much better results than 'review my code'.",
            },
            {
                subtitle: "Documentation Generation",
                text: "AI excels at generating documentation from code:\n- dbt model descriptions from SQL\n- README files from project structure\n- Data dictionaries from schemas\n- Architecture decision records from commit history\n\nTip: Generate first draft with AI, then edit for accuracy. NEVER publish AI-generated docs without review.",
            }
        ],
        tools: ["ChatGPT", "Claude", "Gemini", "GitHub Copilot Chat", "Cursor"],
        tags: ["Prompting", "Productivity", "SQL", "Documentation"]
    }
];
