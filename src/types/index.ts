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
