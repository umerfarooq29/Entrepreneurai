"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MessageSquare,
  Compass,
  Hammer,
  ShieldCheck,
  ArrowRight,
  Sparkles,
  TrendingUp,
  Users,
  FileCheck,
  Menu,
  X,
} from "lucide-react";

const features = [
  {
    icon: Compass,
    title: "Find Your Path",
    description: "Discover the perfect business model based on your skills, budget, and goals. Get personalized recommendations.",
    href: "/paths",
    color: "bg-emerald-100 text-emerald-700",
  },
  {
    icon: Hammer,
    title: "Build Your Business",
    description: "Create comprehensive business plans with step-by-step guidance, financial projections, and milestones.",
    href: "/build",
    color: "bg-blue-100 text-blue-700",
  },
  {
    icon: ShieldCheck,
    title: "Legal Compliance",
    description: "Check your business documents for legal compliance. Get actionable suggestions to stay protected.",
    href: "/legal",
    color: "bg-amber-100 text-amber-700",
  },
  {
    icon: MessageSquare,
    title: "AI Chat Assistant",
    description: "Chat with our intelligent assistant anytime for guidance on entrepreneurship, strategy, and operations.",
    href: "/chat",
    color: "bg-violet-100 text-violet-700",
  },
];

const stats = [
  { icon: TrendingUp, label: "Business Paths", value: "6+" },
  { icon: Users, label: "Entrepreneurs Helped", value: "1000+" },
  { icon: FileCheck, label: "Documents Checked", value: "500+" },
  { icon: Sparkles, label: "AI Responses", value: "10K+" },
];

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-slate-900">EntrepreneurAI</span>
            </Link>
            
            <div className="hidden md:flex items-center gap-1">
              <Link href="/paths" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                Paths
              </Link>
              <Link href="/build" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                Build
              </Link>
              <Link href="/legal" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors">
                Legal
              </Link>
              <Link href="/chat" className="ml-2 px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-lg transition-colors">
                Start Chat
              </Link>
            </div>

            <button
              className="md:hidden p-2 text-slate-600 hover:text-slate-900"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-slate-200 px-4 py-3 space-y-1">
            <Link href="/paths" className="block px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">
              Paths
            </Link>
            <Link href="/build" className="block px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">
              Build
            </Link>
            <Link href="/legal" className="block px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">
              Legal
            </Link>
            <Link href="/chat" className="block px-4 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50 rounded-lg">
              Start Chat
            </Link>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-50 via-white to-emerald-50" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center max-w-3xl mx-auto"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-full text-sm font-medium mb-6">
              <Sparkles className="w-4 h-4" />
              Your AI Business Companion
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 tracking-tight mb-6">
              Build Your Dream Business{" "}
              <span className="text-indigo-600">With Confidence</span>
            </h1>
            <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed">
              From choosing the right path to building your business plan and ensuring legal compliance, 
              our AI-powered platform guides you every step of the way.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/chat"
                className="inline-flex items-center gap-2 px-8 py-4 bg-indigo-600 text-white font-semibold rounded-xl hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-200"
              >
                <MessageSquare className="w-5 h-5" />
                Start Chatting
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/paths"
                className="inline-flex items-center gap-2 px-8 py-4 bg-white text-slate-700 font-semibold rounded-xl border-2 border-slate-200 hover:border-slate-300 hover:bg-slate-50 transition-colors"
              >
                <Compass className="w-5 h-5" />
                Explore Paths
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-y border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="text-center"
              >
                <div className="inline-flex items-center justify-center w-12 h-12 bg-indigo-50 rounded-xl mb-3">
                  <stat.icon className="w-6 h-6 text-indigo-600" />
                </div>
                <div className="text-3xl font-bold text-slate-900">{stat.value}</div>
                <div className="text-sm text-slate-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 mb-4">
              Everything You Need to Succeed
            </h2>
            <p className="text-lg text-slate-600 max-w-2xl mx-auto">
              Our comprehensive platform covers all aspects of starting and growing your business.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <Link
                  href={feature.href}
                  className="group block bg-white rounded-2xl p-8 border border-slate-200 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-100 transition-all duration-300"
                >
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl ${feature.color} mb-6`}>
                    <feature.icon className="w-7 h-7" />
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-indigo-600 transition-colors">
                    {feature.title}
                  </h3>
                  <p className="text-slate-600 leading-relaxed mb-4">
                    {feature.description}
                  </p>
                  <div className="inline-flex items-center gap-2 text-sm font-semibold text-indigo-600">
                    Get Started
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-indigo-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-white mb-6">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-indigo-100 mb-10">
            Join thousands of entrepreneurs who have used EntrepreneurAI to build successful businesses.
            Your path to success starts with a single conversation.
          </p>
          <Link
            href="/chat"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors shadow-lg"
          >
            <MessageSquare className="w-5 h-5" />
            Chat with EntrepreneurAI
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-lg font-bold text-white">EntrepreneurAI</span>
            </div>
            <div className="flex items-center gap-6 text-sm">
              <Link href="/paths" className="hover:text-white transition-colors">Paths</Link>
              <Link href="/build" className="hover:text-white transition-colors">Build</Link>
              <Link href="/legal" className="hover:text-white transition-colors">Legal</Link>
              <Link href="/chat" className="hover:text-white transition-colors">Chat</Link>
            </div>
            <p className="text-sm">Built for entrepreneurs, by entrepreneurs.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
