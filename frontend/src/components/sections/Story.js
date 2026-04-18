import { WordReveal, FadeUp, ScaleReveal, LineReveal } from "../AnimatedText";

const IMG_FOREST = "https://images.unsplash.com/photo-1675371788315-60fa0ef48267?w=900&q=80&auto=format";

export default function Story() {
  return (
    <section id="about" data-testid="story-section" className="bg-background flex flex-col md:flex-row">
      {/* Text side */}
      <div className="flex-1 p-10 md:p-16 lg:p-24 flex flex-col justify-center order-2 md:order-1">
        <div className="max-w-2xl ml-auto">
          <LineReveal>
            <span className="font-display text-[10px] tracking-[0.3em] font-semibold uppercase mb-12 block text-primary">
              From Problem to Purpose
            </span>
          </LineReveal>

          <div className="space-y-7">
            <WordReveal
              text="ReVearth wasn't born in a boardroom; it was born from the lived experiences of four individuals who refused to look the other way."
              className="text-base md:text-lg font-light leading-relaxed text-foreground/75"
              delay={0.1}
              as="p"
            />
            <WordReveal
              text="We are four founders coming from vastly different professional backgrounds, but we shared one common frustration: the mounting waste crisis we encountered in our day-to-day lives."
              className="text-base md:text-lg font-light leading-relaxed text-foreground/75"
              delay={0.15}
              as="p"
            />
            <WordReveal
              text="Whether it was the pollution in our neighbourhoods or the inefficiency of current systems, we realized that the world didn't need another waste management company. It needed a bold idea."
              className="text-base md:text-lg font-light leading-relaxed text-foreground/75"
              delay={0.2}
              as="p"
            />

            <FadeUp delay={0.4}>
              <p className="font-display text-xl md:text-2xl font-bold text-primary pt-6 leading-snug">
                We aren't just building a company; we are reviving the future.
              </p>
            </FadeUp>
          </div>
        </div>
      </div>

      {/* Image side */}
      <div className="flex-1 order-1 md:order-2 h-[55vh] md:h-auto overflow-hidden relative">
        <ScaleReveal className="w-full h-full">
          <img
            src={IMG_FOREST}
            alt="Lush green forest aerial view"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </ScaleReveal>
        <div className="absolute inset-0 bg-gradient-to-r from-background/20 to-transparent md:from-background/10" />
      </div>
    </section>
  );
}
