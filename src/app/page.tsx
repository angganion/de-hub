import { PipelineDiagram } from "@/components/visualization/PipelineDiagram";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 overflow-x-hidden">
      {/* Header Section */}
      <header className="text-center mb-16 relative z-10">
        <h1 className="text-3xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500 mb-3 tracking-tight">
          Modern Data Engineering Stack
        </h1>
        <p className="text-slate-400 font-mono text-sm md:text-base">
          End-to-End Pipeline Flow & Process Description
        </p>
      </header>

      {/* Pipeline Visualization Container */}
      <div className="max-w-[1400px] mx-auto relative">
        <PipelineDiagram />
      </div>

      {/* Footer / Call to Action */}
      <footer className="mt-20 text-center text-slate-500 text-sm font-mono py-10 border-t border-slate-800">
        <p>© 2024 Data Engineering Learning Hub • Explore to Learn</p>
      </footer>
    </main>
  );
}
