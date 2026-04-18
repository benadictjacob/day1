import { FadeUp, LineReveal } from "../AnimatedText";
import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const IMG_1 = "https://images.unsplash.com/photo-1532996122724-e3c354a0b15b?w=600&q=80&auto=format";
const IMG_2 = "https://images.unsplash.com/photo-1769501378399-bbea7f5cfc94?w=600&q=80&auto=format";
const IMG_3 = "https://images.unsplash.com/photo-1505235687559-28b5f54645b7?w=600&q=80&auto=format";

const items = [
  {
    title: "Diverse Waste Solutions",
    image: IMG_1,
    description: "Tailored systems for organic, industrial, and municipal waste. We don't just process; we optimize for maximum material recovery."
  },
  {
    title: "Resource Recovery",
    image: IMG_2,
    description: "Advanced technology to extract value and energy from what others discard. Turning liability into pure asset."
  },
  {
    title: "Generational Impact",
    image: IMG_3,
    description: "Every process we design is measured by the world it leaves behind for the next generation. Long-term thinking built in."
  }
];

function WhatWeDoCard({ item, index }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <motion.div
      ref={ref}
      data-testid={`what-we-do-card-${index}`}
      className="group flex flex-col cursor-pointer"
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="w-full aspect-[4/3] overflow-hidden mb-8 relative">
        <img
          src={item.image}
          alt={item.title}
          className="w-full h-full object-cover transition-transform duration-[1.2s] ease-out group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-primary/5 group-hover:bg-transparent transition-colors duration-500" />
      </div>

      <span className="font-display text-[10px] tracking-[0.3em] font-semibold uppercase mb-3 text-primary">
        0{index + 1}
      </span>

      <h3 className="font-display text-2xl md:text-3xl font-bold mb-5 text-foreground group-hover:text-primary transition-colors duration-300">
        {item.title}
      </h3>

      <p className="text-base font-light leading-relaxed text-foreground/60">
        {item.description}
      </p>

      <div className="mt-6 h-[1px] bg-border group-hover:bg-primary transition-colors duration-500" />
    </motion.div>
  );
}

export default function WhatWeDo() {
  return (
    <section data-testid="what-we-do-section" className="bg-background py-28 md:py-36 px-6 md:px-12 relative">
      {/* Decorative number */}
      <div className="absolute top-16 left-8 md:left-20 font-display text-[20vw] md:text-[15vw] font-bold text-foreground/[0.02] leading-none select-none pointer-events-none">
        02
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-20 md:mb-28 gap-6">
          <FadeUp>
            <h2 className="font-display text-5xl md:text-7xl font-bold text-foreground">
              What We Do
            </h2>
          </FadeUp>

          <LineReveal delay={0.2}>
            <p className="font-display text-xs tracking-[0.2em] uppercase text-foreground/40 max-w-xs">
              Transforming waste into value, one system at a time
            </p>
          </LineReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-14">
          {items.map((item, index) => (
            <WhatWeDoCard key={index} item={item} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
