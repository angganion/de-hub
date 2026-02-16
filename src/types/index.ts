export type ToolCategory =
    | "Orchestration"
    | "Ingestion/Streaming"
    | "Processing"
    | "Storage/Table Format"
    | "Transformation"
    | "Cloud Platforms & Managed Services"
    | "Cloud Storage"
    | "BI/Visualization"
    | "Infrastructure"
    | "Data Quality"
    | "Sources";

export interface Tool {
    id: string;
    name: string;
    tagline: string;
    description: string;
    category: ToolCategory;
    slug: string;
    icon: string; // Lucide icon name
    color: string; // Tailwind color class or hex
    website?: string;
    features: string[];
    useCases: string[];
    pros: string[];
    cons: string[];
    codeSnippet?: string;
    alternatives: string[];
    learningResources: { title: string; url: string }[];
    // Extended fields for richer detail pages
    architecture?: string; // How the tool works internally
    keyCommands?: { command: string; description: string }[]; // Important CLI/API commands
    interviewQuestions?: { question: string; answer: string }[]; // Common interview Q&A
    realWorldExample?: string; // Practical real-world scenario
    bestPractices?: string[]; // Dos and Don'ts
    keyConcepts?: { term: string; explanation: string }[]; // Important terminology
}

export interface PipelineNode {
    id: string;
    toolId: string;
    x: number; // Percentage or absolute for SVG
    y: number;
    label?: string;
    subLabel?: string;
}

export interface PipelineConnection {
    from: string; // Node ID
    to: string; // Node ID
    label?: string;
    subLabel?: string;
    color?: string;
    isDashed?: boolean;
}

export interface RoadmapSkill {
    name: string;
    description: string;
    difficulty: "Easy" | "Medium" | "Hard";
    estimatedTime: string;
    resources: { name: string; url: string }[];
}

export interface RoadmapPhase {
    title: string;
    description: string;
    skills: RoadmapSkill[];
}

export interface ArchitecturePattern {
    id: string;
    title: string;
    description: string;
    pros: string[];
    cons: string[];
    whenToUse: string;
    diagram?: string; // Mermaid diagram string
    visualData?: any; // For custom diagrams
}

export interface GlossaryTerm {
    term: string;
    definition: string;
    example?: string;
    category: string;
}

// Pipeline Layer types for the interactive pipeline diagram
export interface PipelineLayerTool {
    name: string;
    description: string;
    whenToUse: string;
    slug?: string; // links to /tools/[slug] if available
}

export interface PipelineLayerConcept {
    term: string;
    explanation: string;
}

export interface PipelineLayer {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    icon: string; // Lucide icon name
    color: string; // Tailwind color token (e.g. "blue")
    tools: PipelineLayerTool[];
    concepts: PipelineLayerConcept[];
    codeSnippet: string;
    codeLanguage: string;
    bestPractices: string[];
}

export interface PipelinePatternStep {
    label: string;
    color: string; // Tailwind color token
    description?: string;
    technology?: string;
    icon?: string;
}

export interface PipelinePattern {
    id: string;
    title: string;
    subtitle: string;
    description: string;
    icon: string;
    color: string;
    steps: PipelinePatternStep[];
    codeSnippet: string;
    codeLanguage: string;
    tools: string[];
}
