import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Briefcase, FolderKanban } from "lucide-react";

const experiences = [
  {
    title: "Veloces.ltd",
    type: "Internship",
    summary: "Worked on immersive and interactive development tasks during my internship.",
    icon: Briefcase,
  },
  {
    title: "Rush XR",
    type: "Internship",
    summary: "Built and iterated on XR-focused ideas, prototypes, and visual interactions.",
    icon: Briefcase,
  },
  {
    title: "MSWA",
    type: "Project · Austrian company",
    summary: "Worked on a project for MSWA and contributed to the company-side experience.",
    icon: FolderKanban,
  },
];

export function ExperienceSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="experience"
      ref={ref}
      className="bg-black py-28 md:py-40 px-6 overflow-hidden"
    >
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-white tracking-tight font-serif">
            Experience
          </h2>
          <p className="text-white/40 text-sm hidden md:block">Internships and company project work</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {experiences.map((experience, index) => {
            const Icon = experience.icon;
            return (
              <motion.div
                key={experience.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: 0.1 * index }}
                className="liquid-glass rounded-3xl p-6 md:p-7 min-h-[220px] flex flex-col justify-between"
              >
                <div className="flex items-start justify-between gap-4 mb-8">
                  <Icon className="text-white" size={22} />
                  <ArrowUpRight className="text-white/60" size={18} />
                </div>
                <div>
                  <p className="text-white/40 text-xs tracking-widest uppercase mb-2">{experience.type}</p>
                  <h3 className="text-white text-xl md:text-2xl font-serif leading-tight mb-3">
                    {experience.title}
                  </h3>
                  <p className="text-white/60 text-sm md:text-base leading-relaxed">
                    {experience.summary}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
