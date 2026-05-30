"use client";

import { motion, Variants } from "framer-motion";
import Image from "next/image";

const styles = [
  {
    name: "Realism",
    image: "/images/tattoos/realism.png",
    desc: "Photorealistic artwork that blurs the line between skin and canvas",
    tag: "Signature Style",
  },
  {
    name: "Anime",
    image: "/images/tattoos/anime.png",
    desc: "Japanese manga inspired characters with vibrant ink mastery",
    tag: "Fan Favourite",
  },
  {
    name: "Minimal",
    image: "/images/tattoos/minimal.png",
    desc: "Clean fine lines with deliberate negative space",
    tag: "Timeless",
  },
  {
    name: "Geometric",
    image: "/images/tattoos/geometric.png",
    desc: "Sacred geometry rendered with mathematical precision",
    tag: "Structural",
  },
  {
    name: "Portrait",
    image: "/images/tattoos/portrait.png",
    desc: "Hyperrealistic faces captured with uncompromising detail",
    tag: "Masterwork",
  },
  {
    name: "Sleeve",
    image: "/images/tattoos/sleeve.png",
    desc: "Full arm compositions woven into a unified narrative",
    tag: "Epic Scale",
  },
  {
    name: "Couple",
    image: "/images/tattoos/couple.png",
    desc: "Matching and complementary pieces that tell shared stories",
    tag: "Meaningful",
  },
  {
    name: "Traditional",
    image: "/images/tattoos/traditional.png",
    desc: "Bold classic style rooted in timeless tattoo heritage",
    tag: "Classic",
  },
];

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.07,
    },
  },
};

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 40, scale: 0.96 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.6, ease: "easeOut" as const },
  },
};

