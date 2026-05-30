"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const artists = [
  {
    name: "Arjun Mehta",
    specialty: "Realism & Portrait",
    experience: "8 Years",
    image: "/images/artists/artist1.png",
    instagram: "https://instagram.com",
  },
  {
    name: "Priya Sharma",
    specialty: "Minimal & Fine Line",
    experience: "6 Years",
    image: "/images/artists/artist2.png",
    instagram: "https://instagram.com",
  },
  {
    name: "Karan Patel",
    specialty: "Traditional & Blackwork",
    experience: "10 Years",
    image: "/images/artists/artist3.png",
    instagram: "https://instagram.com",
  },
  {
    name: "Vikram Singh",
    specialty: "Anime & Geometric",
    experience: "5 Years",
    image: "/images/artists/artist4.png",
    instagram: "https://instagram.com",
  },
];

export default function ArtistShowcase() {
  return (
    <section id="artists" className="section-padding relative">
      <div className="site-container">
        {/* Section header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-xs tracking-[0.3em] uppercase text-accent font-heading">
            Meet The Creators
          </span>
          <h2 className="font-display text-5xl sm:text-7xl md:text-8xl mt-4 gradient-text">
            OUR ARTISTS
          </h2>
          <p className="text-muted-light mt-4 max-w-lg mx-auto text-sm leading-relaxed">
            World-class tattoo artists with decades of combined experience, each bringing their unique vision to every piece.
          </p>
        </motion.div>

        {/* Artist cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {artists.map((artist, i) => (
            <motion.div
              key={artist.name}
              initial={{ opacity: 0, y: 40, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.12, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="group relative tilt-card"
              id={`artist-card-${i + 1}`}
            >
              {/* Card */}
              <div className="relative bg-surface rounded-sm overflow-hidden border border-white/5 hover:border-accent/30 transition-all duration-500 shimmer-hover spotlight-card">
                {/* Glow effect on hover */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                  <div className="absolute -inset-1 bg-gradient-to-b from-accent/10 to-transparent blur-xl" />
                </div>

                {/* Image container */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <Image
                    src={artist.image}
                    alt={artist.name}
                    fill
                    className="object-cover grayscale group-hover:grayscale-0 transition-all duration-700 group-hover:scale-108"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                  {/* Hover overlay shimmer */}
                  <div className="absolute inset-0 bg-gradient-to-t from-accent/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Info */}
                <div className="relative p-5 -mt-12">
                  <h3 className="font-display text-2xl text-white tracking-[0.05em] group-hover:text-accent transition-colors duration-400">
                    {artist.name}
                  </h3>
                  <p className="text-accent text-sm font-heading tracking-[0.1em] uppercase mt-1">
                    {artist.specialty}
                  </p>
                  <p className="text-muted text-xs tracking-[0.1em] uppercase mt-1">
                    {artist.experience}
                  </p>

                  {/* Buttons */}
                  <div className="flex gap-3 mt-4">
                    <a
                      href={artist.instagram}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 py-2.5 text-center text-xs font-heading tracking-[0.1em] uppercase border border-white/10 rounded-sm text-muted-light hover:border-accent hover:text-accent transition-all duration-300"
                    >
                      Instagram
                    </a>
                    <a
                      href="#portfolio"
                      className="flex-1 py-2.5 text-center text-xs font-heading tracking-[0.1em] uppercase bg-accent/10 border border-accent/20 rounded-sm text-accent hover:bg-accent hover:text-white transition-all duration-300"
                    >
                      Portfolio
                    </a>
                  </div>
                </div>

                {/* Animated border line */}
                <div className="absolute bottom-0 left-0 w-0 h-[2px] bg-gradient-to-r from-accent to-accent/50 group-hover:w-full transition-all duration-700" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="line-separator mt-24 max-w-4xl mx-auto" />
    </section>
  );
}
