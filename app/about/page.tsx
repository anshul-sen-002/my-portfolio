
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const topics = [
  "Backend Engineering",
  "Full-stack Development",
  "System Design",
  "AI & LLM Integration",
  "Problem Solving",
  "Continuous Learning",
];

const stack = [
  "Java",
  "Spring Boot",
  "Spring Security",
  "JavaScript",
  "TypeScript",
  "React",
  "Next.js",
  "PostgreSQL",
  "MongoDB",
  "Redis",
  "Docker",
  "Git",
  "MicroServices",
  "System Design"
];

export default function AboutPage() {
  return (
    <section className="page-about mx-auto min-h-screen w-full max-w-4xl px-5 py-12 sm:px-8 md:px-10 md:py-16 lg:px-12">

      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
        A little about me
      </p>

      <h1 className="text-6xl font-extrabold leading-[0.95] tracking-tight text-zinc-100 sm:text-7xl md:text-8xl">
        Anshul
        <br />
        <span className="text-indigo-300">Verma.</span>
      </h1>

      <p className="mt-6 max-w-2xl text-xl leading-relaxed text-zinc-300 sm:text-2xl">
        Backend-Oriented Full-Stack Developer passionate about
        building scalable systems and meaningful digital products.
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-3 py-1.5 font-mono text-xs font-medium text-emerald-300 sm:text-sm">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" aria-hidden="true" />
          Open to Work &amp; Internships
        </span>
        <a
          href="https://drive.google.com/uc?export=download&id=1R51z9cggDRMWC6SWMcDYjJ676oThj79I"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900/80 px-4 py-2 font-mono text-xs font-medium text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400 sm:text-sm"
        >
          <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
            <path d="m7 10 5 5 5-5M12 15V3" />
          </svg>
          Download Resume
        </a>
      </div>

      <div className="mt-6 flex flex-wrap gap-x-3 gap-y-2 font-mono text-xs text-zinc-400 sm:text-sm">
        {topics.map((topic, index) => (
          <span key={topic}>
            {topic}
            {index < topics.length - 1 && (
              <span className="ml-3 text-zinc-700">·</span>
            )}
          </span>
        ))}
      </div>

      <ScrollReveal className="mt-6" hover={false}>
      <div className="flex flex-wrap gap-2">
        {stack.map((item) => (
          <span
            key={item}
            className="rounded-full border border-zinc-800 bg-zinc-900/50 px-4 py-1.5 text-sm text-zinc-300 transition hover:border-zinc-600"
          >
            {item}
          </span>
        ))}
      </div>
      </ScrollReveal>

      <div className="mt-14 space-y-12">

        {/* WHO I AM */}
        <ScrollReveal hover={false}>
        <section className="border-t border-zinc-800 pt-6">
          <span className="font-mono text-xs tracking-widest text-indigo-300">
            01 / WHO I AM
          </span>

          <h2 className="mt-3 font-mono text-2xl font-bold text-zinc-100">
            Hello, I'm Anshul.
          </h2>

          <p className="mt-4 leading-8 text-zinc-400">
            I'm a BCA student from India, graduating in 2027,
            with a strong interest in software engineering and
            backend development. I enjoy understanding how
            applications work behind the scenes, from API design
            and authentication to database interactions and
            system architecture.
          </p>

          <p className="mt-3 leading-8 text-zinc-400">
            My primary focus is Java and Spring Boot, while I
            also work with modern frontend technologies to build
            complete, functional web applications.
          </p>
        </section>
        </ScrollReveal>

        {/* WHAT I DO */}
        <ScrollReveal hover={false}>
        <section className="border-t border-zinc-800 pt-6">
          <span className="font-mono text-xs tracking-widest text-indigo-300">
            02 / WHAT I DO
          </span>

          <h2 className="mt-3 font-mono text-2xl font-bold text-zinc-100">
            Engineering beyond the interface.
          </h2>

          <p className="mt-4 leading-8 text-zinc-400">
            I focus on developing backend applications using
            Spring Boot, designing RESTful APIs, implementing
            secure authentication and authorization, and
            integrating relational and NoSQL databases.
          </p>

          <p className="mt-3 leading-8 text-zinc-400">
            On the frontend, I use Next.js, React, and TypeScript
            to create responsive interfaces and connect them
            with backend services. I'm also exploring AI and
            LLM integrations to build more intelligent applications.
          </p>
        </section>
        </ScrollReveal>

        {/* PROJECTS */}
        <ScrollReveal hover={false}>
        <section className="border-t border-zinc-800 pt-6">
          <span className="font-mono text-xs tracking-widest text-indigo-300">
            03 / WHAT I'VE BUILT
          </span>

          <h2 className="mt-3 font-mono text-2xl font-bold text-zinc-100">
            Learning through building.
          </h2>

          <p className="mt-4 leading-8 text-zinc-400">
            I believe the best way to understand software
            engineering is to build real applications.
            Some of my projects include:
          </p>

          <ul className="mt-4 space-y-4 text-sm leading-7 text-zinc-400">
            <li>
              <span className="font-semibold text-zinc-200">
                Opsly —
              </span>{" "}
              A role-based service management platform built
              with Spring Boot, Next.js, and PostgreSQL.
            </li>

            <li>
              <span className="font-semibold text-zinc-200">
                PranVeda —
              </span>{" "}
              A yoga and Ayurveda wellness platform combining
              modern web technologies with AI-powered features.
            </li>

            <li>
              <span className="font-semibold text-zinc-200">
                Work Manager —
              </span>{" "}
              A task management application featuring user
              authentication and task CRUD operations using
              Next.js and MongoDB Atlas.
            </li>
          </ul>
        </section>
        </ScrollReveal>

        {/* THE JOURNEY */}
        <ScrollReveal hover={false}>
        <section className="border-t border-zinc-800 pt-6">
          <span className="font-mono text-xs tracking-widest text-indigo-300">
            04 / THE JOURNEY AHEAD
          </span>

          <h2 className="mt-3 font-mono text-2xl font-bold text-zinc-100">
            Always evolving.
          </h2>

          <p className="mt-4 leading-8 text-zinc-400">
            I'm continuously strengthening my understanding of
            data structures and algorithms, backend architecture,
            system design, and scalable application development.
          </p>

          <p className="mt-3 leading-8 text-zinc-400">
            My long-term goal is to become a strong backend
            engineer who can design reliable systems, solve
            complex engineering problems, and explore the
            possibilities of AI-powered software.
          </p>
        </section>
        </ScrollReveal>

      </div>

      <ScrollReveal className="mt-10" hover={false}>
      <div className="flex flex-wrap gap-3">
        <Link
          href="/contact"
          className="rounded-lg bg-zinc-100 px-5 py-3 font-mono text-sm font-semibold text-zinc-950 transition hover:bg-white"
        >
          Get in touch ↗
        </Link>

        <Link
          href="/experience"
          className="rounded-lg border border-zinc-700 bg-zinc-900 px-5 py-3 font-mono text-sm text-zinc-200 transition hover:border-zinc-500"
        >
          View experience
        </Link>
      </div>
      </ScrollReveal>

    </section>
  );
}
