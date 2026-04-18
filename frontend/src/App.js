import { useState, useCallback } from "react";
import "@/App.css";
import Splash from "@/components/Splash";
import Navbar from "@/components/Navbar";
import Hero from "@/components/sections/Hero";
import DualPanel from "@/components/sections/DualPanel";
import Belief from "@/components/sections/Belief";
import Story from "@/components/sections/Story";
import Ticker from "@/components/sections/Ticker";
import WhatWeDo from "@/components/sections/WhatWeDo";
import VisionMission from "@/components/sections/VisionMission";
import CTA from "@/components/sections/CTA";
import Footer from "@/components/sections/Footer";

function App() {
  const [splashDone, setSplashDone] = useState(false);

  const handleSplashComplete = useCallback(() => {
    setSplashDone(true);
  }, []);

  return (
    <div className="App grain-overlay">
      {/* Splash overlay - always on top, removes itself */}
      {!splashDone && <Splash onComplete={handleSplashComplete} />}

      {/* Main content - always rendered, revealed when splash done */}
      <div
        data-testid="main-content"
        className="min-h-screen bg-background text-foreground font-sans"
        style={{
          opacity: splashDone ? 1 : 0,
          transition: "opacity 0.5s ease"
        }}
      >
        <Navbar />
        <main>
          <Hero />
          <DualPanel />
          <Belief />
          <Story />
          <Ticker />
          <WhatWeDo />
          <VisionMission />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
