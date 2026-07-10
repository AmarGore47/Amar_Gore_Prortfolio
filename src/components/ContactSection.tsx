import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowUpRight, Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";

export function ContactSection() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const gmailComposeUrl =
    "https://mail.google.com/mail/?view=cm&fs=1&to=goreamar5077@gmail.com&su=Portfolio%20inquiry%20from%20your%20website";

  return (
    <section id="contact" ref={ref} className="bg-black py-28 md:py-40 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="flex items-end justify-between mb-12 md:mb-16"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl text-white tracking-tight font-serif">
            Contact
          </h2>
          <p className="text-white/40 text-sm hidden md:block">Mail, phone, links, and location</p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="liquid-glass rounded-3xl p-8 md:p-10 flex flex-col gap-8"
        >
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
            <div>
              <p className="text-white/40 text-xs tracking-widest uppercase mb-3">Get in touch</p>
              <h3 className="text-white text-3xl md:text-5xl font-serif tracking-tight mb-3">
                Let's build <em className="italic text-white/60">something immersive</em>.
              </h3>
              <p className="text-white/60 text-sm md:text-base max-w-2xl leading-relaxed">
                Pune, Maharashtra, India · Available for AR, VR, XR and creative tech work.
              </p>
            </div>
            <div className="liquid-glass rounded-full p-5 self-start md:self-auto">
              <ArrowUpRight className="text-white" size={28} />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-5 gap-3">
            <a
              href={gmailComposeUrl}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white/85 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2 text-sm"
            >
              <Mail size={16} />
              goreamar5077@gmail.com
            </a>
            <a
              href="tel:+918237244401"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white/85 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2 text-sm"
            >
              <Phone size={16} />
              +91 82372 44401
            </a>
            <a
              href="https://github.com/AmarGore47"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white/85 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2 text-sm"
            >
              <Github size={16} />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/amar-gore-704205320/"
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white/85 hover:text-white hover:bg-white/10 transition-colors flex items-center gap-2 text-sm"
            >
              <Linkedin size={16} />
              LinkedIn
            </a>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-white/85 flex items-center gap-2 text-sm">
              <MapPin size={16} />
              Pune, Maharashtra, India
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
