
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

const tools = [
  // Development environments
  ["VS Code", "Code Editor", "/vscode.webp", "Development"],
  ["IntelliJ IDEA", "Java IDE", "/tech-icons/jetbrains.svg", "Development"],

  // AI coding assistants
  ["ChatGPT", "AI Assistant", "/chatgpt.webp", "AI & Coding"],
  ["Claude", "AI Assistant", "/claude.webp", "AI & Coding"],
  ["Gemini", "AI Assistant", "/tech-icons/gemini.svg", "AI & Coding"],
  ["Cline", "AI Coding Agent", "/tech-icons/cline.svg", "AI & Coding"],
  ["Codex", "AI Coding Agent", "/tech-icons/codex.svg", "AI & Coding"],
  ["Kiro", "AI IDE", "/tech-icons/kiro.svg", "AI & Coding"],

  // API & development tools
  ["Postman", "API Development & Testing", "/tech-icons/postman.svg", "Development"],
  ["Git", "Version Control", "/tech-icons/git.svg", "Development"],
  ["GitHub", "Code Hosting & Collaboration", "/tech-icons/github.svg", "Development"],

  // Databases & infrastructure
  ["PostgreSQL", "Relational Database", "/tech-icons/postgresql.svg", "Database"],
  ["MongoDB Atlas", "Cloud NoSQL Database", "/tech-icons/mongodb.svg", "Database"],
  ["Redis", "In-memory Data Store", "/tech-icons/redis.svg", "Database"],
  ["Docker", "Containerization", "/tech-icons/docker.svg", "Infrastructure"],

  // Cloud & deployment
  ["Render", "Backend Deployment", "/tech-icons/render.svg", "Cloud & Deployment"],
  ["Vercel", "Frontend Deployment", "/tech-icons/vercel.svg", "Cloud & Deployment"],
  ["Supabase", "Database & Cloud Platform", "/tech-icons/supabase.svg", "Cloud & Deployment"],
  ["Cloudinary", "Media Management", "/tech-icons/cloudinary.svg", "Cloud & Deployment"],
];

const categories = [
  "All",
  "Development",
  "AI & Coding",
  "Database",
  "Infrastructure",
  "Cloud & Deployment",
];

export default function ToolsPage() {
  return (
    <section className="page-tools mx-auto min-h-screen w-full max-w-[1600px] px-5 py-12 sm:px-8 md:px-10 md:py-16 lg:px-16">

      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
        My developer toolkit
      </p>

      <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">
        Tools & Technologies
      </h1>

      <p className="mb-10 mt-3 max-w-2xl font-mono text-sm leading-7 text-blue-200/80 sm:text-base">
        The tools and platforms I use to develop applications,
        build backend systems, explore AI, and bring ideas to life.
      </p>

      <div className="space-y-12">
        {categories.slice(1).map((category, categoryIndex) => {
          const categoryTools = tools.filter(
            ([, , , group]) => group === category
          );

          return (
            <ScrollReveal key={category} delay={categoryIndex * 0.05} hover={false}>
            <section>
              <div className="mb-5 flex items-center gap-3">
                <h2 className="font-mono text-sm font-semibold tracking-wide text-zinc-200">
                  {category}
                </h2>
                <div className="h-px flex-1 bg-zinc-800" />
                <span className="font-mono text-xs text-zinc-500">
                  {String(categoryTools.length).padStart(2, "0")}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {categoryTools.map(([name, description, image], index) => (
                  <ScrollReveal key={name} delay={index * 0.045}>
                  <article
                    className="education-style-card tool-card-modern group flex items-center gap-4 rounded-xl border border-zinc-800 p-4 transition duration-300 hover:border-zinc-600"
                  >
                    <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white p-1">
                      <Image
                        src={image}
                        alt={name}
                        width={48}
                        height={48}
                        unoptimized
                        className="h-full w-full object-contain transition group-hover:scale-110"
                      />
                    </div>

                    <div className="min-w-0">
                      <h3 className="truncate font-mono text-sm font-bold text-zinc-100 sm:text-base">
                        {name}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-400">
                        {description}
                      </p>
                    </div>

                    <span
                      className="ml-auto text-zinc-500 transition group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-indigo-300"
                      aria-hidden="true"
                    >
                      ↗
                    </span>
                  </article>
                  </ScrollReveal>
                ))}
              </div>
            </section>
            </ScrollReveal>
          );
        })}
      </div>

      <ScrollReveal delay={0.1}>
      <aside className="education-style-card mt-12 flex items-start gap-3 rounded-xl border border-zinc-800 bg-zinc-900/40 p-5 text-sm leading-7 text-zinc-400">
        <span className="text-indigo-300">✦</span>
        <p>
          Always exploring better ways to build. My toolkit evolves
          with every project, experiment, and engineering challenge.
        </p>
      </aside>
      </ScrollReveal>

    </section>
  );
}
