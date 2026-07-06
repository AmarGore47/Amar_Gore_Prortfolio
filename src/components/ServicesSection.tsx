import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Cpu, Glasses, Code2, Sparkles } from "lucide-react";

const projectVideos = {
  a: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4",
  b: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4",
};

export function ServicesSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const anim = (i: number) => ({
    initial: { opacity: 0, y: 50 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay: 0.1 * i },
  });

  return (
    <section
      id="work"
      ref={ref}
      className="bg-black py-28 md:py-40 px-6 overflow-hidden bg-[radial-gradient(ellipse_at_center,_rgba(255,255,255,0.02)_0%,_transparent_60%)]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-white tracking-tight font-serif">
            Selected work
          </h2>
          <p className="text-white/40 text-sm hidden md:block">Projects & experiments</p>
        </motion.div>

        {/* Bento grid */}
        <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-[minmax(180px,auto)] gap-4 md:gap-6">
          {/* Featured video project — large */}
          <motion.div
            {...anim(0)}
            className="liquid-glass rounded-3xl overflow-hidden group md:col-span-4 md:row-span-2 relative min-h-[320px]"
          >
            <video
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              muted autoPlay loop playsInline preload="auto"
              src={projectVideos.a}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
              <div className="flex items-center justify-between mb-3">
                <p className="text-white/60 text-xs tracking-widest uppercase">Unity · AR</p>
                <div className="liquid-glass rounded-full p-2">
                  <ArrowUpRight className="text-white" size={16} />
                </div>
              </div>
              <h3 className="text-white text-2xl md:text-4xl tracking-tight font-serif mb-2">
                Spatial Notebook
              </h3>
              <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-lg">
                An AR sketching tool that lets you pin ideas, references and 3D models to
                the room around you. Built in Unity with ARFoundation.
              </p>
            </div>
          </motion.div>

          {/* Stack card */}
          <motion.div
            {...anim(1)}
            className="liquid-glass rounded-3xl p-6 md:p-7 md:col-span-2 flex flex-col justify-between min-h-[180px]"
          >
            <Cpu className="text-white" size={22} />
            <div>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-2">Stack</p>
              <p className="text-white text-lg md:text-xl font-serif leading-tight">
                Unity · Unreal · WebXR · Three.js · C# · TypeScript
              </p>
            </div>
          </motion.div>

          {/* Stat / focus card */}
          <motion.div
            {...anim(2)}
            className="liquid-glass rounded-3xl p-6 md:p-7 md:col-span-2 flex flex-col justify-between min-h-[180px]"
          >
            <Glasses className="text-white" size={22} />
            <div>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-2">Focus</p>
              <p className="text-white text-lg md:text-xl font-serif leading-tight">
                Spatial UX, hand-tracking interactions, WebXR prototyping.
              </p>
            </div>
          </motion.div>

          {/* Second video project */}
          <motion.div
            {...anim(3)}
            className="liquid-glass rounded-3xl overflow-hidden group md:col-span-3 relative min-h-[260px]"
          >
            <video
              className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              muted autoPlay loop playsInline preload="auto"
              src={projectVideos.b}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
            <div className="relative h-full flex flex-col justify-end p-6 md:p-7">
              <div className="flex items-center justify-between mb-2">
                <p className="text-white/60 text-xs tracking-widest uppercase">WebXR · Three.js</p>
                <div className="liquid-glass rounded-full p-2">
                  <ArrowUpRight className="text-white" size={16} />
                </div>
              </div>
              <h3 className="text-white text-xl md:text-2xl tracking-tight font-serif">
                Portal Playground
              </h3>
              <p className="text-white/60 text-sm leading-relaxed">
                Browser-based VR sandbox for testing depth, occlusion and portal shaders.
              </p>
            </div>
          </motion.div>

          {/* Now / status card */}
          <motion.div
            {...anim(4)}
            className="liquid-glass rounded-3xl p-6 md:p-7 md:col-span-3 flex flex-col justify-between min-h-[260px]"
          >
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-60" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white" />
              </span>
              <p className="text-white/60 text-xs tracking-widest uppercase">Currently</p>
            </div>
            <div>
              <p className="text-white text-xl md:text-2xl font-serif leading-tight mb-3">
                Studying CSE — AR/VR specialization. Prototyping a hand-tracked VR
                classroom for my third-year project.
              </p>
              <div className="flex gap-2 mt-4 flex-wrap">
                <span className="liquid-glass rounded-full px-3 py-1 text-white/80 text-xs">
                  <Code2 className="inline mr-1" size={12} /> Building
                </span>
                <span className="liquid-glass rounded-full px-3 py-1 text-white/80 text-xs">
                  <Sparkles className="inline mr-1" size={12} /> Learning shaders
                </span>
                <span className="liquid-glass rounded-full px-3 py-1 text-white/80 text-xs">
                  Open to internships
                </span>
              </div>
            </div>
          </motion.div>

          {/* Contact CTA — full width */}
          <motion.a
            id="contact"
            href="mailto:amar@example.com"
            {...anim(5)}
            className="liquid-glass rounded-3xl p-8 md:p-10 md:col-span-6 flex flex-col md:flex-row md:items-center md:justify-between gap-6 group hover:bg-white/[0.02] transition-colors"
          >
            <div>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-3">Get in touch</p>
              <h3 className="text-white text-3xl md:text-5xl font-serif tracking-tight">
                Let's build <em className="italic text-white/60">something immersive</em>.
              </h3>
            </div>
            <div className="liquid-glass rounded-full p-5 group-hover:scale-110 transition-transform">
              <ArrowUpRight className="text-white" size={28} />
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
