"use client";
import Link from "next/link";
import { ArrowRight, CheckCircle2, MessageSquare, Brain, BarChart3, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export default function LandingPage() {
  const features = [
    {
      title: "AI Analysis",
      desc: "Our AI highlights tradeoffs and gives you a data-driven recommendation.",
      icon: <Brain className="h-6 w-6 text-indigo-400" />,
    },
    {
      title: "Weighted Scoring",
      desc: "Customize criteria weights to see which option truly fits your priorities.",
      icon: <BarChart3 className="h-6 w-6 text-purple-400" />,
    },
    {
      title: "Group Voting",
      desc: "Collaborate with friends or colleagues. See vote counts and preferences.",
      icon: <Users className="h-6 w-6 text-blue-400" />,
    },
    {
      title: "Smart Suggestions",
      desc: "AI-generated pros, cons, and risks based on current trends and data.",
      icon: <Sparkles className="h-6 w-6 text-violet-400" />,
    },
  ];

  return (
    <div className="flex flex-col items-center w-full max-w-7xl">
      {/* Hero Section */}
      <section className="relative w-full py-20 flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 text-indigo-400 text-sm font-medium">
            <Sparkles className="h-4 w-4" />
            <span>AI-Powered Decision Making</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight">
            Make Better Decisions <br />
            <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              In Seconds.
            </span>
          </h1>
          <p className="max-w-[700px] text-lg text-muted-foreground md:text-xl">
            Decision Helper combines AI insights, weighted logic, and team collaboration
            to help you stop second-guessing and start deciding.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
            <Link
              href="/dashboard?new=true"
              className="flex items-center gap-2 bg-primary text-primary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-all hover:scale-105"
            >
              Start Your First Decision
              <ArrowRight className="h-5 w-5" />
            </Link>
            <Link
              href="/dashboard"
              className="flex items-center gap-2 bg-secondary text-secondary-foreground px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-100 transition-all border"
            >
              View Dashboard
            </Link>
          </div>
        </motion.div>

        {/* Floating gradient circles */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 w-full h-[600px] blur-[100px] opacity-20 pointer-events-none">
          <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-indigo-500 rounded-full" />
          <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500 rounded-full" />
        </div>
      </section>

      {/* Features Grid */}
      <section className="w-full py-24 border-t">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="p-6 rounded-2xl border bg-card hover:border-primary/50 transition-colors group"
            >
              <div className="mb-4 p-3 rounded-xl bg-muted w-fit group-hover:scale-110 transition-transform">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.desc}
              </p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="w-full py-24 border-t flex flex-col items-center">
        <div className="text-center mb-16 space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight">How It Works</h2>
          <p className="text-muted-foreground text-lg italic">
            Decide with confidence in 4 simple steps.
          </p>
        </div>
        <div className="relative w-full max-w-4xl">
          <div className="absolute top-0 bottom-0 left-1/2 w-0.5 bg-border hidden md:block" />
          <div className="space-y-16">
            {[
              { step: "01", title: "Create Your Goal", desc: "Define your decision, category, and options.", icon: <CheckCircle2 className="h-8 w-8 text-indigo-500" /> },
              { step: "02", title: "Set Priorities", desc: "Tell us what matters most by weighting your criteria.", icon: <BarChart3 className="h-8 w-8 text-purple-500" /> },
              { step: "03", title: "Invite Collaborators", desc: "Share a link with friends to get their perspective.", icon: <MessageSquare className="h-8 w-8 text-blue-500" /> },
              { step: "04", title: "AI Analysis", desc: "Get an intelligent final recommendation.", icon: <Sparkles className="h-8 w-8 text-pink-500" /> },
            ].map((item, idx) => (
              <div key={idx} className={`relative flex items-center gap-8 ${idx % 2 === 0 ? "md:flex-row-reverse" : ""}`}>
                <div className="w-full md:w-1/2 p-8 rounded-2xl border bg-card shadow-sm">
                  <span className="text-sm font-bold text-primary mb-2 block">{item.step}</span>
                  <h3 className="text-2xl font-bold mb-2">{item.title}</h3>
                  <p className="text-muted-foreground">{item.desc}</p>
                </div>
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 p-2 rounded-full bg-background border z-10">
                  {item.icon}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final Call to Action */}
      <section className="w-full py-24 border-t text-center">
        <div className="bg-gradient-to-br from-indigo-500/10 to-purple-500/10 rounded-3xl p-12 md:p-20 border border-indigo-500/20 shadow-xl overflow-hidden relative">
          <motion.div
            animate={{ 
              backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="absolute inset-0 opacity-30 blur-3xl pointer-events-none bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-gradient"
          />
          <div className="relative z-10 space-y-8">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tight">Ready to Choose?</h2>
            <p className="text-lg text-muted-foreground max-w-xl mx-auto">
              Join thousands of users making intelligent decisions every day.
            </p>
            <Link
              href="/dashboard?new=true"
              className="inline-flex items-center gap-2 bg-primary text-primary-foreground px-10 py-5 rounded-2xl font-bold text-xl hover:opacity-90 transition-all hover:scale-105 shadow-lg shadow-primary/20"
            >
              Get Started for Free
              <Sparkles className="h-6 w-6" />
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-12 border-t mt-auto text-center text-muted-foreground">
        <p>© 2026 Decision Helper. All rights reserved. Powered by AI and your priorities.</p>
      </footer>
    </div>
  );
}
