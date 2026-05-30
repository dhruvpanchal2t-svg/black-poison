"use client";

import dynamic from "next/dynamic";
import LoadingScreen from "@/components/LoadingScreen";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MobileCTA from "@/components/MobileCTA";

// Lazy load below-fold sections for performance
const TattooStyles = dynamic(() => import("@/components/TattooStyles"), {
  ssr: false,
});
const ArtistShowcase = dynamic(() => import("@/components/ArtistShowcase"), {
  ssr: false,
});
const PortfolioGallery = dynamic(
  () => import("@/components/PortfolioGallery"),
  { ssr: false }
);
const BookingForm = dynamic(() => import("@/components/BookingForm"), {
  ssr: false,
});
const StudioExperience = dynamic(
  () => import("@/components/StudioExperience"),
  { ssr: false }
);
const Testimonials = dynamic(() => import("@/components/Testimonials"), {
  ssr: false,
});
const FAQ = dynamic(() => import("@/components/FAQ"), { ssr: false });
const Footer = dynamic(() => import("@/components/Footer"), { ssr: false });

export default function Home() {
  return (
    <>
      <LoadingScreen />
      <Navbar />

      <main>
        <HeroSection />
        <TattooStyles />
        <ArtistShowcase />
        <PortfolioGallery />
        <BookingForm />
        <StudioExperience />
        <Testimonials />
        <FAQ />
      </main>

      <Footer />
      <MobileCTA />
    </>
  );
}
