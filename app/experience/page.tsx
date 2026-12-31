
import ScrollReveal from "@/components/ScrollReveal";
import Image from "next/image";

const roles = [
  {
    role: "Independent Full-Stack Developer",
    company: "Personal Projects",
    type: "Independent Development",
    date: "2026 — Present",
    text: "Designed and developed full-stack applications, working across frontend interfaces, backend services, REST APIs, authentication, and database integration. Built projects including Opsly, PranVeda, and Work Manager, focusing on practical application development and real-world workflows.",
    stack: [
      "Java",
      "Spring Boot",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "MongoDB",
    ],
  },
  {
    role: "Backend Development & Engineering",
    company: "Continuous Learning",
    type: "Technical Development",
    date: "2025 — Present",
    text: "Continuously strengthening backend engineering fundamentals with Java and Spring Boot. Exploring authentication and authorization, database optimization, Redis caching, REST API design, software architecture, and system design while developing practical implementation skills.",
    stack: [
      "Java",
      "Spring Security",
      "Spring Data JPA",
      "Redis",
      "REST APIs",
      "Docker",
    ],
  },
];

export default function ExperiencePage() {
  return (
    <section className="page-experience mx-auto min-h-screen w-full max-w-6xl px-5 py-12 sm:px-8 md:px-10 md:py-16 lg:px-12">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
        Learning, building & growing
      </p>

      <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
        Experience
      </h1>

      <p className="mb-10 mt-3 font-mono text-sm text-blue-200/80 sm:text-base">
        My journey through software development and engineering
      </p>

      <div className="grid gap-8 lg:grid-cols-[1.55fr_0.75fr]">
        <div className="space-y-5">
          {roles.map((item, index) => (
            <ScrollReveal key={item.role} delay={index * 0.1} hover={false}>
            <article className="grid grid-cols-[30px_1fr] gap-3 sm:grid-cols-[42px_1fr] sm:gap-4">
              <div className="relative pt-5 font-mono text-xs text-zinc-500">
                <span>{String(index + 1).padStart(2, "0")}</span>

                {index < roles.length - 1 && (
                  <span className="absolute bottom-[-28px] left-[13px] top-12 w-px bg-zinc-800" />
                )}
              </div>

              <div className="education-style-card rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5 transition hover:border-zinc-700 sm:p-6">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <p className="font-mono text-sm text-indigo-300">
                      {item.company}
                    </p>

                    <h2 className="mt-1 font-mono text-lg font-bold text-zinc-100">
                      {item.role}
                    </h2>

                    <p className="mt-1 text-sm text-zinc-500">
                      {item.type}
                    </p>
                  </div>

                  <span className="font-mono text-xs text-zinc-400">
                    {item.date}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-7 text-zinc-400">
                  {item.text}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.stack.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-zinc-800 px-3 py-1 text-xs text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal className="h-fit lg:sticky lg:top-8" delay={0.16} hover={false}>
        <aside className="education-style-card h-fit rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6">
          <span className="grid h-11 w-11 place-items-center rounded-xl bg-indigo-400/10 text-xl text-indigo-300">
            ✳
          </span>

          <h2 className="mt-5 font-mono text-xl font-bold text-zinc-100">
            Building my foundation
          </h2>

          <p className="mt-3 text-sm leading-7 text-zinc-400">
            BCA student graduating in 2027, focused on becoming
            a strong Backend & AI Engineer.
          </p>

          <p className="mt-3 text-sm leading-7 text-zinc-400">
            Currently looking for entry-level opportunities
            where I can contribute, learn from experienced
            engineers, and grow as a software developer.
          </p>

          <a
            href="/contact"
            className="mt-5 inline-block font-mono text-sm text-indigo-300 hover:text-indigo-200"
          >
            Let's talk ↗
          </a>
        </aside>
        </ScrollReveal>
      </div>

      <ScrollReveal className="mt-10" delay={0.18} hover={false}>
        <section aria-labelledby="recent-achievement-heading">
          <div className="mb-4 flex items-center gap-5 md:mb-6">
            <h2 id="recent-achievement-heading" className="shrink-0 font-mono text-sm font-bold uppercase tracking-[0.24em] text-sky-300 sm:text-base">
              // Recent achievement
            </h2>
            <span className="h-px flex-1 bg-gradient-to-r from-sky-400/40 to-transparent" />
          </div>

          <article className="overflow-hidden rounded-2xl border border-sky-300/20 bg-slate-900/80">
            <a
              href="/image.webp"
              target="_blank"
              rel="noreferrer"
              aria-label="Open Bharat Builds Tour participation certificate"
              className="group block overflow-hidden border-b border-sky-300/10 bg-slate-900"
            >
              <Image
                src="/image.webp"
                alt="Certificate of participation in First Commit, Event 01 of the Bharat Builds Tour, dated 20 September 2026"
                width={3000}
                height={1688}
                sizes="(max-width: 768px) 100vw, 1100px"
                className="h-auto w-full transition duration-300 group-hover:scale-[1.01]"
              />
            </a>
            <div className="p-5 sm:p-6">
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-sky-300/20 bg-sky-400/10 px-3 py-1 font-mono text-xs font-semibold uppercase tracking-wider text-sky-300">
                  Hackathon
                </span>
                <span className="font-mono text-xs text-slate-400">20 September 2026</span>
              </div>
              <h3 className="text-lg font-semibold text-slate-100 sm:text-xl">
                Bharat Builds Tour: First Commit
              </h3>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-slate-300 sm:text-base">
                Participated with my team in Event 01, hosted by WeMakeDevs with AWS, and shipped a project during the hackathon.
              </p>
              <p className="mt-4 font-mono text-xs text-sky-300/80">
                Certificate of participation · Click the certificate to view full size
              </p>
            </div>
          </article>
        </section>
      </ScrollReveal>
    </section>
  );
}
