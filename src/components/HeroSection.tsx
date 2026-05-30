"use client";

import { motion } from "framer-motion";
import Image from "next/image";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        {/* Animated gradient background */}
        <div className="absolute inset-0 bg-gradient-to-br from-black via-surface to-black" />

        {/* Floating orbs */}
        <motion.div
          animate={{
            x: [0, 100, -50, 0],
            y: [0, -80, 60, 0],
            scale: [1, 1.2, 0.8, 1],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            x: [0, -80, 100, 0],
            y: [0, 60, -50, 0],
            scale: [1, 0.8, 1.3, 1],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/3 rounded-full blur-[100px]"
        />

        {/* Subtle grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-transparent to-black" />
      </div>

      {/* Content */}
      <div className="relative z-10 site-container text-center">
        {/* Top badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.4, duration: 0.8 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-accent animate-[glow-pulse_2s_ease-in-out_infinite]" />
          <span className="text-xs font-body tracking-[0.15em] uppercase text-muted-light">
            Premium Tattoo Experience
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.6, duration: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="font-display text-6xl sm:text-8xl md:text-9xl lg:text-[10rem] leading-[0.85] tracking-[0.02em] mb-6"
        >
          <span className="gradient-text">WHERE ART</span>
          <br />
          <span className="text-accent">BECOMES</span>
          <br />
          <span className="gradient-text">PERMANENT</span>
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3, duration: 0.8 }}
          className="font-heading text-lg sm:text-xl tracking-[0.2em] uppercase text-muted-light mb-12 max-w-xl mx-auto"
        >
          Ahmedabad&apos;s Premium Tattoo Experience
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.2, duration: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <motion.a
            href="#booking"
            id="hero-book-consultation"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="group relative px-10 py-4 bg-accent text-white font-heading text-sm tracking-[0.15em] uppercase overflow-hidden rounded-sm btn-sweep"
          >
            <span className="relative z-10">Book Consultation</span>
          </motion.a>
          <motion.a
            href="#artists"
            id="hero-explore-artists"
            whileHover={{ scale: 1.03, borderColor: "rgba(255,255,255,0.5)" }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="px-10 py-4 border border-white/20 text-white font-heading text-sm tracking-[0.15em] uppercase rounded-sm hover:bg-white/5 transition-colors duration-300"
          >
            Explore Artists
          </motion.a>
        </motion.div>

        {/* Stats bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.6, duration: 1 }}
          className="mt-20 flex items-center justify-center gap-8 sm:gap-16"
        >
          {[
            { value: "5000+", label: "Tattoos Done" },
            { value: "8+", label: "Years Experience" },
            { value: "4.9", label: "Google Rating" },
          ].map((stat) => (
            <motion.div
              key={stat.label}
              className="text-center cursor-default"
              whileHover={{ scale: 1.08 }}
              transition={{ type: "spring", stiffness: 300, damping: 18 }}
            >
              <div className="font-display text-2xl sm:text-3xl text-accent float-text">
                {stat.value}
              </div>
              <div className="text-xs tracking-[0.1em] uppercase text-muted mt-1">
                {stat.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] tracking-[0.3em] uppercase text-muted">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-8 bg-gradient-to-b from-accent to-transparent"
        />
      </motion.div>

      {/* Side decorations */}
      <div className="absolute left-6 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-4">
        {["IG", "FB", "YT"].map((icon, i) => (
          <motion.a
            key={icon}
            href="#"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 3.5 + i * 0.1, duration: 0.5 }}
            className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-[10px] tracking-wider text-muted-light hover:border-accent hover:text-accent transition-all duration-300"
          >
            {icon}
          </motion.a>
        ))}
      </div>
    </section>
  );
}
