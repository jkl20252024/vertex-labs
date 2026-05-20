"use client";

import { motion } from "framer-motion";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">

      {/* Background Glow */}
      <div className="absolute top-[-200px] left-[-100px] h-[500px] w-[500px] rounded-full bg-purple-500/20 blur-3xl"></div>
      <div className="absolute bottom-[-200px] right-[-100px] h-[500px] w-[500px] rounded-full bg-blue-500/20 blur-3xl"></div>

      {/* Navbar */}
      <nav className="relative z-10 flex items-center justify-between px-8 py-6 border-b border-white/10 backdrop-blur-md">
        <h1 className="text-2xl font-bold tracking-wide">Vertex Labs</h1>

        <div className="flex items-center gap-4">
          <a href="#services" className="text-white/70 hover:text-white transition">Services</a>
          <a href="#portfolio" className="text-white/70 hover:text-white transition">Portfolio</a>
          <a href="#contact" className="text-white/70 hover:text-white transition">Contact</a>

          <button className="px-5 py-2 rounded-full bg-white text-black font-medium hover:scale-105 transition">
            Get Started
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section className="relative z-10 flex flex-col items-center justify-center text-center px-6 py-32">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6 px-4 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-md text-sm text-white/70"
        >
          AI-Powered Digital Agency
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-5xl md:text-7xl font-bold max-w-6xl leading-tight"
        >
          Building futuristic websites{" "}
          <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
            with AI
          </span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.2 }}
          className="mt-8 text-lg text-white/70 max-w-2xl"
        >
          Vertex Labs helps businesses launch stunning websites, branding, and digital experiences using AI-powered workflows.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.4 }}
          className="flex gap-4 mt-10"
        >
<button
  onClick={() => window.location.href = "/login"}
  className="px-8 py-4 rounded-full bg-white text-black font-semibold hover:scale-105 transition"
>
  Start Building
</button>
        </motion.div>

      </section>

      {/* Services */}
      <section id="services" className="relative z-10 px-8 pb-24">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
        >

          <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition transform hover:-translate-y-2">
            <h3 className="text-2xl font-semibold mb-4">AI Websites</h3>
            <p className="text-white/70">Modern responsive websites generated with AI workflows.</p>
          </div>

          <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition transform hover:-translate-y-2">
            <h3 className="text-2xl font-semibold mb-4">Branding</h3>
            <p className="text-white/70">Futuristic branding and identity systems.</p>
          </div>

          <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md transition transform hover:-translate-y-2">
            <h3 className="text-2xl font-semibold mb-4">Landing Pages</h3>
            <p className="text-white/70">High-converting landing pages optimized for growth.</p>
          </div>

        </motion.div>

      </section>

      {/* Stats */}
      <section className="relative z-10 px-8 py-24">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6"
        >

          <div className="p-8 rounded-3xl border border-white/10 bg-white/5 text-center">
            <h2 className="text-5xl font-bold">50+</h2>
            <p className="text-white/70">Projects</p>
          </div>

          <div className="p-8 rounded-3xl border border-white/10 bg-white/5 text-center">
            <h2 className="text-5xl font-bold">24/7</h2>
            <p className="text-white/70">AI Workflow</p>
          </div>

          <div className="p-8 rounded-3xl border border-white/10 bg-white/5 text-center">
            <h2 className="text-5xl font-bold">99%</h2>
            <p className="text-white/70">Quality</p>
          </div>

        </motion.div>

      </section>

      {/* Portfolio */}
      <section id="portfolio" className="relative z-10 px-8 pb-32">

        <motion.div
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8"
        >

          <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md">
            <div className="h-64 rounded-2xl bg-gradient-to-br from-purple-500/20 to-blue-500/20 mb-4"></div>
            <h3 className="text-2xl font-semibold">Nexa Consulting</h3>
            <p className="text-white/70">Corporate AI-built website.</p>
          </div>

          <div className="p-6 rounded-3xl border border-white/10 bg-white/5 backdrop-blur-md">
            <div className="h-64 rounded-2xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 mb-4"></div>
            <h3 className="text-2xl font-semibold">Flux AI</h3>
            <p className="text-white/70">SaaS landing page.</p>
          </div>

        </motion.div>

      </section>

      {/* CTA */}
      <section id="contact" className="relative z-10 px-8 pb-24">

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          className="max-w-5xl mx-auto text-center"
        >

          <h2 className="text-4xl md:text-6xl font-bold">
            Ready to build something?
          </h2>

          <div className="mt-10 flex flex-col gap-4 max-w-md mx-auto">

            <input className="p-3 rounded bg-white/5 border border-white/10" placeholder="Name" />
            <input className="p-3 rounded bg-white/5 border border-white/10" placeholder="Email" />
            <textarea className="p-3 rounded bg-white/5 border border-white/10 h-32" placeholder="Message" />

            <a
              href="https://wa.me/256784871971"
              className="px-8 py-4 rounded-full bg-white text-black font-semibold"
            >
              Send / WhatsApp
            </a>

          </div>

        </motion.div>

      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 px-8 py-10 text-center text-white/50">
        Vertex Labs © 2026
      </footer>

    </main>
  );
}
