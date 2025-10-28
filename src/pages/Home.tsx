import { motion } from "framer-motion";
import { ArrowRight, Music, Calendar } from "lucide-react";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-linear-to-b from-black via-[#0a0a0a] to-[#111] text-gray-200 overflow-hidden">
      {/* Background Noise / Texture */}
      <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 pointer-events-none" />

      {/* Frost Overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,140,255,0.1),transparent_70%)] blur-3xl" />

      {/* HERO SECTION */}
      <section
        className="relative flex flex-col items-center justify-center min-h-screen text-center px-6
  bg-[url('https://static.vecteezy.com/system/resources/previews/027/863/121/non_2x/hand-drawn-angel-death-metal-illustration-horror-artwork-vector.jpg')]
  bg-cover bg-top bg-no-repeat
"
      >
        {/* Background Noise / Texture */}
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-30 pointer-events-none" />

        {/* Frost / Gradient Overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,140,255,0.15),transparent_70%)] blur-3xl" />

        <motion.h1 className="relative text-6xl md:text-8xl font-metal text-blue-400 drop-shadow-[0_0_20px_#1e90ff] tracking-widest select-none">
          FROZEN IN FEAR
        </motion.h1>

        <motion.p className="relative mt-6 text-lg md:text-2xl text-gray-400 italic tracking-widest"></motion.p>

        {/* CTA Buttons */}
        <motion.div className="relative mt-10 flex flex-wrap gap-6 justify-center">
          <a
            href="#tour"
            className="group relative inline-flex items-center gap-2 border bg-black border-blue-500 px-6 py-3 text-blue-400 font-bold uppercase tracking-widest hover:bg-blue-500 hover:text-black transition-all"
          >
            <Calendar className="w-5 h-5 group-hover:rotate-12 transition-transform" />
            Tour Dates
          </a>

          <a
            href="#merch"
            className="group relative inline-flex items-center gap-2 border border-gray-500 px-6 py-3 text-gray-300 font-bold uppercase tracking-widest bg-black hover:bg-gray-300 hover:text-black transition-all"
          >
            <Music className="w-5 h-5 group-hover:scale-110 transition-transform" />
            Merch
          </a>
        </motion.div>
      </section>
      <section
        id="tour"
        className="relative bg-[#0a0a0a]/80 border-t border-b border-blue-900/50 py-16 md:py-20 px-4 sm:px-6 lg:px-8"
      >
        <h2 className="text-4xl sm:text-5xl font-metal text-blue-400 mb-12 text-center drop-shadow-[0_0_10px_#1e90ff]">
          Upcoming Shows
        </h2>

        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          {[
            {
              date: "Nov 15, 2025",
              city: "Los Angeles, CA",
              venue: "The Riff House",
              ticketUrl: "#",
            },
            {
              date: "Dec 05, 2025",
              city: "New York, NY",
              venue: "Metal Catacombs",
              ticketUrl: "#",
            },
            {
              date: "Jan 12, 2026",
              city: "Chicago, IL",
              venue: "Frost Arena",
              ticketUrl: "#",
            },
            {
              date: "Feb 20, 2026",
              city: "Seattle, WA",
              venue: "Iceforge Theater",
              ticketUrl: "#",
            },
          ].map((show, index) => (
            <motion.div
              key={index}
              className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#111]/70 border border-blue-900/50 rounded-xl p-4 sm:p-6 hover:bg-[#111]/90 hover:shadow-[0_0_20px_#1e90ff] transition-all shadow-md shadow-blue-900/20"
              whileHover={{ y: -2 }}
            >
              {/* Date */}
              <div className="shrink-0 w-full sm:w-32 text-center mb-2 sm:mb-0">
                <div className="text-blue-400 font-metal text-4xl ">
                  {show.date.split(",")[0]}
                </div>
                <div className="text-gray-400 text-xs sm:text-sm md:text-base mt-1">
                  {show.date.split(",")[1].trim()}
                </div>
              </div>

              {/* Venue & City */}
              <div className="flex-1 text-center sm:text-left px-0 sm:px-4 mb-2 sm:mb-0">
                <div className="text-gray-300 font-bold text-lg sm:text-xl md:text-2xl">
                  {show.venue}
                </div>
                <div className="text-gray-400 text-sm sm:text-base md:text-lg mt-1">
                  {show.city}
                </div>
              </div>

              {/* Ticket Button */}
              <div className="shrink-0 mt-2">
                <a
                  href={show.ticketUrl}
                  onClick={(e) => e.preventDefault()}
                  className="inline-flex items-end gap-2 border border-blue-500 text-blue-400 px-4 sm:px-5 py-2 uppercase tracking-wider font-semibold rounded-md hover:bg-blue-500 hover:text-black transition-all text-sm sm:text-base md:text-base"
                  aria-label={`Buy tickets for ${show.venue} on ${show.date}`}
                >
                  Buy Tickets <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ALBUM SECTION */}
      <section
        id="album"
        className="relative max-w-6xl mx-auto py-28 px-6 text-center"
      >
        <motion.h2 className="text-5xl font-metal text-blue-400 mb-10">
          Latest Album: “Cathedral of Rot”
        </motion.h2>

        <motion.img
          src="https://static.vecteezy.com/system/resources/previews/027/863/121/non_2x/hand-drawn-angel-death-metal-illustration-horror-artwork-vector.jpg"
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
      {/* FAN RITUAL / MEDIA SHRINE SECTION */}
      <section
        id="fan-ritual"
        className="relative  py-28 px-6 text-center overflow-hidden"
      >
        {/* Background Subtle Glow */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,140,255,0.05),transparent)] animate-pulse-slow pointer-events-none"></div>

        <motion.h2 className="text-5xl font-metal text-blue-400 mb-12 drop-shadow-[0_0_15px_#1e90ff]">
          Media Shrine
        </motion.h2>

        {/* Fan Content Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {[
            {
              title: "Fan Art",
              img: "https://static.vecteezy.com/system/resources/previews/027/863/121/non_2x/hand-drawn-angel-death-metal-illustration-horror-artwork-vector.jpg",
            },
            {
              title: "Live Rituals",
              img: "https://static.vecteezy.com/system/resources/previews/027/863/121/non_2x/hand-drawn-angel-death-metal-illustration-horror-artwork-vector.jpg",
            },
            {
              title: "Video Chants",
              img: "https://static.vecteezy.com/system/resources/previews/027/863/121/non_2x/hand-drawn-angel-death-metal-illustration-horror-artwork-vector.jpg",
            },
          ].map((item, index) => (
            <motion.div
              key={index}
              className="group relative rounded-xl overflow-hidden shadow-lg shadow-blue-900/50 cursor-pointer border border-blue-900/70"
              whileHover={{ scale: 1.05, rotate: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
            >
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-64 object-cover"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                <span className="text-blue-400 text-xl font-metal tracking-wide">
                  {item.title}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        <a
          href="#"
          className="mt-12 inline-flex items-center gap-2 border border-blue-500 text-blue-400 px-6 py-3 uppercase tracking-wider hover:bg-blue-500 hover:text-black transition-all"
        >
          Contribute Your Ritual <ArrowRight className="w-5 h-5" />
        </a>
      </section>

      {/* FOOTER */}
      <footer className="relative py-10 text-center text-gray-500 text-sm border-t border-blue-900/50">
        © 2025 FROZEN IN FEAR — All Rights Reserved | (this is a test site for
        educational purposes)
      </footer>
    </main>
  );
}
