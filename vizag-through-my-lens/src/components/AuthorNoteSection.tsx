import React from 'react';
import { motion } from 'motion/react';

export const AuthorNoteSection: React.FC = () => {
  return (
    <section
      id="my-note"
      className="relative bg-[#FAF5EC] text-[#172632] py-24 md:py-36 border-t border-[#172632]/10"
    >
      <div className="max-w-[1200px] mx-auto px-6 md:px-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="space-y-16"
        >
          {/* Broadsheet Opening Statement */}
          <div className="max-w-4xl mx-auto text-center">
            <p className="font-mono text-xs tracking-widest text-[#D98A5F] mb-4">
              A FEELING WE ALL SHARE · FROM MY HEART
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl md:text-6xl font-semibold tracking-tight text-[#0F3D56] leading-[1.08] text-balance">
              Some cities you simply visit. Others quietly raise you.
            </h2>
          </div>

          {/* Universal & Personal Letter Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 pt-12 border-t border-[#172632]/12 items-start">
            <div className="lg:col-span-7 space-y-6 font-editorial text-2xl sm:text-[1.75rem] leading-[1.42] text-[#0F3D56]">
              <p>
                If you have ever stood by the Vizag shore at dusk and felt the
                day’s weight wash away with the tide, you already know why the
                beaches here feel less like a place and more like a comfort
                zone.
              </p>
              <p>
                And if you have ever stood outside a packed Vizag theatre under
                glowing banners and roaring cheers, you know why movies here
                never felt like just entertainment—they felt like home.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-5 text-sm md:text-base leading-relaxed text-[#526370]">
              <p>
                For me, Vizag will forever be the city I love the most. Its
                beaches and its TFI celebrations meant everything—they shaped
                my quietest mornings and my loudest, happiest nights.
              </p>
              <p className="text-[#172632] font-medium">
                This is not just a website. It is a whole part of my heart, my
                home, and the comfort I grew up alongside—shared openly so
                anyone who loves this coast and its cinema can feel it too.
              </p>
            </div>
          </div>

          {/* 3-Pillar Shared Sentiment Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-12 border-t border-[#172632]/12">
            <div className="space-y-2">
              <p className="font-mono text-[11px] tracking-widest text-[#1B5E7A]">
                01 · THE SHORELINE
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#0F3D56]">
                A Comfort Zone
              </h3>
              <p className="text-sm text-[#526370] leading-relaxed">
                Where salt air, golden horizons, and unhurried waves welcome
                every heart without asking a single question.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] tracking-widest text-[#9F1239]">
                02 · THE CINEMA
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#0F3D56]">
                A Shared Home
              </h3>
              <p className="text-sm text-[#526370] leading-relaxed">
                Where painted signboards, celebration confetti, and first-day
                magic turn a whole street of strangers into family.
              </p>
            </div>

            <div className="space-y-2">
              <p className="font-mono text-[11px] tracking-widest text-[#D98A5F]">
                03 · FOREVER VIZAG
              </p>
              <h3 className="font-editorial text-2xl font-semibold text-[#0F3D56]">
                Grown Alongside It
              </h3>
              <p className="text-sm text-[#526370] leading-relaxed">
                Not just photographs in a frame, but memories of growing up
                with a city that stays in your heartbeat forever.
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
