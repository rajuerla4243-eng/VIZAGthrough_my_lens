import React from 'react';
import { motion } from 'motion/react';

export const FinalLetterSection: React.FC = () => {
  return (
    <section
      id="thank-you-vizag"
      className="relative bg-gradient-to-b from-[#FAF5EC] via-[#F4ECE0] to-[#EFE4D3] text-[#172632] py-28 md:py-36 border-t border-[#172632]/10"
    >
      <div className="max-w-4xl mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="space-y-4">
            <p className="font-mono text-xs tracking-widest text-[#D98A5F]">
              FINAL PAGE · GRATITUDE
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#0F3D56] leading-[1.06] text-balance">
              For me, Vizag is not just a city—it is everything.
            </h2>
          </div>

          {/* Personal Story Body */}
          <div className="space-y-7 pt-8 border-t border-[#172632]/12">
            <p className="font-editorial text-2xl sm:text-[1.75rem] leading-[1.45] text-[#0F3D56]">
              Coming from a film industry family taught me so much. It taught me
              never to lose hope—even on the hardest days—and it taught me
              where I should stand in life.
            </p>

            <p className="text-base md:text-lg leading-[1.8] text-[#354652]">
              When I say movies are like home, I truly mean every word of it—because
              they equally taught me, helped me grow, and shaped the person I am
              becoming. Every story, every screen, and every celebration carried
              me forward when I needed strength the most.
            </p>

            <p className="text-base md:text-lg leading-[1.8] text-[#354652]">
              And the beaches—I can never get bored of being there. They have
              always held a sense of comfort for me, and they have always been
              the one place where I go to find my spark back.
            </p>
          </div>

          {/* Closing Signature Line */}
          <div className="pt-10 border-t border-[#172632]/12 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-4">
            <p className="font-editorial italic text-2xl sm:text-3xl text-[#D98A5F]">
              “Thank you, Vizag, for letting me be myself.”
            </p>
            <span className="font-mono text-xs tracking-wider text-[#526370]">
              WITH ALL MY HEART
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
