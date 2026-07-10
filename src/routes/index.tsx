import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  Boxes,
  FileText,
  Github,
  Linkedin,
  Mail,
  Menu,
  Phone,
} from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { FeaturedVideoSection } from "@/components/FeaturedVideoSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

const navItems = [
  { label: "About", href: "#about", id: "about" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export const Route = createFileRoute("/")({
  component: Index,
});

function animateOpacity(el: HTMLVideoElement, to: number, duration = 500) {
  const from = parseFloat(el.style.opacity || "0");
  const start = performance.now();
  const step = (now: number) => {
    const t = Math.min(1, (now - start) / duration);
    el.style.opacity = String(from + (to - from) * t);
    if (t < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function Hero({ activeSection }: { activeSection: string }) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadingOut = useRef(false);

  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    v.style.opacity = "0";

    const onCanPlay = () => {
      v.play().catch(() => {});
      animateOpacity(v, 1, 500);
    };
    const onTimeUpdate = () => {
      if (!fadingOut.current && v.duration && v.duration - v.currentTime <= 0.55) {
        fadingOut.current = true;
        animateOpacity(v, 0, 500);
      }
    };
    const onEnded = () => {
      v.style.opacity = "0";
      setTimeout(() => {
        v.currentTime = 0;
        v.play().catch(() => {});
        fadingOut.current = false;
        animateOpacity(v, 1, 500);
      }, 100);
    };

    v.addEventListener("canplay", onCanPlay);
    v.addEventListener("timeupdate", onTimeUpdate);
    v.addEventListener("ended", onEnded);
    return () => {
      v.removeEventListener("canplay", onCanPlay);
      v.removeEventListener("timeupdate", onTimeUpdate);
      v.removeEventListener("ended", onEnded);
    };
  }, []);

  const whatsappUrl =
    "https://wa.me/918237244401?text=Hi%20Amar%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect.";

  return (
    <section className="min-h-screen overflow-hidden relative flex flex-col bg-black">
      <video
        ref={videoRef}
        className="absolute inset-0 w-full h-full object-cover object-bottom"
        style={{ opacity: 0 }}
        muted
        autoPlay
        playsInline
        preload="auto"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260405_074625_a81f018a-956b-43fb-9aee-4d1508e30e6a.mp4"
      />

      <nav className="fixed top-4 left-0 right-0 z-30 px-4 sm:px-6">
        <div className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex items-center gap-2">
              <Boxes size={22} className="text-white" />
              <span className="text-white font-semibold text-lg tracking-wide">Amar Gore</span>
            </div>
            <div className="hidden md:flex items-center gap-8 ml-8">
              {navItems.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <a
                    key={item.id}
                    className={`rounded-full px-3 py-2 text-sm font-medium transition-colors ${
                      isActive ? "bg-white text-black" : "text-white/70 hover:text-white"
                    }`}
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.label}
                  </a>
                );
              })}
            </div>
          </div>
          <div className="flex items-center gap-3">
            <a
              href="/resume.pdf"
              download
              className="hidden sm:inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-white text-sm font-medium transition-all hover:bg-white/10"
            >
              <FileText size={16} />
              PDF Resume
            </a>
            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
            >
              Contact
            </a>

            <a
              href="#contact"
              className="sm:hidden inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-black"
            >
              Contact
            </a>

            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  className="sm:hidden inline-flex items-center justify-center rounded-full border border-white/15 bg-white/5 p-2 text-white"
                  aria-label="Open navigation menu"
                >
                  <Menu size={18} />
                </button>
              </SheetTrigger>
              <SheetContent side="right" className="border-white/10 bg-black text-white">
                <SheetHeader className="text-left">
                  <SheetTitle className="text-2xl font-serif text-white">Navigate</SheetTitle>
                  <SheetDescription className="text-white/55">
                    Jump to any section, open the resume PDF, or contact me directly.
                  </SheetDescription>
                </SheetHeader>

                <div className="mt-8 grid gap-2">
                  {navItems.map((item) => (
                    <SheetClose asChild key={item.id}>
                      <a
                        href={item.href}
                        className={`rounded-2xl border px-4 py-3 transition-colors ${
                          activeSection === item.id
                            ? "border-white bg-white text-black"
                            : "border-white/10 bg-white/5 text-white/85 hover:bg-white/10"
                        }`}
                      >
                        {item.label}
                      </a>
                    </SheetClose>
                  ))}
                </div>

                <div className="mt-8 grid gap-3">
                  <SheetClose asChild>
                    <a
                      href="/resume.pdf"
                      download
                      className="inline-flex items-center justify-center rounded-full bg-white px-5 py-3 text-sm font-medium text-black"
                    >
                      Download PDF resume
                    </a>
                  </SheetClose>
                  <SheetClose asChild>
                    <a
                      href="#contact"
                      className="inline-flex items-center justify-center rounded-full border border-white/15 bg-transparent px-5 py-3 text-sm font-medium text-white"
                    >
                      Contact me
                    </a>
                  </SheetClose>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </nav>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pt-28 pb-12 text-center -translate-y-[10%] gap-8">
        <p className="text-white/60 text-xs md:text-sm tracking-[0.3em] uppercase">
          CSE · AR / VR · Student Developer
        </p>
        <h1 className="text-6xl md:text-8xl lg:text-9xl text-white tracking-tight font-serif leading-none">
          Amar <em className="italic text-white/70">Gore</em>
        </h1>
        <p className="text-white/80 text-sm md:text-base leading-relaxed px-4 max-w-xl">
          I build immersive AR/VR experiences and spatial interfaces — where computer science
          meets the next reality.
        </p>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full max-w-2xl justify-center">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-8 py-3 text-sm font-medium text-black transition-transform hover:scale-[1.02]"
          >
            View my work
            <ArrowRight size={18} />
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noreferrer"
            className="liquid-glass inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-medium text-white transition-colors hover:bg-white/10"
          >
            Let's talk
          </a>
        </div>

        <div className="flex flex-wrap justify-center gap-3 text-xs uppercase tracking-[0.25em] text-white/45">
          <Link to="/resume" className="hover:text-white transition-colors">
            Resume
          </Link>
          <span>•</span>
          <a href="#contact" className="hover:text-white transition-colors">
            Contact
          </a>
        </div>
      </div>

      <div className="relative z-10 flex flex-wrap justify-center gap-3 pb-12 px-6">
        <a href={whatsappUrl} target="_blank" rel="noreferrer" className="liquid-glass rounded-full px-5 py-3 text-white/85 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 text-sm">
          <Mail size={18} />
          WhatsApp me
        </a>
        <a href="tel:+918237244401" className="liquid-glass rounded-full px-5 py-3 text-white/85 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 text-sm">
          <Phone size={18} />
          +91 82372 44401
        </a>
        <a href="https://www.linkedin.com/in/amar-gore-704205320/" target="_blank" rel="noreferrer" className="liquid-glass rounded-full px-5 py-3 text-white/85 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 text-sm">
          <Linkedin size={18} />
          linkedin.com/in/amar-gore-704205320
        </a>
        <a href="https://github.com/AmarGore47" target="_blank" rel="noreferrer" className="liquid-glass rounded-full px-5 py-3 text-white/85 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 text-sm">
          <Github size={18} />
          GitHub
        </a>
      </div>

    </section>
  );
}

function Index() {
  const [activeSection, setActiveSection] = useState("about");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((left, right) => right.intersectionRatio - left.intersectionRatio);

        if (visibleSections[0]?.target.id) {
          setActiveSection(visibleSections[0].target.id);
        }
      },
      {
        threshold: [0.2, 0.35, 0.6],
        rootMargin: "-20% 0px -50% 0px",
      },
    );

    navItems.forEach((item) => {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <main className="bg-black">
      <Hero activeSection={activeSection} />
      <AboutSection />
      <FeaturedVideoSection />
      <PhilosophySection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
