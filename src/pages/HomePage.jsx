import { useRef, useState } from "react";
import {
  Sparkles,
  ArrowRight,
  User,
  Users,
  ClipboardCheck,
  UserCheck,
  Building2,
  ShoppingCart,
  Monitor,
  BarChart3,
  Headphones,
  Code2,
  Braces,
  Cpu,
  Volume2,
  GraduationCap,
  Briefcase,
  Smile,
  CheckCircle2,
} from "lucide-react";

import TopBar from "../components/TopBar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import HeroImage from "../assets/Home/hero-image.png";

/* ---------------- Data ---------------- */

const solutions = [
  {
    icon: Building2,
    color: "bg-blue-600",
    title: "Babsa / Protishthan",
    desc: "Digital solutions for your business to grow faster and smarter.",
  },
  {
    icon: ShoppingCart,
    color: "bg-emerald-500",
    title: "E-commerce",
    desc: "Build your online store with secure, scalable & modern technology.",
  },
  {
    icon: Monitor,
    color: "bg-violet-500",
    title: "Portfolio",
    desc: "Professional portfolio websites to showcase your skills and work.",
  },
  {
    icon: BarChart3,
    color: "bg-amber-500",
    title: "Others",
    desc: "Custom IT solutions for any other digital requirements.",
  },
  {
    icon: Headphones,
    color: "bg-pink-500",
    title: "Support & Maintenance",
    desc: "We provide 24/7 support and maintenance for smooth business.",
  },
];

const courses = [
  {
    icon: Code2,
    color: "bg-sky-500/15 text-sky-600",
    title: "Web Development",
    desc: "Learn HTML, CSS, JavaScript, React, Node.js and build amazing websites.",
    level: "Beginner to Advanced",
    levelColor: "bg-sky-500/15 text-sky-700",
  },
  {
    icon: Braces,
    color: "bg-emerald-500/15 text-emerald-600",
    title: "Full Stack Development",
    desc: "Become a Full Stack Developer and build complete web applications.",
    level: "Beginner to Advanced",
    levelColor: "bg-emerald-500/15 text-emerald-700",
  },
  {
    icon: GraduationCap,
    color: "bg-violet-500/15 text-violet-600",
    title: "Python Programming",
    desc: "Learn Python from basics to advance and build real-world projects.",
    level: "Beginner to Advanced",
    levelColor: "bg-violet-500/15 text-violet-700",
  },
  {
    icon: Cpu,
    color: "bg-amber-500/15 text-amber-600",
    title: "AI & Machine Learning",
    desc: "Explore AI tools and build intelligent applications with Machine Learning.",
    level: "Intermediate to Advanced",
    levelColor: "bg-amber-500/15 text-amber-700",
  },
  {
    icon: Volume2,
    color: "bg-pink-500/15 text-pink-600",
    title: "Spoken English",
    desc: "Improve your speaking skills, confidence and personality for a better future.",
    level: "All Levels",
    levelColor: "bg-pink-500/15 text-pink-700",
  },
];

const stats = [
  { icon: GraduationCap, value: "500+", label: "Students Trained" },
  { icon: Briefcase, value: "50+", label: "Projects Completed" },
  { icon: Users, value: "100%", label: "Placement Support" },
  { icon: Smile, value: "4.8/5", label: "Student Satisfaction" },
];

const aboutChecklist = [
  "Industry Expert Trainers",
  "Hands-on Practical Classes",
  "Real-world Projects",
  "Certification",
  "Placement Assistance",
  "Learn with AI Tools",
];

/* ---------------- Shared glass card style ---------------- */
/* Frosted-glass surface used across IT Solutions, Courses, Stats & About cards */
const GLASS_LIGHT =
  "bg-white/60 backdrop-blur-xl border border-white/60 shadow-[0_8px_30px_rgba(15,23,42,0.08)]";
const GLASS_DARK =
  "bg-white/[0.06] backdrop-blur-xl border border-white/10 shadow-[0_8px_30px_rgba(0,0,0,0.35)]";

/* ---------------- Hero visual (mouse-interactive, full 360° spin) ---------------- */

