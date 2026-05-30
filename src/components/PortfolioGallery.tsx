"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import ImageModal from "./ImageModal";

const categories = [
  "All",
  "Realism",
  "Minimal",
  "Anime",
  "Portrait",
  "Blackwork",
  "Geometric",
  "Sleeve",
  "Traditional",
];

const galleryItems = [
  { src: "/images/tattoos/realism.png", category: "Realism", title: "Lion Realism" },
  { src: "/images/tattoos/minimal.png", category: "Minimal", title: "Botanical Fine Line" },
  { src: "/images/tattoos/anime.png", category: "Anime", title: "Manga Warrior" },
  { src: "/images/tattoos/portrait.png", category: "Portrait", title: "Classic Portrait" },
  { src: "/images/tattoos/blackwork.png", category: "Blackwork", title: "Tribal Fusion" },
  { src: "/images/tattoos/geometric.png", category: "Geometric", title: "Sacred Mandala" },
  { src: "/images/tattoos/sleeve.png", category: "Sleeve", title: "Dragon Sleeve" },
  { src: "/images/tattoos/traditional.png", category: "Traditional", title: "Rose & Dagger" },
  { src: "/images/tattoos/couple.png", category: "Minimal", title: "Crown Couple" },
  { src: "/images/tattoos/realism.png", category: "Realism", title: "Wildlife Realism" },
  { src: "/images/tattoos/geometric.png", category: "Geometric", title: "Dotwork Pattern" },
  { src: "/images/tattoos/anime.png", category: "Anime", title: "Anime Sleeve" },
];

export default function PortfolioGallery() {
  const [filter, setFilter] = useState("All");
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const filtered =
    filter === "All"
      ? galleryItems
      : galleryItems.filter((item) => item.category === filter);

  return (
    <section id="portfolio" className="section-padding relative">
      <div className="site-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent font-heading">
            Our Work
          </span>
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl mt-4 gradient-text">
            PORTFOLIO
          </h2>
          <p className="text-muted-light mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            Every tattoo tells a story. Explore our collection of handcrafted
            artwork created for clients who demand perfection.
          </p>
        </motion.div>

        {/* Filter buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              id={`filter-${cat.toLowerCase()}`}
              className={`px-5 py-2 text-xs font-heading tracking-[0.12em] uppercase rounded-sm border transition-all duration-300 ${
                filter === cat
                  ? "bg-accent border-accent text-white"
                  : "border-white/10 text-muted-light hover:border-accent/50 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Masonry-style gallery — 4 cols on desktop */}
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-4 space-y-4">
          <AnimatePresence mode="popLayout">
            {filtered.map((item, i) => (
              <motion.div
                key={`${item.title}-${i}`}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group relative break-inside-avoid rounded-sm overflow-hidden cursor-pointer"
                onClick={() => setSelectedImage(i)}
              >
                <div className="relative">
                  <Image
                    src={item.src}
                    alt={item.title}
                    width={600}
                    height={i % 3 === 0 ? 800 : i % 3 === 1 ? 600 : 700}
                    className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Hover overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex items-center justify-center">
                    <div className="opacity-0 group-hover:opacity-100 transition-all duration-500 transform translate-y-4 group-hover:translate-y-0 text-center">
                      <div className="font-display text-xl text-white tracking-[0.05em]">
                        {item.title}
                      </div>
                      <div className="text-xs tracking-[0.15em] uppercase text-accent mt-1">
                        {item.category}
                      </div>
                      {/* Expand icon */}
                      <div className="mt-3 w-10 h-10 mx-auto border border-white/30 rounded-full flex items-center justify-center">
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="white"
                          strokeWidth="1.5"
                        >
                          <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                        </svg>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Image Modal */}
      <ImageModal
        images={filtered}
        selectedIndex={selectedImage}
        onClose={() => setSelectedImage(null)}
      />

      <div className="line-separator mt-24 max-w-4xl mx-auto" />
    </section>
  );
}
