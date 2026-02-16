"use client";

import { useState } from "react";
import { BOOKS } from "@/lib/constants/books";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";
import { BookOpen, ChevronDown, ChevronUp, Sparkles, GraduationCap } from "lucide-react";

export default function BooksPage() {
    const [expandedBook, setExpandedBook] = useState<string>("ddia");
    const [expandedChapter, setExpandedChapter] = useState<number | null>(null);

    const activeBook = BOOKS.find(b => b.id === expandedBook) || BOOKS[0];

    return (
        <div className="container mx-auto px-4 py-12">
            <SectionHeader
                title="Book Notes & Study Guides"
                subtitle="Chapter-by-chapter summaries of the 3 canonical data engineering books — with key takeaways and interview relevance for each chapter."
                gradient="from-amber-400 to-orange-600"
            />

            {/* Book Selector */}
            <div className="max-w-5xl mx-auto mb-8 grid sm:grid-cols-3 gap-3">
                {BOOKS.map(book => (
                    <button
                        key={book.id}
                        onClick={() => { setExpandedBook(book.id); setExpandedChapter(null); }}
                        className={cn(
                            "text-left p-4 rounded-xl border transition-all",
                            expandedBook === book.id
                                ? "bg-amber-900/20 border-amber-700/50 shadow-lg shadow-amber-900/10"
                                : "bg-slate-900/50 border-slate-800 hover:border-slate-600"
                        )}
                    >
                        <div className="flex items-start gap-3">
                            <BookOpen className={cn("w-5 h-5 flex-shrink-0 mt-0.5", expandedBook === book.id ? "text-amber-400" : "text-slate-500")} />
                            <div>
                                <h3 className={cn("text-xs font-bold mb-0.5", expandedBook === book.id ? "text-amber-300" : "text-slate-300")}>
                                    {book.title}
                                </h3>
                                <p className="text-[10px] text-slate-500">{book.author} ({book.year})</p>
                            </div>
                        </div>
                    </button>
                ))}
            </div>

            {/* Active Book Content */}
            <div className="max-w-5xl mx-auto">
                <GlassPanel className="mb-6">
                    <p className="text-xs text-slate-300 leading-relaxed">{activeBook.description}</p>
                    <div className="flex flex-wrap gap-1.5 mt-3">
                        {activeBook.tags.map(t => (
                            <span key={t} className="text-[10px] text-amber-300/70 bg-amber-900/20 px-2 py-0.5 rounded border border-amber-800/30">
                                {t}
                            </span>
                        ))}
                    </div>
                </GlassPanel>

                {/* Chapters */}
                <div className="space-y-3">
                    {activeBook.chapters.map((chapter) => {
                        const isExpanded = expandedChapter === chapter.number;
                        return (
                            <motion.div
                                key={`${activeBook.id}-${chapter.number}`}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.2 }}
                            >
                                <GlassPanel className="p-0 overflow-hidden border-slate-800">
                                    <button
                                        onClick={() => setExpandedChapter(isExpanded ? null : chapter.number)}
                                        className="w-full text-left p-5 hover:bg-slate-800/20 transition-colors"
                                    >
                                        <div className="flex items-center justify-between gap-4">
                                            <div className="flex items-center gap-3">
                                                <span className="text-lg font-bold text-slate-700 font-mono w-8">
                                                    {String(chapter.number).padStart(2, "0")}
                                                </span>
                                                <h3 className="text-sm font-bold text-slate-100">{chapter.title}</h3>
                                            </div>
                                            {isExpanded
                                                ? <ChevronUp className="w-4 h-4 text-slate-500 flex-shrink-0" />
                                                : <ChevronDown className="w-4 h-4 text-slate-500 flex-shrink-0" />
                                            }
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: "auto", opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.3 }}
                                                className="overflow-hidden"
                                            >
                                                <div className="border-t border-slate-800 p-5 space-y-5">
                                                    <p className="text-xs text-slate-300 leading-relaxed">
                                                        {chapter.summary}
                                                    </p>

                                                    <div>
                                                        <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                                                            <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Key Takeaways
                                                        </h4>
                                                        <ul className="space-y-2">
                                                            {chapter.keyTakeaways.map((t, i) => (
                                                                <li key={i} className="text-[11px] text-slate-400 flex items-start gap-2">
                                                                    <span className="mt-1.5 w-1 h-1 rounded-full bg-amber-500 flex-shrink-0" />
                                                                    {t}
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>

                                                    <div className="bg-cyan-950/20 border border-cyan-900/30 rounded-lg p-4">
                                                        <h4 className="text-xs font-bold text-cyan-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                                                            <GraduationCap className="w-3.5 h-3.5" /> Interview Relevance
                                                        </h4>
                                                        <p className="text-[11px] text-cyan-200/70 leading-relaxed">
                                                            {chapter.interviewRelevance}
                                                        </p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </GlassPanel>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