function HeroVisual() {
  const wrapRef = useRef(null);
  // rx = tilt around X axis (from vertical mouse position, kept subtle)
  // ry = full rotation around Y axis (from horizontal mouse position, -180 to 180)
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, active: false });

  const handleMouseMove = (e) => {
    const el = wrapRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
    const py = (e.clientY - rect.top) / rect.height - 0.5; // -0.5 .. 0.5

    const maxTiltX = 18; // subtle up/down tilt
    const maxRotateY = 180; // full sweep left/right -> up to 360deg total range

    setTilt({
      rx: -(py * maxTiltX),
      ry: px * maxRotateY * 2, // px goes -0.5..0.5 so *2 -> -180..180, giving a full 360deg swing edge to edge
      active: true,
    });
  };

  const handleMouseLeave = () => setTilt({ rx: 0, ry: 0, active: false });

  return (
    <div
      ref={wrapRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="flex w-full justify-center [perspective:1400px] lg:justify-end"
    >
      <img
        src={HeroImage}
        alt="SkillSikho — laptop with code, graduation cap and stacked books"
        draggable={false}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale(${
            tilt.active ? 1.05 : 1
          })`,
          transformStyle: "preserve-3d",
        }}
        className="w-full max-w-xl select-none rounded-2xl drop-shadow-[0_25px_60px_rgba(37,99,235,0.35)] transition-transform duration-200 ease-out will-change-transform"
      />
    </div>
  );
}

/* ---------------- Sections ---------------- */

function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-[#050a1f]">
      {/* ambient glow blobs */}
      <div className="pointer-events-none absolute -top-32 right-0 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-0 h-72 w-72 rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-24">
        <div className="relative z-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-500/40 bg-blue-500/10 px-4 py-1.5 text-xs font-semibold tracking-wide text-blue-300">
            <Sparkles size={14} />
            LEARN WITH AI
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Learn. Build. Grow.
            <br />
            <span className="text-blue-500">Succeed with Skills.</span>
          </h1>

          <p className="mt-5 max-w-lg text-slate-400">
            SkillSikho IT Solutions &amp; Academy is your one-stop destination
            to learn in-demand skills, build real-world projects, and start
            your successful career.
          </p>

        <div className="mt-8 flex flex-wrap items-center gap-4">
  <a
    href="#courses"
    className="flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-colors hover:bg-blue-700"
  >
    Explore Courses
    <ArrowRight size={16} />
  </a>

  <a
    href="#about"
    className="flex items-center gap-2 rounded-lg border border-slate-600 px-6 py-3 text-sm font-semibold text-slate-200 transition-colors hover:border-slate-400"
  >
    <User size={16} />
    About Us
  </a>
</div>

          <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-300">
            <span className="flex items-center gap-2">
              <Users size={16} className="text-blue-400" /> Expert Trainers
            </span>
            <span className="flex items-center gap-2">
              <ClipboardCheck size={16} className="text-blue-400" /> Practical
              Learning
            </span>
            <span className="flex items-center gap-2">
              <UserCheck size={16} className="text-blue-400" /> Placement
              Support
            </span>
          </div>
        </div>

        <div className="relative z-10">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}

function ITSolutions() {
  return (
    <section
      id="it-solutions"
      className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-indigo-50 py-20"
    >
      {/* decorative blobs so the glass cards actually show frosting */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-blue-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-violet-300/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex items-center justify-center gap-4">
          <span className="h-px w-10 bg-blue-300" />
          <h2 className="text-center text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            IT Solutions for Every Need
          </h2>
          <span className="h-px w-10 bg-blue-300" />
        </div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {solutions.map(({ icon: Icon, color, title, desc }) => (
            <div
              key={title}
              className={`rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${GLASS_LIGHT}`}
            >
              <span
                className={`mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full shadow-lg ${color}`}
              >
                <Icon size={24} className="text-white" />
              </span>
              <h3 className="mb-2 text-base font-semibold text-slate-900">
                {title}
              </h3>
              <p className="text-sm leading-relaxed text-slate-600">{desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function PopularCourses() {
  return (
    <section
      id="courses"
      className="relative overflow-hidden bg-gradient-to-br from-slate-100 via-slate-50 to-blue-50 py-20"
    >
      <div className="pointer-events-none absolute right-0 top-10 h-80 w-80 rounded-full bg-sky-300/25 blur-3xl" />
      <div className="pointer-events-none absolute bottom-0 left-10 h-72 w-72 rounded-full bg-pink-300/20 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
  <div className="flex items-center gap-3">
    <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
      Popular Courses
    </h2>
    <span className="h-px w-10 bg-blue-300" />
  </div>

  <a
    href="#courses"
    className={`flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold text-blue-700 transition-all hover:-translate-y-0.5 ${GLASS_LIGHT}`}
  >
    View All Courses
    <ArrowRight size={15} />
  </a>
</div>

        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {courses.map(({ icon: Icon, color, title, desc, level, levelColor }) => (
            <div
              key={title}
              className={`flex flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${GLASS_LIGHT}`}
            >
              <span
                className={`mb-4 flex h-12 w-12 items-center justify-center rounded-xl ${color}`}
              >
                <Icon size={22} />
              </span>
              <h3 className="mb-2 text-base font-semibold text-slate-900">
                {title}
              </h3>
              <p className="mb-4 flex-1 text-sm leading-relaxed text-slate-600">
                {desc}
              </p>
              <span
                className={`inline-block w-fit rounded-full px-3 py-1 text-xs font-semibold ${levelColor}`}
              >
                {level}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="relative overflow-hidden bg-[#050a1f] py-12">
      <div className="pointer-events-none absolute left-1/4 top-0 h-64 w-64 -translate-y-1/2 rounded-full bg-blue-600/20 blur-3xl" />
      <div className="pointer-events-none absolute right-1/4 bottom-0 h-64 w-64 translate-y-1/2 rounded-full bg-indigo-600/20 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
        {stats.map(({ icon: Icon, value, label }) => (
          <div
            key={label}
            className={`flex items-center justify-center gap-4 rounded-2xl px-4 py-5 transition-all hover:-translate-y-1 ${GLASS_DARK}`}
          >
            <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-blue-400">
              <Icon size={22} />
            </span>
            <div>
              <p className="text-2xl font-extrabold text-white">{value}</p>
              <p className="text-sm text-slate-400">{label}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-br from-white via-blue-50/60 to-indigo-50 py-20"
    >
      <div className="pointer-events-none absolute -left-24 top-1/3 h-80 w-80 rounded-full bg-blue-300/25 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-[0.9fr_1fr_0.8fr] lg:px-8">
        {/* image */}
        <div
          className={`overflow-hidden rounded-2xl p-2 ${GLASS_LIGHT}`}
        >
          <div className="flex aspect-[4/3] items-center justify-center rounded-xl bg-gradient-to-br from-slate-800 to-slate-900 p-8">
            <svg viewBox="0 0 200 140" className="w-full">
              <rect x="20" y="20" width="120" height="80" rx="6" fill="#1e293b" />
              <rect x="30" y="28" width="100" height="60" rx="3" fill="#0f172a" />
              {[0, 1, 2, 3].map((i) => (
                <rect
                  key={i}
                  x={40}
                  y={38 + i * 12}
                  width={40 + (i % 2) * 30}
                  height="4"
                  rx="2"
                  fill={i % 2 === 0 ? "#38bdf8" : "#facc15"}
                />
              ))}
              <rect x="10" y="100" width="140" height="8" rx="4" fill="#334155" />
              <circle cx="165" cy="90" r="20" fill="#f8fafc" opacity="0.9" />
              <rect x="150" y="105" width="30" height="22" rx="3" fill="#e2e8f0" />
            </svg>
          </div>
        </div>

        {/* content */}
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-blue-600">
            About Us
          </span>
          <h2 className="mt-3 text-2xl font-extrabold leading-snug text-slate-900 sm:text-3xl">
            Empowering Careers with{" "}
            <span className="text-blue-600">Skills &amp; Technology</span>
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            At SkillSikho IT Solutions &amp; Academy, we believe in practical
            learning, real-world exposure, and career building. Our mission is
            to empower students and businesses with the right skills and
            technology.
          </p>
          
           <a
  href="#contact"
  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-colors hover:bg-blue-700"
>
  Know More About Us
  <ArrowRight size={16} />
</a>
        </div>

        {/* checklist */}
        <div className={`rounded-2xl p-6 ${GLASS_LIGHT}`}>
          <ul className="space-y-3">
            {aboutChecklist.map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-slate-700">
                <CheckCircle2 size={18} className="shrink-0 text-blue-600" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Page ---------------- */
/* HomePage now owns the full page shell: TopBar + Navbar + all sections + Footer */

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white font-sans antialiased">
      <TopBar />
      <Navbar />
      <main>
        <Hero />
        <ITSolutions />
        <PopularCourses />
        <Stats />
        <About />
      </main>
      <Footer />
    </div>
  );
}