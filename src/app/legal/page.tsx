"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  Sparkles,
  ShieldCheck,
  Upload,
  AlertTriangle,
  CheckCircle2,
  XCircle,
  Info,
  Loader2,
  FileText,
  Trash2,
  ChevronDown,
  ChevronUp,
  Scale,
} from "lucide-react";

interface Document {
  id: number;
  name: string;
  type: string;
  content: string;
  createdAt: string;
}

interface LegalCheck {
  id: number;
  documentId: number;
  status: string;
  score: number;
  findings: { issue: string; severity: "high" | "medium" | "low"; suggestion: string }[] | null;
  checkedAt: string;
}

const documentTypes = [
  { value: "privacy_policy", label: "Privacy Policy" },
  { value: "terms_of_service", label: "Terms of Service" },
  { value: "contract", label: "Contract / Agreement" },
  { value: "business_registration", label: "Business Registration" },
  { value: "other", label: "Other Document" },
];

export default function LegalPage() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [checks, setChecks] = useState<LegalCheck[]>([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedCheck, setSelectedCheck] = useState<LegalCheck | null>(null);
  const [selectedDoc, setSelectedDoc] = useState<Document | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    type: "privacy_policy",
    content: "",
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const res = await fetch("/api/legal-check");
      const data = await res.json();
      setDocuments(data.documents || []);
      setChecks(data.checks || []);
    } catch (err) {
      console.error("Failed to fetch legal data:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setAnalyzing(true);

    try {
      const res = await fetch("/api/legal-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.document && data.check) {
        setDocuments([data.document, ...documents]);
        setChecks([data.check, ...checks]);
        setShowForm(false);
        setFormData({ name: "", type: "privacy_policy", content: "" });
        setSelectedCheck(data.check);
        setSelectedDoc(data.document);
      }
    } catch (err) {
      console.error("Failed to analyze document:", err);
    } finally {
      setAnalyzing(false);
    }
  };

  const getCheckForDocument = (docId: number) => {
    return checks.find((c) => c.documentId === docId);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case "high":
        return "bg-red-50 text-red-700 border-red-200";
      case "medium":
        return "bg-amber-50 text-amber-700 border-amber-200";
      case "low":
        return "bg-blue-50 text-blue-700 border-blue-200";
      default:
        return "bg-slate-50 text-slate-700 border-slate-200";
    }
  };

  const getSeverityIcon = (severity: string) => {
    switch (severity) {
      case "high":
        return <XCircle className="w-4 h-4 text-red-500" />;
      case "medium":
        return <AlertTriangle className="w-4 h-4 text-amber-500" />;
      case "low":
        return <Info className="w-4 h-4 text-blue-500" />;
      default:
        return <Info className="w-4 h-4 text-slate-500" />;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 80) return "text-emerald-600";
    if (score >= 50) return "text-amber-600";
    return "text-red-600";
  };

  const getScoreBg = (score: number) => {
    if (score >= 80) return "bg-emerald-100";
    if (score >= 50) return "bg-amber-100";
    return "bg-red-100";
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "compliant":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-100 text-emerald-700 rounded-full text-xs font-semibold">
            <CheckCircle2 className="w-3 h-3" />
            Compliant
          </span>
        );
      case "needs_review":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-amber-100 text-amber-700 rounded-full text-xs font-semibold">
            <AlertTriangle className="w-3 h-3" />
            Needs Review
          </span>
        );
      case "non_compliant":
        return (
          <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-100 text-red-700 rounded-full text-xs font-semibold">
            <XCircle className="w-3 h-3" />
            Non-Compliant
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link href="/" className="p-2 text-slate-500 hover:text-slate-700 hover:bg-slate-100 rounded-lg transition-colors">
                <ArrowLeft className="w-5 h-5" />
              </Link>
              <div>
                <div className="flex items-center gap-2">
                  <Scale className="w-6 h-6 text-indigo-600" />
                  <h1 className="text-2xl font-bold text-slate-900">Legal Compliance Checker</h1>
                </div>
                <p className="text-slate-600 mt-1">Analyze your business documents for legal compliance and get actionable recommendations</p>
              </div>
            </div>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 text-white font-medium rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Check Document
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 text-indigo-600 animate-spin" />
          </div>
        ) : documents.length === 0 && !showForm ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-2xl mb-4">
              <ShieldCheck className="w-8 h-8 text-indigo-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900 mb-2">No Documents Checked Yet</h2>
            <p className="text-slate-600 mb-6">Upload your business documents to check for legal compliance</p>
            <button
              onClick={() => setShowForm(true)}
              className="inline-flex items-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
            >
              <Upload className="w-4 h-4" />
              Check Your First Document
            </button>
          </div>
        ) : (
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Documents List */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-sm font-semibold text-slate-500 uppercase tracking-wider mb-4">Checked Documents</h2>
              {documents.map((doc, index) => {
                const check = getCheckForDocument(doc.id);
                return (
                  <motion.div
                    key={doc.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <button
                      onClick={() => {
                        setSelectedCheck(check || null);
                        setSelectedDoc(doc);
                      }}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        selectedDoc?.id === doc.id
                          ? "bg-indigo-50 border-indigo-300 shadow-md"
                          : "bg-white border-slate-200 hover:border-indigo-300 hover:shadow-sm"
                      }`}
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <FileText className="w-4 h-4 text-slate-400" />
                          <span className="font-medium text-slate-900 text-sm">{doc.name}</span>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs text-slate-500 capitalize">
                          {doc.type.replace("_", " ")}
                        </span>
                        {check && getStatusBadge(check.status)}
                      </div>
                      {check && (
                        <div className="mt-3">
                          <div className="flex items-center justify-between text-xs mb-1">
                            <span className="text-slate-500">Compliance Score</span>
                            <span className={`font-bold ${getScoreColor(check.score)}`}>{check.score}/100</span>
                          </div>
                          <div className="w-full bg-slate-100 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full transition-all ${
                                check.score >= 80 ? "bg-emerald-500" : check.score >= 50 ? "bg-amber-500" : "bg-red-500"
                              }`}
                              style={{ width: `${check.score}%` }}
                            />
                          </div>
                        </div>
                      )}
                    </button>
                  </motion.div>
                );
              })}
            </div>

            {/* Check Detail */}
            <div className="lg:col-span-2">
              {selectedCheck && selectedDoc ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white rounded-2xl border border-slate-200 overflow-hidden"
                >
                  <div className="p-6 border-b border-slate-200">
                    <div className="flex items-start justify-between">
                      <div>
                        <h2 className="text-xl font-bold text-slate-900">{selectedDoc.name}</h2>
                        <div className="flex items-center gap-3 mt-2">
                          <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-xs font-semibold capitalize">
                            {selectedDoc.type.replace("_", " ")}
                          </span>
                          {getStatusBadge(selectedCheck.status)}
                        </div>
                      </div>
                      <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${getScoreBg(selectedCheck.score)}`}>
                        <span className={`text-2xl font-bold ${getScoreColor(selectedCheck.score)}`}>
                          {selectedCheck.score}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2">
                      <Scale className="w-5 h-5 text-indigo-600" />
                      Findings & Recommendations
                    </h3>

                    {selectedCheck.findings && selectedCheck.findings.length > 0 ? (
                      <div className="space-y-4">
                        {selectedCheck.findings.map((finding, i) => (
                          <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className={`p-4 rounded-xl border ${getSeverityColor(finding.severity)}`}
                          >
                            <div className="flex items-start gap-3">
                              <div className="flex-shrink-0 mt-0.5">
                                {getSeverityIcon(finding.severity)}
                              </div>
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <h4 className="font-semibold text-sm">{finding.issue}</h4>
                                  <span className={`px-2 py-0.5 rounded-full text-xs font-medium uppercase ${
                                    finding.severity === "high"
                                      ? "bg-red-200 text-red-800"
                                      : finding.severity === "medium"
                                      ? "bg-amber-200 text-amber-800"
                                      : "bg-blue-200 text-blue-800"
                                  }`}>
                                    {finding.severity}
                                  </span>
                                </div>
                                <p className="text-sm opacity-90">{finding.suggestion}</p>
                              </div>
                            </div>
                          </motion.div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-10">
                        <CheckCircle2 className="w-12 h-12 text-emerald-500 mx-auto mb-3" />
                        <h3 className="text-lg font-semibold text-emerald-700">All Clear!</h3>
                        <p className="text-emerald-600">No issues found in this document.</p>
                      </div>
                    )}

                    <div className="mt-8 p-4 bg-slate-50 rounded-xl">
                      <h4 className="font-semibold text-slate-900 mb-2 flex items-center gap-2">
                        <Info className="w-4 h-4 text-indigo-600" />
                        Document Content Preview
                      </h4>
                      <p className="text-sm text-slate-600 line-clamp-6">{selectedDoc.content}</p>
                    </div>

                    <div className="mt-6 flex gap-3">
                      <Link
                        href="/chat"
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors"
                      >
                        <Sparkles className="w-4 h-4" />
                        Get Legal Advice
                      </Link>
                      <button
                        onClick={() => setShowForm(true)}
                        className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-indigo-300 transition-colors"
                      >
                        <Upload className="w-4 h-4" />
                        Check Another
                      </button>
                    </div>
                  </div>
                </motion.div>
              ) : (
                <div className="flex items-center justify-center h-full min-h-[400px]">
                  <div className="text-center">
                    <ShieldCheck className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-slate-400">Select a document to view compliance analysis</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* New Document Form Modal */}
      {showForm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
          >
            <div className="sticky top-0 bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-900">Check Document Compliance</h2>
              <button
                onClick={() => setShowForm(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
              >
                <ChevronDown className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-6 space-y-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Document Name</label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                  placeholder="e.g., Privacy Policy v1.0"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Document Type</label>
                <select
                  required
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors"
                >
                  {documentTypes.map((type) => (
                    <option key={type.value} value={type.value}>{type.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Document Content</label>
                <p className="text-xs text-slate-500 mb-2">Paste the full text of your document for analysis</p>
                <textarea
                  required
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  rows={12}
                  className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-colors resize-none font-mono text-sm"
                  placeholder="Paste your document content here..."
                />
              </div>

              <div className="bg-amber-50 rounded-xl p-4">
                <div className="flex items-start gap-2">
                  <AlertTriangle className="w-5 h-5 text-amber-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-semibold text-amber-800 text-sm">Disclaimer</h4>
                    <p className="text-amber-700 text-xs mt-1">
                      This tool provides automated analysis for common legal issues but is not a substitute for professional legal advice. 
                      Always consult with a qualified attorney for critical legal decisions.
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={analyzing}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 disabled:opacity-50 transition-colors"
                >
                  {analyzing ? (
                    <>
                      <Loader2 className="w-5 h-5 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-5 h-5" />
                      Check Compliance
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="px-6 py-3 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-slate-300 transition-colors"
                >
                  Cancel
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
