import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowLeft,
  BriefcaseBusiness,
  Download,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

export const Route = createFileRoute("/resume")({
  component: ResumePage,
});

const contactItems = [
  { icon: Phone, value: "+91 8237244401", href: "tel:+918237244401" },
  { icon: Mail, value: "amargore2007@gmail.com", href: "https://mail.google.com/mail/?view=cm&fs=1&to=amargore2007@gmail.com&su=Resume%20request" },
  { icon: MapPin, value: "Pune, Maharashtra", href: "#" },
  {
    icon: Linkedin,
    value: "www.linkedin.com/in/amar-gore-704205320",
    href: "https://www.linkedin.com/in/amar-gore-704205320/",
  },
];

const skills = ["Unity", "C#", "Basic Python", "Leadership", "Power Apps", "Blender (Basics)", "Prompt Engineering"];
const languages = ["English", "Hindi", "Marathi"];
const additionalInfo = [
  "Interested in Game Development and AR/VR",
  "Currently learning AI (AI agents)",
  "Exploring Blender for 3D and AR/VR",
];

const experience = [
  {
    title: "AR/VR Club President",
    period: "2024 - PRESENT",
    subtitle: "At Ajeenkya DY Patil College",
    bullets: [
      "Led AR/VR club activities and technical initiatives",
      "Organized workshops and events on immersive technologies",
    ],
  },
  {
    title: "MSEWA Project",
    period: "2025",
    subtitle: "Power Apps Developer (Project-Based)",
    bullets: [
      "Developed a business application using Microsoft Power Apps",
      "Designed and implemented workflows to improve operational efficiency",
    ],
  },
  {
    title: "Intern - Veloces Consulting Ltd",
    period: "June 2025 - July 2025",
    subtitle: "",
    bullets: ["Supported project delivery and hands-on technical tasks"],
  },
  {
    title: "2D Flappy Bird Game (Unity)",
    period: "Project",
    subtitle: "",
    bullets: [
      "Developed a 2D game using Unity and C# with smooth gameplay mechanics",
      "Implemented physics-based movement, collision detection, and scoring system",
      "Designed responsive UI and optimized performance for better user experience",
    ],
  },
  {
    title: "AR Hand Cricket Game (In Progress)",
    period: "Project",
    subtitle: "",
    bullets: [
      "Developing an AR-based cricket game using Unity with hand tracking integration",
      "Implementing gesture-based controls for real-time gameplay interaction",
    ],
  },
];

function ResumeSectionTitle({ title }: { title: string }) {
  return <h2 className="text-2xl md:text-3xl font-bold tracking-[0.18em] uppercase text-black">{title}</h2>;
}

