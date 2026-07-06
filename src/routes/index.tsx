import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState } from "react";
import { ArrowRight, Boxes, Github, Linkedin, Mail, Phone } from "lucide-react";
import { AboutSection } from "@/components/AboutSection";
import { FeaturedVideoSection } from "@/components/FeaturedVideoSection";
import { ExperienceSection } from "@/components/ExperienceSection";
import { ContactSection } from "@/components/ContactSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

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

function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const fadingOut = useRef(false);
  const [hireMeOpen, setHireMeOpen] = useState(false);
  const [hireName, setHireName] = useState("");
  const [hireEmail, setHireEmail] = useState("");
  const [hireSubject, setHireSubject] = useState("");
  const [hireMessage, setHireMessage] = useState("");

  const gmailComposeUrl = useMemo(() => {
    const subject = hireSubject || "Portfolio inquiry from your website";
    const bodyLines = [
      `Name: ${hireName || ""}`,
      `Email: ${hireEmail || ""}`,
      "",
      hireMessage || "",
    ].join("\n");

    const params = new URLSearchParams({
      view: "cm",
      fs: "1",
      to: "goreamar5077@gmail.com",
      su: subject,
      body: bodyLines,
    });

    return `https://mail.google.com/mail/?${params.toString()}`;
  }, [hireEmail, hireMessage, hireName, hireSubject]);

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

      <nav className="relative z-20 px-6 py-6">
        <div className="liquid-glass rounded-full max-w-5xl mx-auto px-6 py-3 flex items-center justify-between">
          <div className="flex items-center">
            <div className="flex items-center gap-2">
              <Boxes size={22} className="text-white" />
              <span className="text-white font-semibold text-lg tracking-wide">Amar Gore</span>
            </div>
            <div className="hidden md:flex items-center gap-8 ml-8">
              <a className="text-white/80 hover:text-white text-sm font-medium" href="#projects">Projects</a>
              <a className="text-white/80 hover:text-white text-sm font-medium" href="#experience">Experience</a>
              <a className="text-white/80 hover:text-white text-sm font-medium" href="#about">About</a>
              <a className="text-white/80 hover:text-white text-sm font-medium" href="#skills">Skills</a>
              <a className="text-white/80 hover:text-white text-sm font-medium" href="#contact">Contact</a>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <a href="#projects" className="text-white text-sm font-medium hidden sm:inline">Projects</a>
            <a href="#contact" className="liquid-glass rounded-full px-6 py-2 text-white text-sm font-medium">
              Hire me
            </a>
          </div>
        </div>
      </nav>

      <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 py-12 text-center -translate-y-[15%] gap-8">
        <p className="text-white/60 text-xs md:text-sm tracking-[0.3em] uppercase">
          CSE · AR / VR · Student Developer
        </p>
        <h1 className="text-6xl md:text-8xl lg:text-9xl text-white tracking-tight font-serif leading-none">
          Amar <em className="italic text-white/70">Gore</em>
        </h1>
        <p className="text-white/80 text-sm md:text-base leading-relaxed px-4 max-w-xl">
          I build immersive AR/VR experiences and spatial interfaces —
          where computer science meets the next reality.
        </p>

        <button
          type="button"
          onClick={() => setHireMeOpen(true)}
          className="liquid-glass rounded-full max-w-xl w-full pl-6 pr-2 py-2 flex items-center gap-3 text-left"
        >
          <span className="flex-1 bg-transparent outline-none text-white/40 text-sm text-left">
            Drop your email — let's build something
          </span>
          <span className="bg-white rounded-full p-3 text-black hover:scale-105 transition-transform">
            <ArrowRight size={20} />
          </span>
        </button>

        <a
          href="#projects"
          className="liquid-glass rounded-full px-8 py-3 text-white text-sm font-medium hover:bg-white/5 transition-colors"
        >
          View my work
        </a>
      </div>

      <div className="relative z-10 flex flex-wrap justify-center gap-3 pb-12 px-6">
        <a href="mailto:goreamar5077@gmail.com" className="liquid-glass rounded-full px-5 py-3 text-white/85 hover:text-white hover:bg-white/5 transition-all flex items-center gap-2 text-sm">
          <Mail size={18} />
          goreamar5077@gmail.com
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

      <Dialog open={hireMeOpen} onOpenChange={setHireMeOpen}>
        <DialogContent className="sm:max-w-xl border border-white/10 bg-black text-white">
          <DialogHeader>
            <DialogTitle className="text-2xl font-serif">Hire me</DialogTitle>
            <DialogDescription className="text-white/60">
              Fill this form and Gmail will open with your message ready to send.
            </DialogDescription>
          </DialogHeader>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.open(gmailComposeUrl, "_blank", "noopener,noreferrer");
              setHireMeOpen(false);
            }}
            className="grid gap-4"
          >
            <Input
              value={hireName}
              onChange={(e) => setHireName(e.target.value)}
              placeholder="Your name"
              className="bg-white/5 border-white/10 text-white placeholder:text-white/35"
            />
            <Input
              type="email"
              value={hireEmail}
              onChange={(e) => setHireEmail(e.target.value)}
              placeholder="Your email"
              className="bg-white/5 border-white/10 text-white placeholder:text-white/35"
            />
            <Input
              value={hireSubject}
              onChange={(e) => setHireSubject(e.target.value)}
              placeholder="Subject"
              className="bg-white/5 border-white/10 text-white placeholder:text-white/35"
            />
            <Textarea
              value={hireMessage}
              onChange={(e) => setHireMessage(e.target.value)}
              placeholder="Tell me about the work you want to do together"
              className="min-h-[140px] bg-white/5 border-white/10 text-white placeholder:text-white/35"
            />
            <DialogFooter>
              <Button type="submit" className="bg-white text-black hover:bg-white/90">
                Open Gmail
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </section>
  );
}

function Index() {
  return (
    <main className="bg-black">
      <Hero />
      <AboutSection />
      <FeaturedVideoSection />
      <PhilosophySection />
      <ProjectsSection />
      <ExperienceSection />
      <ContactSection />
    </main>
  );
}
