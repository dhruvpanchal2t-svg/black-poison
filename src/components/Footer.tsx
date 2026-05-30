"use client";

import { motion } from "framer-motion";

const quickLinks = [
  { label: "Tattoo Styles", href: "#styles" },
  { label: "Our Artists", href: "#artists" },
  { label: "Portfolio", href: "#portfolio" },
  { label: "Book Consultation", href: "#booking" },
  { label: "Studio Tour", href: "#studio" },
  { label: "FAQ", href: "#faq" },
];

const socials = [
  {
    name: "Instagram",
    href: "https://instagram.com/blackpoisontattoo",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    href: "https://facebook.com/blackpoisontattoo",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="relative bg-surface border-t border-white/5">
      <div className="site-container py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent rounded-sm flex items-center justify-center font-display text-xl text-white">
                BP
              </div>
              <div>
                <div className="font-display text-lg tracking-[0.15em] text-white leading-none">
                  BLACK POISON
                </div>
                <div className="text-[10px] tracking-[0.3em] text-muted uppercase">
                  Tattoo Studio
                </div>
              </div>
            </div>
            <p className="text-sm text-muted leading-relaxed mb-6">
              Ahmedabad&apos;s premier luxury tattoo studio. Where art becomes
              permanent and visions come to life.
            </p>
            {/* Social links */}
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-muted-light hover:border-accent hover:text-accent transition-all duration-300"
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <h3 className="font-heading text-sm tracking-[0.15em] uppercase text-white mb-6">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className="text-sm text-muted hover:text-accent transition-colors duration-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <h3 className="font-heading text-sm tracking-[0.15em] uppercase text-white mb-6">
              Contact
            </h3>
            <div className="space-y-4">
              <div>
                <div className="text-xs tracking-[0.1em] uppercase text-muted mb-1">
                  Address
                </div>
                <p className="text-sm text-muted-light">
                  Ahmedabad, Gujarat
                  <br />
                  India - 380001
                </p>
              </div>
              <div>
                <div className="text-xs tracking-[0.1em] uppercase text-muted mb-1">
                  Phone
                </div>
                <a
                  href="tel:+91XXXXXXXXXX"
                  className="text-sm text-muted-light hover:text-accent transition-colors"
                >
                  +91 XXXXXXXXXX
                </a>
              </div>
              <div>
                <div className="text-xs tracking-[0.1em] uppercase text-muted mb-1">
                  Email
                </div>
                <a
                  href="mailto:info@blackpoisontattoo.com"
                  className="text-sm text-muted-light hover:text-accent transition-colors"
                >
                  info@blackpoisontattoo.com
                </a>
              </div>
            </div>
          </motion.div>

          {/* Hours + Map */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <h3 className="font-heading text-sm tracking-[0.15em] uppercase text-white mb-6">
              Opening Hours
            </h3>
            <div className="space-y-2 mb-6">
              {[
                { day: "Monday - Saturday", time: "11:00 AM - 9:00 PM" },
                { day: "Sunday", time: "By Appointment" },
              ].map((schedule) => (
                <div
                  key={schedule.day}
                  className="flex justify-between text-sm"
                >
                  <span className="text-muted">{schedule.day}</span>
                  <span className="text-muted-light">{schedule.time}</span>
                </div>
              ))}
            </div>

            {/* Mini map placeholder */}
            <div className="relative aspect-video rounded-sm overflow-hidden border border-white/5">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d235013.70717963948!2d72.43965534453708!3d23.020474902834092!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1697000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Black Poison Tattoo Studio Location"
              />
            </div>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} Black Poison Tattoo Studio. All rights
            reserved.
          </p>
          <p className="text-xs text-muted">
            Designed with 🖤 in Ahmedabad
          </p>
        </div>
      </div>
    </footer>
  );
}