function ResumePage() {
  const gmailComposeUrl =
    "https://mail.google.com/mail/?view=cm&fs=1&to=amargore2007@gmail.com&su=Resume%20request";

  return (
    <main className="min-h-screen bg-[#f4f1ea] text-black px-4 py-6 md:px-8 md:py-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-full border border-black/10 bg-white px-4 py-3 shadow-sm">
          <div className="flex items-center gap-2 text-sm font-medium text-black/75">
            <BriefcaseBusiness size={16} />
            Resume preview
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-black transition-colors hover:bg-black hover:text-white"
            >
              <ArrowLeft size={16} />
              Back to portfolio
            </Link>
            <a
              href="/resume.pdf"
              download
              className="inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
            >
              <Download size={16} />
              Download PDF
            </a>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <aside className="rounded-[2rem] border border-black/10 bg-white p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
            <div className="border-b border-black/10 pb-6">
              <p className="text-4xl md:text-5xl font-black tracking-tight leading-none">AMAR GORE</p>
              <p className="mt-2 text-lg md:text-xl tracking-wide text-black/80">AR/VR DEVELOPER</p>
            </div>

            <div className="mt-6 space-y-6">
              <div>
                <ResumeSectionTitle title="Contact" />
                <div className="mt-4 space-y-3">
                  {contactItems.map(({ icon: Icon, value, href }) => (
                    <a
                      key={value}
                      href={href}
                      target={href.startsWith("http") ? "_blank" : undefined}
                      rel={href.startsWith("http") ? "noreferrer" : undefined}
                      className="flex items-start gap-3 text-sm leading-relaxed text-black/80 hover:text-black"
                    >
                      <Icon size={16} className="mt-0.5 shrink-0" />
                      <span className="break-all">{value}</span>
                    </a>
                  ))}
                </div>
              </div>

              <div>
                <ResumeSectionTitle title="Education" />
                <div className="mt-4">
                  <p className="text-sm tracking-[0.22em] uppercase text-black/55">2024 - 2028</p>
                  <p className="mt-2 text-base font-semibold text-black">Ajeenkya DY Patil University</p>
                  <p className="mt-1 text-sm text-black/75">Pursuing B.Tech CSE (AR/VR)</p>
                </div>
              </div>

              <div>
                <ResumeSectionTitle title="Skills" />
                <div className="mt-4 flex flex-col gap-2">
                  {skills.map((skill) => (
                    <div key={skill} className="flex items-center gap-2 text-sm text-black/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-black" />
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <ResumeSectionTitle title="Languages" />
                <div className="mt-4 flex flex-col gap-2">
                  {languages.map((language) => (
                    <div key={language} className="flex items-center gap-2 text-sm text-black/80">
                      <span className="h-1.5 w-1.5 rounded-full bg-black" />
                      {language}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <ResumeSectionTitle title="Additional Information" />
                <div className="mt-4 flex flex-col gap-2">
                  {additionalInfo.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-sm text-black/80">
                      <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-black" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          <article className="rounded-[2rem] border border-black/10 bg-white p-6 md:p-8 shadow-[0_20px_60px_rgba(0,0,0,0.08)]">
            <div className="border-b border-black/10 pb-4">
              <p className="text-xs tracking-[0.3em] uppercase text-black/45">Profile</p>
              <p className="mt-3 text-[0.95rem] md:text-[1rem] leading-7 text-black/80">
                I am a curious and creative developer who loves building immersive digital experiences.
                My main focus is on AR/VR and game development using Unity and C#. I have worked on
                multiple projects that involve real-time interaction, hand tracking, and AR-based
                applications. I enjoy solving problems, experimenting with new ideas, and turning
                concepts into working products. My goal is to work on innovative tech and contribute
                to impactful and engaging user experiences.
              </p>
            </div>

            <div className="mt-6">
              <ResumeSectionTitle title="Work Experience" />
              <div className="mt-5 space-y-5">
                {experience.map((item) => (
                  <section key={item.title} className="border-l-2 border-black pl-4">
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div>
                        <h3 className="text-lg font-bold text-black">{item.title}</h3>
                        {item.subtitle ? <p className="mt-1 text-sm text-black/70">{item.subtitle}</p> : null}
                      </div>
                      <span className="text-xs tracking-[0.25em] uppercase text-black/50">{item.period}</span>
                    </div>
                    <ul className="mt-3 space-y-2 text-sm leading-6 text-black/78">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2">
                          <span className="mt-2 h-1.5 w-1.5 rounded-full bg-black" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </section>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 md:grid-cols-[1fr_0.7fr]">
              <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-4">
                <p className="text-xs tracking-[0.3em] uppercase text-black/45">Selected Projects</p>
                <div className="mt-3 space-y-2 text-sm text-black/80">
                  <p>AR Hand Cricket Game</p>
                  <p>2D Flappy Bird Game (Unity)</p>
                  <p>AR/VR Club Activities</p>
                </div>
              </div>
              <div className="rounded-2xl border border-black/10 bg-black/[0.03] p-4">
                <p className="text-xs tracking-[0.3em] uppercase text-black/45">Quick Contact</p>
                <a
                  href={gmailComposeUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-2 rounded-full bg-black px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
                >
                  <Mail size={16} />
                  Email Amar
                </a>
              </div>
            </div>
          </article>
        </section>
      </div>
    </main>
  );
}
