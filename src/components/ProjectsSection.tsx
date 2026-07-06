import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, ExternalLink, Cpu } from "lucide-react";

const projectCards = [
  {
    title: "AR Hand Cricket Game",
    category: "Unity · AR",
    description: "A playful hand cricket experience built for augmented reality.",
    href: "https://arcricketnew.netlify.app/",
    media:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260314_131748_f2ca2a28-fed7-44c8-b9a9-bd9acdd5ec31.mp4",
    featured: true,
  },
  {
    title: "Interactive Projection Mapping",
    category: "Projection Mapping",
    description: "An immersive installation that blends physical surfaces with real-time visuals.",
    href: "https://blackfloorprojection.netlify.app/",
    media:
      "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260324_151826_c7218672-6e92-402c-9e45-f1e0f454bdc4.mp4",
    featured: true,
  },
  {
    title: "AR Filters",
    category: "AR · Social Effects",
    description: "Quick-turn camera filters designed for expressive social experiences.",
  },
  {
    title: "Meditation Environment",
    category: "Unity · Simulation",
    description: "A calm spatial environment focused on presence, motion and focus.",
  },
  {
    title: "AR Application",
    category: "AR Product",
    description: "A utility-style AR app built to explore interaction patterns in 3D space.",
  },
  {
    title: "Flappy Bird in Unity",
    category: "Game Dev",
    description: "A polished game prototype to sharpen mechanics, timing and feedback.",
  },
];

const skills = [
  "Figma",
  "C#",
  "Blender",
  "Unity",
  "AR",
  "VR",
  "XR",
  "WebXR",
  "OpenCV",
  "Projection Mapping",
  "Prompt Engineering",
  "Power Apps",
  "Leadership",
  "Textures",
];

export function ProjectsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  const anim = (i: number) => ({
    initial: { opacity: 0, y: 50 },
    animate: inView ? { opacity: 1, y: 0 } : {},
    transition: { duration: 0.8, delay: 0.1 * i },
  });

  const featuredProjects = projectCards.filter((project) => project.featured);
  const supportingProjects = projectCards.filter((project) => !project.featured);

  return (
    <section
      id="projects"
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
            Projects
          </h2>
          <p className="text-white/40 text-sm hidden md:block">Selected projects & demos</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-6 auto-rows-[minmax(180px,auto)] gap-4 md:gap-6">
          {featuredProjects.map((project, index) => (
            <motion.a
              key={project.title}
              {...anim(index)}
              href={project.href}
              target="_blank"
              rel="noreferrer"
              className={`liquid-glass rounded-3xl overflow-hidden group relative min-h-[320px] ${
                index === 0 ? "md:col-span-4 md:row-span-2" : "md:col-span-2 md:row-span-2"
              }`}
            >
              <video
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                muted
                autoPlay
                loop
                playsInline
                preload="auto"
                src={project.media}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              <div className="relative h-full flex flex-col justify-end p-6 md:p-8">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-white/60 text-xs tracking-widest uppercase">{project.category}</p>
                  <div className="liquid-glass rounded-full p-2">
                    <ExternalLink className="text-white" size={16} />
                  </div>
                </div>
                <h3 className="text-white text-2xl md:text-4xl tracking-tight font-serif mb-2">
                  {project.title}
                </h3>
                <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-lg">
                  {project.description}
                </p>
              </div>
            </motion.a>
          ))}

          <motion.div
            {...anim(2)}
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

          <motion.div
            {...anim(3)}
            className="liquid-glass rounded-3xl p-6 md:p-7 md:col-span-2 flex flex-col justify-between min-h-[180px]"
          >
            <ArrowUpRight className="text-white" size={22} />
            <div>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-2">Skills</p>
              <p className="text-white text-lg md:text-xl font-serif leading-tight mb-4">
                Tools and abilities I use across immersive, creative and interactive work.
              </p>
              <div className="flex flex-wrap gap-2">
                {skills.slice(0, 8).map((skill) => (
                  <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>

          {supportingProjects.map((project, index) => (
            <motion.div
              key={project.title}
              {...anim(index + 4)}
              className="liquid-glass rounded-3xl p-6 md:p-7 md:col-span-2 flex flex-col justify-between min-h-[180px]"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <p className="text-white/40 text-xs tracking-widest uppercase">{project.category}</p>
                <ArrowUpRight className="text-white/60" size={18} />
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-serif leading-tight mb-2">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}

          <motion.div
            {...anim(8)}
            className="liquid-glass rounded-3xl p-6 md:p-7 md:col-span-6"
          >
            <div className="flex items-center justify-between gap-4 mb-5">
              <p className="text-white/40 text-xs tracking-widest uppercase">Skills</p>
              <p className="text-white/40 text-xs tracking-widest uppercase">Full list</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill) => (
                <span key={skill} className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white/85">
                  {skill}
                </span>
              ))}
            </div>
            <div className="mt-6 grid grid-cols-1 md:grid-cols-[1.3fr_0.7fr] gap-4 items-start">
              <div>
                <p className="text-white/40 text-xs tracking-widest uppercase mb-2">Current focus</p>
                <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-2xl">
                  Building sharper AR/VR interfaces, experimenting with hand-tracking, and
                  turning visual ideas into working demos faster.
                </p>
              </div>
              <div className="flex flex-wrap gap-2 justify-start md:justify-end">
                {['AR UX', 'Spatial UI', 'Hand tracking', 'Real-time visuals'].map((item) => (
                  <span key={item} className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/80">
                    {item}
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