export default function TattooStyles() {
  return (
    <section id="styles" className="relative py-28 md:py-36 overflow-hidden">
      {/* Background ambient glow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(230,57,70,0.06) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Centered container */}
      <div className="site-container">

        {/* ── Section Header ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16 md:mb-20"
        >
          <span
            className="inline-block text-xs tracking-[0.35em] uppercase font-heading mb-5"
            style={{ color: "#E63946" }}
          >
            Our Expertise
          </span>

          <h2
            className="font-display gradient-text"
            style={{
              fontSize: "clamp(3rem, 9vw, 7rem)",
              lineHeight: 1,
              letterSpacing: "0.04em",
            }}
          >
            TATTOO STYLES
          </h2>

          <p
            className="mt-6 max-w-xl mx-auto text-sm leading-relaxed"
            style={{ color: "#999" }}
          >
            From photorealistic portraits to minimal fine-line work — our
            artists master every discipline to bring your vision permanently to
            life.
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <div
              style={{
                height: "1px",
                width: "60px",
                background: "linear-gradient(to right, transparent, #E63946)",
              }}
            />
            <div
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "#E63946",
              }}
            />
            <div
              style={{
                height: "1px",
                width: "60px",
                background: "linear-gradient(to left, transparent, #E63946)",
              }}
            />
          </div>
        </motion.div>

        {/* ── Gallery Grid ── */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(4, 1fr)",
            gap: "12px",
          }}
          className="tattoo-grid"
        >
          {styles.map((style, i) => (
            <motion.article
              key={style.name}
              variants={cardVariants}
              id={`style-card-${style.name.toLowerCase()}`}
              className="group"
              style={{
                position: "relative",
                aspectRatio: "3 / 4",
                overflow: "hidden",
                borderRadius: "4px",
                cursor: "pointer",
              }}
            >
              {/* Image */}
              <Image
                src={style.image}
                alt={`${style.name} tattoo style at Black Poison Studio`}
                fill
                className="object-cover"
                style={{
                  transition: "transform 0.8s cubic-bezier(0.25, 0.46, 0.45, 0.94)",
                }}
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              />

              {/* Hover zoom via sibling trick – CSS class */}
              <style>{`
                #style-card-${style.name.toLowerCase()}:hover img {
                  transform: scale(1.1);
                }
                #style-card-${style.name.toLowerCase()}:hover .card-overlay {
                  opacity: 1;
                }
                #style-card-${style.name.toLowerCase()}:hover .card-desc {
                  opacity: 1;
                  transform: translateY(0);
                }
                #style-card-${style.name.toLowerCase()}:hover .card-line {
                  width: 48px;
                }
                #style-card-${style.name.toLowerCase()}:hover .card-corner {
                  border-color: rgba(230,57,70,0.6);
                  opacity: 1;
                }
                #style-card-${style.name.toLowerCase()}:hover .card-glow {
                  opacity: 1;
                }
              `}</style>

              {/* Base gradient overlay */}
              <div
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(to top, rgba(0,0,0,0.92) 0%, rgba(0,0,0,0.3) 50%, rgba(0,0,0,0.1) 100%)",
                }}
              />

              {/* Hover accent overlay */}
              <div
                className="card-overlay"
                style={{
                  position: "absolute",
                  inset: 0,
                  background:
                    "linear-gradient(135deg, rgba(230,57,70,0.08) 0%, transparent 60%)",
                  opacity: 0,
                  transition: "opacity 0.5s ease",
                }}
              />

              {/* Bottom glow on hover */}
              <div
                className="card-glow"
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  height: "2px",
                  background:
                    "linear-gradient(90deg, transparent, #E63946, transparent)",
                  opacity: 0,
                  transition: "opacity 0.5s ease",
                }}
              />

              {/* Tag badge */}
              <div
                style={{
                  position: "absolute",
                  top: "16px",
                  left: "16px",
                  background: "rgba(0,0,0,0.6)",
                  backdropFilter: "blur(8px)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  borderRadius: "2px",
                  padding: "3px 10px",
                }}
              >
                <span
                  style={{
                    fontSize: "9px",
                    letterSpacing: "0.2em",
                    textTransform: "uppercase",
                    color: "#999",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  {style.tag}
                </span>
              </div>

              {/* Corner accent */}
              <div
                className="card-corner"
                style={{
                  position: "absolute",
                  top: "12px",
                  right: "12px",
                  width: "20px",
                  height: "20px",
                  borderTop: "1px solid transparent",
                  borderRight: "1px solid transparent",
                  opacity: 0,
                  transition: "all 0.4s ease",
                }}
              />

              {/* Card content */}
              <div
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  right: 0,
                  padding: "24px",
                }}
              >
                {/* Style index */}
                <span
                  style={{
                    fontSize: "10px",
                    color: "#E63946",
                    letterSpacing: "0.15em",
                    fontFamily: "var(--font-heading)",
                  }}
                >
                  {String(i + 1).padStart(2, "0")}
                </span>

                <h3
                  className="font-display"
                  style={{
                    fontSize: "clamp(1.5rem, 2.5vw, 2rem)",
                    color: "#ffffff",
                    letterSpacing: "0.05em",
                    marginTop: "4px",
                    lineHeight: 1,
                  }}
                >
                  {style.name}
                </h3>

                {/* Description — reveals on hover */}
                <p
                  className="card-desc"
                  style={{
                    fontSize: "12px",
                    color: "#aaa",
                    marginTop: "8px",
                    lineHeight: 1.5,
                    opacity: 0,
                    transform: "translateY(6px)",
                    transition: "opacity 0.4s ease 0.1s, transform 0.4s ease 0.1s",
                  }}
                >
                  {style.desc}
                </p>

                {/* Accent line */}
                <div
                  className="card-line"
                  style={{
                    width: "24px",
                    height: "2px",
                    background: "#E63946",
                    marginTop: "12px",
                    transition: "width 0.4s ease",
                  }}
                />
              </div>
            </motion.article>
          ))}
        </motion.div>

        {/* ── Bottom CTA ── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="text-center mt-16 md:mt-20"
        >
          <p style={{ color: "#666", fontSize: "13px", letterSpacing: "0.1em" }}>
            DON&apos;T SEE YOUR STYLE?{" "}
            <a
              href="#booking"
              style={{
                color: "#E63946",
                borderBottom: "1px solid rgba(230,57,70,0.4)",
                paddingBottom: "2px",
                transition: "border-color 0.3s",
                textDecoration: "none",
              }}
            >
              LET&apos;S TALK
            </a>
          </p>
        </motion.div>
      </div>

      {/* Bottom separator */}
      <div
        className="line-separator mt-20 md:mt-28"
        style={{ maxWidth: "800px", margin: "80px auto 0" }}
      />

      {/* Responsive grid CSS */}
      <style>{`
        .tattoo-grid {
          grid-template-columns: repeat(4, 1fr);
        }
        @media (max-width: 1024px) {
          .tattoo-grid {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 640px) {
          .tattoo-grid {
            grid-template-columns: 1fr;
            gap: 10px;
          }
        }
      `}</style>
    </section>
  );
}
