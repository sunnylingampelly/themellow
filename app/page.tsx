import Cursor from "@/components/Cursor";
import MusicPlayer from "@/components/MusicPlayer";
import ScrollProgress from "@/components/ScrollProgress";
import Navigation from "@/components/Navigation";
import MobileNav from "@/components/MobileNav";
import Hero from "@/components/Hero";
import HealingPath from "@/components/HealingPath";
import Experiences from "@/components/Experiences";
import WhyMellow from "@/components/WhyMellow";
import PanoramicSection from "@/components/PanoramicSection";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";
import WhatsAppFloat from "@/components/WhatsAppFloat";

/* Fog divider — tall strip overlapping both sections, soft fade top & bottom */
function FogDivider() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: "relative",
        width: "100%",
        height: 80,
        zIndex: 10,
        pointerEvents: "none",
        userSelect: "none",
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/fog-5.webp"
        alt=""
        style={{
          position: "absolute", inset: 0,
          width: "100%", height: "100%",
          objectFit: "cover", objectPosition: "center center",
        }}
      />
      {/* Soft fade — top dissolves into hero, bottom dissolves into next section */}
      <div style={{
        position: "absolute", inset: 0,
        background:
          "linear-gradient(180deg, var(--bg-deep) 0%, transparent 38%, transparent 62%, var(--bg-deep) 100%)",
      }} />
    </div>
  );
}

export default function Home() {
  return (
    <SmoothScroll>
      {/* Global overlays */}
      <Cursor />
      <MusicPlayer />
      <ScrollProgress />

      {/* Site */}
      <Navigation />
      <MobileNav />
      <main className="pb-20 md:pb-0">
        <Hero />
        <FogDivider />
        <HealingPath />

        {/* Cockatoo — floats freely between sections, independent of both */}
        <div style={{
          position: "relative",
          zIndex: 20,
          display: "flex",
          justifyContent: "flex-end",
          paddingRight: "6%",
          marginTop: -140,
          marginBottom: -180,
          pointerEvents: "none",
          userSelect: "none",
        }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <video
            src="/images/cockatoo-2.webm"
            autoPlay
            muted
            loop
            playsInline
            aria-hidden="true"
            style={{ height: 380, width: "auto", display: "block", objectFit: "contain" }}
          />
        </div>

        <Experiences />
        <WhyMellow />
        <PanoramicSection />
        <Reviews />
        <FAQ />
      </main>
      <WhatsAppFloat />
      <Footer />
    </SmoothScroll>
  );
}
