"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Zap, Shield, Search, Terminal, ArrowRight, CheckCircle2, Cloud, Code2, User } from "lucide-react"
import { motion, Variants } from "framer-motion"
import { useSession } from "next-auth/react"

function Logo({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 34 34"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`shrink-0 ${className}`}
      aria-label="Snippet Master logo"
    >
      <rect width="34" height="34" rx="9" fill="#000000" />
      <circle cx="8" cy="8.5" r="2" fill="#ffffff" opacity="0.35" />
      <path
        d="M9 17.5L13.5 21L9 24.5"
        stroke="#ffffff"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <rect x="16" y="18" width="10" height="2.5" rx="1" fill="#ffffff" className="logo-cursor" opacity="0.75" />
      <rect x="16" y="22.5" width="6" height="2" rx="1" fill="#ffffff" opacity="0.25" />
      <style>{`
        .logo-cursor { animation: logoBlink 1.1s step-start infinite; }
        @keyframes logoBlink { 0%, 100% { opacity: 0.75; } 50% { opacity: 0; } }
      `}</style>
    </svg>
  )
}

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" } }
}

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
}

export default function LandingPage() {
  const { data: session } = useSession()

  return (
    <div className="flex flex-col min-h-screen bg-white text-zinc-950 font-sans selection:bg-zinc-900 selection:text-white overflow-x-hidden">

      {/* 1. Navbar */}
      <motion.header
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="px-6 md:px-12 h-20 flex items-center justify-between border-b border-zinc-200 bg-white/80 backdrop-blur-md sticky top-0 z-50"
      >
        <div className="flex items-center gap-3">
          <Logo className="w-8 h-8" />
          <span className="font-bold text-lg tracking-tight">Snippet Master</span>
        </div>
        <nav className="flex items-center gap-6">
          {session ? (
            <div className="flex items-center gap-4">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-zinc-100 border border-zinc-200">
                {session.user?.image ? (
                  <img src={session.user.image} alt="Avatar" className="w-full h-full rounded-full" />
                ) : (
                  <User className="w-4 h-4 text-zinc-600" />
                )}
              </div>
              <Button asChild className="bg-black hover:bg-zinc-800 text-white rounded-none px-6 h-10 font-medium transition-all hover:scale-105 active:scale-95">
                <Link href="/dashboard">Dashboard</Link>
              </Button>
            </div>
          ) : (
            <>
              <Link href="/login" className="text-sm font-semibold text-zinc-600 hover:text-black transition-colors hidden sm:block">
                Sign In
              </Link>
              <Button asChild className="bg-black hover:bg-zinc-800 text-white rounded-none px-6 h-10 font-medium transition-all hover:scale-105 active:scale-95">
                <Link href="/signup">Get Started</Link>
              </Button>
            </>
          )}
        </nav>
      </motion.header>

      {/* 2. Hero Section */}
      <section className="relative pt-20 pb-32 md:pt-32 md:pb-48 px-6 w-full flex flex-col items-center text-center overflow-hidden">
        {/* Modern Grid Background */}
        <div className="absolute inset-0 -z-20 h-full w-full bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-size-[24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-zinc-400 opacity-[0.2] blur-[100px]"></div>

        <div className="max-w-7xl mx-auto w-full relative z-10">
          <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="flex flex-col items-center">

            <motion.div variants={fadeInUp} className="group flex items-center gap-2 border border-zinc-200 bg-white/60 backdrop-blur-md px-4 py-1.5 rounded-full text-xs font-semibold tracking-wide mb-8 text-zinc-600 shadow-sm cursor-pointer hover:bg-white transition-colors">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-zinc-900 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-black"></span>
              </span>
              Introducing SnippetMaster v2
              <ArrowRight className="h-3 w-3 group-hover:translate-x-1 transition-transform" />
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-6xl sm:text-7xl md:text-8xl font-black tracking-tighter text-zinc-950 mb-6 leading-[1.05]">
              Stop searching.<br />
              Start <span className="text-transparent bg-clip-text bg-linear-to-r from-zinc-950 to-zinc-400">building</span>.
            </motion.h1>

            <motion.p variants={fadeInUp} className="max-w-[600px] text-lg md:text-xl text-zinc-500 mb-10 font-medium leading-relaxed">
              Never re-write the same boilerplate again. Store, organize, and retrieve your perfectly-crafted code blocks instantly across any project.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto relative">
              {session ? (
                <Button asChild size="lg" className="bg-black hover:bg-zinc-800 text-white h-12 px-8 text-base font-semibold rounded-lg shadow-xl shadow-black/10 transition-all hover:scale-105 active:scale-95 group">
                  <Link href="/dashboard">
                    Go to Dashboard <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </Button>
              ) : (
                <>
                  <Button asChild size="lg" className="bg-black hover:bg-zinc-800 text-white h-12 px-8 text-base font-semibold rounded-lg shadow-xl shadow-black/10 transition-all hover:scale-105 active:scale-95 group">
                    <Link href="/signup">
                      Get Started Free <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                  </Button>
                  <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base font-semibold rounded-lg border border-zinc-200 bg-white/60 backdrop-blur-sm text-zinc-900 hover:bg-zinc-100 transition-all hover:scale-105 active:scale-95 shadow-sm">
                    <Link href="/login">Explore App</Link>
                  </Button>
                </>
              )}
            </motion.div>

            {/* Floating visual hero code mock */}
            <motion.div
              variants={fadeInUp}
              className="mt-20 w-full max-w-4xl mx-auto rounded-xl border border-zinc-200/80 bg-white/40 backdrop-blur-3xl shadow-2xl p-2 relative"
            >
              <div className="absolute -inset-1 bg-linear-to-tr from-zinc-200 to-zinc-100 rounded-2xl blur-xl opacity-40 -z-10" />
              <div className="bg-[#0a0a0a] rounded-lg overflow-hidden border border-zinc-800 w-full text-left flex flex-col shadow-2xl shadow-black/30">
                <div className="h-10 border-b border-zinc-800/80 flex items-center px-4 gap-2 bg-[#0a0a0a]">
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                  <div className="w-3 h-3 rounded-full bg-zinc-800" />
                </div>
                <div className="p-6 font-mono text-[13px] md:text-sm leading-relaxed overflow-x-auto selection:bg-zinc-800">
                  <span className="text-zinc-600">1</span> <span className="text-[#61AFEF]">export const</span> <span className="text-[#E5C07B]">fetchUser</span> <span className="text-zinc-300">=</span> <span className="text-[#C678DD]">async</span> <span className="text-zinc-300">()</span> <span className="text-[#C678DD]">=&gt;</span> <span className="text-zinc-300">{"{"}</span><br />
                  <span className="text-zinc-600">2</span>   <span className="text-[#5C6370]">{"// Instantly retrieved from SnippetMaster"}</span><br />
                  <span className="text-zinc-600">3</span>   <span className="text-[#C678DD]">const</span> <span className="text-zinc-300">data</span> <span className="text-[#56B6C2]">=</span> <span className="text-[#C678DD]">await</span> <span className="text-[#E5C07B]">api</span><span className="text-zinc-300">.</span><span className="text-[#61AFEF]">get</span><span className="text-zinc-300">(</span><span className="text-[#98C379]">"/user"</span><span className="text-zinc-300">)</span><br />
                  <span className="text-zinc-600">4</span>   <span className="text-[#C678DD]">return</span> <span className="text-zinc-300">data</span><br />
                  <span className="text-zinc-600">5</span> <span className="text-zinc-300">{"}"}</span>
                </div>
              </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* 3. Features Section */}
      <section className="py-32 bg-zinc-50 border-y border-zinc-200 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-16"
          >
            {[
              { icon: Search, title: "Instant Search", desc: "Find exactly what you need in milliseconds. Our optimized search engine filters by title, tags, category, or content instantly." },
              { icon: Zap, title: "Syntax Highlighting", desc: "Beautiful, intelligent highlighting for over 40 programming languages. Read your code the way it was meant to be read." },
              { icon: Shield, title: "Bank-Grade Security", desc: "Your private code is yours alone. We utilize industry-standard encryption to ensure your secret keys and proprietary logic stay safe." },
            ].map((Feature, i) => (
              <motion.div key={i} variants={fadeInUp} className="flex flex-col items-start group">
                <div className={`w-14 h-14 ${i === 1 ? 'bg-zinc-200 text-black border border-zinc-300' : 'bg-black text-white shadow-xl'} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                  <Feature.icon className="h-6 w-6" />
                </div>
                <h3 className="text-2xl font-bold mb-4 tracking-tight">{Feature.title}</h3>
                <p className="text-zinc-500 leading-relaxed font-medium">{Feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 4. How It Works (Steps) */}
      <section className="py-32 px-6 max-w-7xl mx-auto w-full">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="mb-20">
            <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-6">Workflow Simplified.</h2>
            <p className="text-xl text-zinc-500 font-medium max-w-xl">Three steps to achieving a perfectly organized central repository for your life's work.</p>
          </motion.div>

          <div className="flex flex-col md:flex-row gap-8">
            <motion.div variants={fadeInUp} className="flex-1 p-10 bg-zinc-50 border border-zinc-200 group hover:border-black transition-colors">
              <h4 className="text-zinc-300 font-black text-6xl mb-6 opacity-30 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300">01</h4>
              <h3 className="text-2xl font-bold mb-4">Capture</h3>
              <p className="text-zinc-500 font-medium leading-relaxed">Paste your code, select a language, and drop it into a category. Our editor handles the heavy lifting.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex-1 p-10 bg-zinc-950 text-white group">
              <h4 className="text-zinc-700 font-black text-6xl mb-6 group-hover:text-white group-hover:-translate-y-2 transition-all duration-300">02</h4>
              <h3 className="text-2xl font-bold mb-4">Organize</h3>
              <p className="text-zinc-400 font-medium leading-relaxed">Tag your snippets logically. With custom categories and an advanced filtering system, structure becomes effortless.</p>
            </motion.div>
            <motion.div variants={fadeInUp} className="flex-1 p-10 bg-zinc-50 border border-zinc-200 group hover:border-black transition-colors">
              <h4 className="text-zinc-300 font-black text-6xl mb-6 opacity-30 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-300">03</h4>
              <h3 className="text-2xl font-bold mb-4">Retrieve</h3>
              <p className="text-zinc-500 font-medium leading-relaxed">Never lose context again. Search by tags or text to instantly fetch and copy your code back into your IDE.</p>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 5. Minimalist Data Section */}
      <section className="py-32 bg-black text-white px-6 overflow-hidden">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-16"
        >
          <motion.div variants={fadeInUp} className="flex-1">
            <Logo className="w-16 h-16 mb-8 hidden md:block" />
            <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">Built for scale.</h2>
            <p className="text-xl font-medium text-zinc-400 leading-relaxed mb-8">
              Whether you have 10 snippets or 10,000, SnippetMaster remains lightning fast. The interface disappears, letting your work take center stage.
            </p>
            <ul className="space-y-4">
              <li className="flex items-center font-medium text-lg"><CheckCircle2 className="mr-3 h-5 w-5 text-white" /> Keyboard friendly shortcuts</li>
              <li className="flex items-center font-medium text-lg"><CheckCircle2 className="mr-3 h-5 w-5 text-zinc-400" /> Export / Import via JSON</li>
              <li className="flex items-center font-medium text-lg"><CheckCircle2 className="mr-3 h-5 w-5 text-zinc-500" /> Public Gist sharing</li>
            </ul>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            className="flex-1 w-full bg-zinc-900 border border-zinc-800 p-8 shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 group-hover:rotate-6 transition-transform duration-700">
              <Code2 className="w-40 h-40" />
            </div>
            <div className="relative z-10 flex flex-col space-y-4">
              <div className="h-4 w-1/3 bg-zinc-700/50" />
              <div className="h-4 w-1/4 bg-zinc-700/50 mb-6" />
              <div className="p-4 bg-black border border-zinc-800 font-mono text-sm text-zinc-400 hover:border-zinc-600 transition-colors">
                <span className="text-zinc-500">1</span> <span className="text-white">function</span> init() {"{"}<br />
                <span className="text-zinc-500">2</span>   <span className="text-white">console</span>.log(<span className="text-zinc-300">"Welcome back."</span>)<br />
                <span className="text-zinc-500">3</span> {"}"}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 6. Call to Action */}
      <section className="py-40 px-6 text-center max-w-4xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
        >
          <motion.div variants={fadeInUp} className="flex justify-center mb-8">
            <Cloud className="w-16 h-16 text-black" />
          </motion.div>
          <motion.h2 variants={fadeInUp} className="text-5xl sm:text-7xl font-black tracking-tighter mb-8 leading-none">
            Leave the chaos behind.
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-2xl text-zinc-500 font-medium mb-12">
            Join the elite group of developers who don&apos;t waste time repeating themselves.
          </motion.p>
          <motion.div variants={fadeInUp}>
            <Button asChild size="lg" className="bg-black hover:bg-zinc-800 text-white h-16 px-12 text-lg font-bold rounded-none shadow-2xl hover:scale-105 transition-transform duration-300">
              <Link href="/signup">Create your free account</Link>
            </Button>
          </motion.div>
        </motion.div>
      </section>

      {/* 7. Footer */}
      <footer className="py-12 border-t border-zinc-200 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <Logo className="w-6 h-6 grayscale" />
            <span className="font-bold tracking-tight">Snippet Master</span>
          </div>
          <div className="text-sm font-semibold text-zinc-500">
            © {new Date().getFullYear()} Snippet Master. All systems operational.
          </div>
          <div className="flex gap-6 text-sm font-semibold text-zinc-500">
            <Link href="#" className="hover:text-black">Terms</Link>
            <Link href="#" className="hover:text-black">Privacy</Link>
            <Link href="#" className="hover:text-black">GitHub</Link>
          </div>
        </div>
      </footer>

    </div>
  )
}
