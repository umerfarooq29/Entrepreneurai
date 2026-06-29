"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  Compass,
  DollarSign,
  Calendar,
  CheckCircle2,
  AlertTriangle,
  ChevronDown,
  ChevronUp,
  Loader2,
  Filter,
} from "lucide-react";

interface BusinessPath {
  id: number;
  name: string;
  category: string;
  description: string;
  requirements: string;
  steps: string[];
  estimatedBudget: string | null;
  timeline: string | null;
  legalConsiderations: string | null;
}

export default function PathsPage() {
  const [paths, setPaths] = useState<BusinessPath[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedPath, setSelectedPath] = useState<BusinessPath | null>(null);
  const [expandedSteps, setExpandedSteps] = useState<number | null>(null);
  const [filter, setFilter] = useState("all");

  useEffect(() => {
    fetchPaths();
  }, []);

  const fetchPaths = async () => {
    try {
      const res = await fetch("/api/paths");
      const data = await res.json();
      setPaths(data);
    } catch (err) {
      console.error("Failed to fetch paths:", err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ["all", ...Array.from(new Set(paths.map((p) => p.category)))];
  const filteredPaths = filter === "all" ? paths : paths.filter((p) => p.category === filter);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-4">
            <Link href="/" className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
              <ArrowLeft className="w-5 h-5" />
            </Link>
            <div>
              <div className="flex items-center gap-2">
                <Compass className="w-6 h-6 text-indigo-600" />
                <h1 className="text-2xl font-bold text-slate-900">Business Paths</h1>
              </div>
              <p className="text-slate-600 mt-1">Explore proven business models and find your perfect fit</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Filter */}
        <div className="flex items-center gap-3 mb-8">
          <Filter className="w-5 h-5 text-slate-500" />
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  filter === cat
                    ? "bg-indigo-600 text-white"
                    : "bg-white text-slate-600 border border-slate-200 hover:border-indigo-300"
                }`}
              >
                {cat === "all" ? "All Categories" : cat}
              </button>
            ))}
          </div>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPaths.map((path, index) => (
              <motion.div
                key={path.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <button
                  onClick={() => setSelectedPath(path)}
                  className="w-full text-left bg-white rounded-2xl p-6 border border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100 transition-all duration-300 group"
                >
                  <div className="flex items-start justify-between mb-4">
                    <span className="inline-flex items-center px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold">
                      {path.category}
                    </span>
                    <Sparkles className="w-5 h-5 text-slate-300 group-hover:text-indigo-400 transition-colors" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2 group-hover:text-indigo-600 transition-colors">
                    {path.name}
                  </h3>
                  <p className="text-sm text-slate-600 mb-4 line-clamp-3">
                    {path.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm">
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <DollarSign className="w-4 h-4" />
                      <span>{path.estimatedBudget}</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-500">
                      <Calendar className="w-4 h-4" />
                      <span>{path.timeline}</span>
                    </div>
                  </div>
                </button>
              </motion.div>
            ))}
          </div>
        )}
      </div>

      {/* Path Detail Modal */}
      {selectedPath && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="p-6 border-b border-slate-200">
              <div className="flex items-start justify-between">
                <div>
                  <span className="inline-flex items-center px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-semibold mb-3">
                    {selectedPath.category}
                  </span>
                  <h2 className="text-2xl font-bold text-slate-900">{selectedPath.name}</h2>
                </div>
                <button
                  onClick={() => setSelectedPath(null)}
                  className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                >
                  <ChevronDown className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-6 space-y-6">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Description</h3>
                <p className="text-slate-600 leading-relaxed">{selectedPath.description}</p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-emerald-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-emerald-700 font-semibold mb-1">
                    <DollarSign className="w-4 h-4" />
                    Estimated Budget
                  </div>
                  <p className="text-emerald-800">{selectedPath.estimatedBudget}</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-blue-700 font-semibold mb-1">
                    <Calendar className="w-4 h-4" />
                    Timeline
                  </div>
                  <p className="text-blue-800">{selectedPath.timeline}</p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Requirements</h3>
                <p className="text-slate-600">{selectedPath.requirements}</p>
              </div>

              <div>
                <h3 className="font-semibold text-slate-900 mb-3">Key Steps</h3>
                <div className="space-y-2">
                  {selectedPath.steps.map((step, i) => (
                    <button
                      key={i}
                      onClick={() => setExpandedSteps(expandedSteps === i ? null : i)}
                      className="w-full text-left"
                    >
                      <div className="flex items-start gap-3 p-3 bg-slate-50 rounded-lg hover:bg-slate-100 transition-colors">
                        <div className="w-6 h-6 bg-indigo-600 text-white rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0 mt-0.5">
                          {i + 1}
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-slate-700">{step}</p>
                        </div>
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 flex-shrink-0 mt-0.5" />
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {selectedPath.legalConsiderations && (
                <div className="bg-amber-50 rounded-xl p-4">
                  <div className="flex items-center gap-2 text-amber-700 font-semibold mb-2">
                    <AlertTriangle className="w-4 h-4" />
                    Legal Considerations
                  </div>
                  <p className="text-amber-800 text-sm">{selectedPath.legalConsiderations}</p>
                </div>
              )}

              <div className="flex gap-3 pt-4">
                <Link
                  href="/build"
                  onClick={() => setSelectedPath(null)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
                >
                  Build This Business
                </Link>
                <Link
                  href="/chat"
                  onClick={() => setSelectedPath(null)}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-indigo-300 transition-colors"
                >
                  Ask Questions
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
