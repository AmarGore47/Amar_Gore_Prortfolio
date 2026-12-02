import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, ExternalLink } from "lucide-react";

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
  {
    title: "Labvarse",
    category: "WebXR · Virtual Lab",
    description: "An interactive virtual lab experience built for WebXR.",
    href: "https://webxr-labverse.vercel.app/",
  },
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
              aria-label={`Open live demo for ${project.title}`}
              className={`liquid-glass rounded-3xl overflow-hidden group relative min-h-[320px] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 ${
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
                  <p className="text-white/60 text-xs tracking-widest uppercase">
                    {project.category}
                  </p>
                  <div className="flex items-center gap-2">
                    <span className="rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] tracking-[0.25em] uppercase text-white">
                      Live demo
                    </span>
                    <div className="liquid-glass rounded-full p-2 transition-transform duration-300 group-hover:scale-110">
                      <ExternalLink className="text-white" size={16} />
                    </div>
                  </div>
                </div>
                <h3 className="text-white text-2xl md:text-4xl tracking-tight font-serif mb-2">
                  {project.title}
                </h3>
                <p className="text-white/70 text-sm md:text-base leading-relaxed max-w-lg">
                  {project.description}
                </p>
                <p className="mt-5 text-white/50 text-xs tracking-[0.25em] uppercase">
                  Click to open demo
                </p>
              </div>
            </motion.a>
          ))}

          {supportingProjects.map((project, index) => (
            <motion.div
              key={project.title}
              {...anim(index + 2)}
              className="liquid-glass rounded-3xl p-6 md:p-7 md:col-span-2 flex flex-col justify-between min-h-[180px]"
            >
              <div className="flex items-center justify-between gap-4 mb-6">
                <p className="text-white/40 text-xs tracking-widest uppercase">
                  {project.category}
                </p>
                {project.href ? (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Open live project for ${project.title}`}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] tracking-[0.25em] uppercase text-white/60 transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                  >
                    Live project <ArrowUpRight className="ml-1 inline" size={12} />
                  </a>
                ) : (
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] tracking-[0.25em] uppercase text-white/60">
                    Info card
                  </span>
                )}
              </div>
              <div>
                <h3 className="text-white text-lg md:text-xl font-serif leading-tight mb-2">
                  {project.title}
                </h3>
                <p className="text-white/60 text-sm leading-relaxed">{project.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
