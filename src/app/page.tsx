import { PipelineDiagram } from "@/components/visualization/PipelineDiagram";

export default function Home() {
  return (
    <main className="min-h-screen p-4 md:p-8 overflow-x-hidden">
      {/* Header Section */}
      <header className="text-center mb-16 relative z-10">
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-100 mb-3 tracking-tight">
          Modern Data Engineering Stack
        </h1>
        <p className="text-slate-500 text-sm md:text-base">
          End-to-End Pipeline Flow & Process Description
        </p>
      </header>

      {/* Pipeline Visualization Container */}
      <div className="max-w-[1400px] mx-auto relative">
        <PipelineDiagram />
      </div>

      {/* Footer / Call to Action */}
      <footer className="mt-20 text-center text-slate-600 text-sm font-mono py-10 border-t border-slate-800/50">
        <p>© 2024 Data Engineering Learning Hub</p>
      </footer>
    </main>
  );
}
