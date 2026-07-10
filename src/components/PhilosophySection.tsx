import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fullSkills = [
  "Unity",
  "AR",
  "VR",
  "XR",
  "WebXR",
  "OpenCV",
  "Projection Mapping",
  "Figma",
  "Blender",
  "C#",
  "Textures",
  "Prompt Engineering",
  "Power Apps",
  "Leadership",
];

const focusSkills = ["AR UX", "Spatial UI", "Hand tracking", "Real-time visuals"];

export function PhilosophySection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="bg-black py-24 md:py-36 px-6 overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(255,255,255,0.03)_0%,_transparent_70%)]"
    >
      <div className="max-w-6xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-4xl md:text-6xl lg:text-7xl text-white tracking-tight mb-10 md:mb-14 font-serif"
        >
          Skills <em className="italic text-white/40">/</em> Reality
        </motion.h2>
        <div className="grid grid-cols-1 lg:grid-cols-[0.95fr_1.05fr] gap-8 md:gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="rounded-3xl overflow-hidden aspect-[4/3] border border-white/10 bg-white/5 shadow-2xl"
          >
            <video
              className="w-full h-full object-cover"
              muted
              autoPlay
              loop
              playsInline
              preload="auto"
              src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260307_083826_e938b29f-a43a-41ec-a153-3d4730578ab8.mp4"
            />
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-6 md:p-8 flex flex-col gap-8"
          >
            <div>
              <div className="flex items-center justify-between gap-4 mb-5">
                <p className="text-white/40 text-xs tracking-[0.3em] uppercase">Skills</p>
                <p className="text-white/40 text-xs tracking-[0.3em] uppercase">Full list</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {fullSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-black/25 px-4 py-2 text-xs text-white/85 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.02)]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-4 items-center">
              <div>
                <p className="text-white/40 text-xs tracking-[0.3em] uppercase mb-3">
                  Current focus
                </p>
                <p className="text-white/75 text-base md:text-lg leading-relaxed max-w-2xl">
                  Building sharper AR/VR interfaces, experimenting with hand-tracking, and turning
                  visual ideas into working demos faster.
                </p>
              </div>

              <div className="flex flex-wrap gap-2 justify-start lg:justify-end">
                {focusSkills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 bg-black/25 px-3 py-1.5 text-xs text-white/80"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
