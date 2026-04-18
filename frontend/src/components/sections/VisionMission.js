import { CharReveal, WordReveal, FadeUp } from "../AnimatedText";

export default function VisionMission() {
  return (
    <section data-testid="vision-mission-section" className="flex flex-col md:flex-row w-full min-h-[75vh]">
      {/* Vision */}
      <div className="flex-1 bg-primary text-primary-foreground p-10 md:p-16 lg:p-24 flex flex-col justify-center relative overflow-hidden">
        <div className="absolute top-8 right-8 font-display text-[18vw] md:text-[10vw] font-bold text-white/[0.03] leading-none select-none">
          V
        </div>
        <div className="relative z-10 max-w-xl mx-auto md:mx-0">
          <FadeUp>
            <span className="font-display text-[10px] tracking-[0.3em] font-semibold uppercase mb-10 block opacity-50">
              Vision
            </span>
          </FadeUp>

          <WordReveal
            text="To become the heartbeat of environmental restoration - pioneering a future where the Earth is fully revived, and every community lives in harmony with a clean, waste-free ecosystem."
            className="text-xl md:text-2xl lg:text-3xl font-light leading-relaxed opacity-90"
            delay={0.1}
            as="p"
          />
        </div>
      </div>

      {/* Mission */}
      <div className="flex-1 bg-background text-foreground p-10 md:p-16 lg:p-24 flex flex-col justify-center relative overflow-hidden">
        <div className="absolute top-8 right-8 font-display text-[18vw] md:text-[10vw] font-bold text-foreground/[0.02] leading-none select-none">
          M
        </div>
        <div className="relative z-10 max-w-xl mx-auto md:mx-0">
          <FadeUp>
            <span className="font-display text-[10px] tracking-[0.3em] font-semibold uppercase mb-10 block text-foreground/40">
              Mission
            </span>
          </FadeUp>

          <CharReveal
            text="To spearhead the global transition from a linear throwaway culture to a circular economy."
            className="font-display text-xl md:text-2xl lg:text-3xl font-bold leading-relaxed text-primary"
            delay={0.1}
            as="p"
          />

          <WordReveal
            text="Providing innovative, scalable solutions that transform diverse waste streams into high-value resources for the generations that follow."
            className="text-lg md:text-xl font-light leading-relaxed text-foreground/60 mt-8"
            delay={0.3}
            as="p"
          />
        </div>
      </div>
    </section>
  );
}
