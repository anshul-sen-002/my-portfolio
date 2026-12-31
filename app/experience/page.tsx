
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
            <article
              key={item.role}
              className="grid grid-cols-[30px_1fr] gap-3 sm:grid-cols-[42px_1fr] sm:gap-4"
            >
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
          ))}
        </div>

        <aside className="education-style-card h-fit rounded-2xl border border-zinc-800 bg-zinc-900/50 p-6 lg:sticky lg:top-8">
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
      </div>
    </section>
  );
}
