import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function HomePage() {
  return (
    <div className="flex flex-col min-h-screen px-4 md:px-12 lg:px-20 py-6">
      {/* Navbar */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span className="h-9 w-9 rounded-2xl bg-indigo-500/80 flex items-center justify-center text-xl font-bold">
            E
          </span>
          <span className="font-semibold tracking-tight text-lg">
            EduMind
          </span>
        </div>
        <div className="flex items-center gap-3 text-sm">
          <a
            href="#features"
            className="text-slate-300 hover:text-white transition-colors"
          >
            Features
          </a>
          <Link
            to="/study"
            className="px-4 py-2 rounded-full bg-indigo-500 hover:bg-indigo-400 text-sm font-medium shadow-lg shadow-indigo-500/30 transition-transform hover:-translate-y-0.5"
          >
            Open app
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="flex-1 flex flex-col lg:flex-row items-center gap-10 mt-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1"
        >
          <p className="inline-flex items-center px-3 py-1 rounded-full border border-white/10 text-xs text-slate-300 mb-4 bg-white/5">
            <span className="h-2 w-2 rounded-full bg-emerald-400 mr-2" />
            AI-powered personal tutor for serious students
          </p>
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight text-white">
            Turn your{" "}
            <span className="bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-300 bg-clip-text text-transparent">
              notes
            </span>{" "}
            into quizzes,
            <br />
            flashcards & answers.
          </h1>
          <p className="mt-5 text-slate-300 text-sm md:text-base max-w-xl">
            Upload PDFs, ask doubts, and get smart quizzes generated from your
            own study material. Built for B.Tech students who actually want to
            understand, not just memorise.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Link
              to="/study"
              className="px-5 py-3 rounded-full bg-indigo-500 hover:bg-indigo-400 text-sm font-medium shadow-lg shadow-indigo-500/30 transition-transform hover:-translate-y-0.5"
            >
              Start studying with AI →
            </Link>
            <span className="text-xs text-slate-400">
              No sign up needed for demo.
            </span>
          </div>
        </motion.div>

        {/* Right side – glassmorphism AI card */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="flex-1 w-full flex justify-center"
        >
          <div className="relative w-full max-w-md">
            <div className="absolute -inset-1 bg-gradient-to-br from-indigo-500/60 via-sky-500/40 to-emerald-400/40 blur-2xl opacity-60" />
            <div className="relative bg-slate-900/70 border border-white/10 backdrop-blur-xl rounded-3xl p-5 shadow-2xl">
              <div className="flex items-center justify-between mb-4">
                <span className="text-xs font-medium text-slate-300">
                  Live AI Session
                </span>
                <span className="text-[10px] px-2 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                  Online • 24x7
                </span>
              </div>

              <div className="space-y-3 text-xs">
                <div className="flex gap-2">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-indigo-400 to-sky-400 flex items-center justify-center text-[10px] font-semibold text-slate-950">
                    U
                  </div>
                  <div className="bg-white/5 rounded-2xl px-3 py-2 max-w-[80%]">
                    <p className="text-slate-100">
                      Explain DSA recursion in simple terms with an example?
                    </p>
                  </div>
                </div>

                <div className="flex gap-2 justify-end">
                  <div className="bg-indigo-500/20 border border-indigo-400/40 rounded-2xl px-3 py-2 max-w-[80%]">
                    <p className="text-slate-50">
                      Think of recursion as a function calling a{" "}
                      <span className="font-semibold">smaller version</span> of
                      itself, until it hits a simple base case...
                    </p>
                  </div>
                  <div className="h-7 w-7 rounded-full bg-gradient-to-br from-sky-400 to-emerald-300 flex items-center justify-center text-[10px] font-semibold text-slate-950">
                    AI
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                  <span>Today&apos;s progress</span>
                  <span>3 / 5 topics done</span>
                </div>
                <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                  <div className="h-full w-3/5 bg-gradient-to-r from-indigo-400 via-sky-400 to-emerald-300" />
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
