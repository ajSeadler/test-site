import { motion } from "framer-motion";
import { ArrowRight, Music, Calendar } from "lucide-react";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-linear-to-b from-black via-[#0a0a0a] to-[#111] text-gray-200 overflow-hidden">
      {/* Background Noise / Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none" />

      {/* Frost Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,140,255,0.1),transparent_70%)] blur-3xl" />

      {/* HERO SECTION */}
      <section className="relative flex flex-col items-center justify-center min-h-screen text-center px-6">
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2 }}
          className="text-6xl md:text-8xl font-metal text-blue-400 drop-shadow-[0_0_20px_#1e90ff] tracking-widest select-none"
        >
          FROZEN IN FEAR
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-lg md:text-2xl text-gray-400 italic tracking-widest"
        ></motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="mt-10 flex flex-wrap gap-6 justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
        >
          <a
            href="#tour"
            className="group relative inline-flex items-center gap-2 border border-blue-500 px-6 py-3 text-blue-400 font-bold uppercase tracking-widest hover:bg-blue-500 hover:text-black transition-all"
          >
            <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Tour Dates
          </a>

          <a
            href="#merch"
            className="group relative inline-flex items-center gap-2 border border-gray-500 px-6 py-3 text-gray-300 font-bold uppercase tracking-widest hover:bg-gray-300 hover:text-black transition-all"
          >
            <Music className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Merch
          </a>
        </motion.div>
      </section>

      {/* TOUR SECTION */}
      <section
        id="tour"
        className="relative bg-[#0a0a0a]/80 border-t border-b border-blue-900/50 py-20 text-center"
      >
        <h2 className="text-4xl md:text-5xl font-metal text-blue-400 mb-10">
          Upcoming Shows
        </h2>
        <div className="space-y-6 text-gray-300">
          <p>TBD</p>
          <p>TBD</p>
          <p>TBD</p>
          <p>TBD</p>
        </div>
      </section>

      {/* ALBUM SECTION */}
      <section
        id="album"
        className="relative max-w-6xl mx-auto py-28 px-6 text-center"
      >
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-metal text-blue-400 mb-10"
        >
          Latest Album: “Cathedral of Rot”
        </motion.h2>

        <motion.img
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7 }}
          src="https://i.imgur.com/kwHZdT8.jpeg"
          alt="Cathedral of Ice Album Cover"
          className="mx-auto w-72 rounded-xl shadow-lg shadow-blue-900/50 border border-blue-900/70 hover:scale-105 transition-transform"
        />

        <a
          href="#"
          className="mt-8 inline-flex items-center gap-2 border border-blue-500 text-blue-400 px-5 py-3 uppercase tracking-wider hover:bg-blue-500 hover:text-black transition-all"
        >
          Listen Now <ArrowRight className="w-5 h-5" />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="relative py-10 text-center text-gray-500 text-sm border-t border-blue-900/50">
        © 2025 FROZEN IN FEAR — All Rights Reserved | Forged in Ice ❄️
      </footer>
    </main>
  );
}
