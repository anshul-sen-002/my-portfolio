import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";


const projects = [
  {
    title: "Opsly",
    image: "/opsly.webp",
    description:
      "A role-based service management platform for managing work orders, assigning technicians, and tracking service operations through structured workflows.",
    tags: [
      "Next.js",
      "TypeScript",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "RBAC",
    ],
    status: "Live",
    live: "http://opsly-sand.vercel.app/",
  },
  {
    title: "PranVeda",
    image: "/pranveda.webp",
    description:
      "An AI-powered yoga and Ayurveda wellness platform offering yoga practices, breathing exercises, personalized wellness recommendations, and activity tracking.",
    tags: [
      "Next.js",
      "Spring Boot",
      "Java",
      "PostgreSQL",
      "AI Integration",
      "Cloudinary",
    ],
    status: "Live",
    live: "https://pran-veda.vercel.app/",
  },
  {
    title: "Work Manager",
    image: "/work-manager.webp",
    description:
      "A simple task management application with secure user authentication, allowing users to create, manage, and delete their personal tasks.",
    tags: [
      "Next.js",
      "MongoDB Atlas",
      "Authentication",
      "CRUD",
      "Full-stack",
    ],
    status: "Live",
    live: "https://work-manager-pd99.vercel.app/",
  },
];

const tagIcons: Record<string, string> = {
  PostgreSQL: "/tech-icons/postgresql.svg",
  "MongoDB Atlas": "/tech-icons/mongodb.svg",
  Cloudinary: "/tech-icons/cloudinary.svg",
};

const toolkit = [
  ["Cloudinary", "/tech-icons/cloudinary.svg"], ["Redis", "/tech-icons/redis.svg"],
  ["Docker", "/tech-icons/docker.svg"], ["Git", "/tech-icons/git.svg"],
  ["Kiro", "/tech-icons/kiro.svg"], ["PostgreSQL", "/tech-icons/postgresql.svg"],
  ["MongoDB", "/tech-icons/mongodb.svg"], ["Gemini", "/tech-icons/gemini.svg"],
  ["Codex", "/tech-icons/codex.svg"], ["Render", "/tech-icons/render.svg"],
  ["Vercel", "/tech-icons/vercel.svg"], ["Supabase", "/tech-icons/supabase.svg"],
];


export default function ProjectsPage() {
  return (
    <section className="page-projects mx-auto min-h-screen w-full max-w-[1600px] px-5 py-12 sm:px-8 md:px-10 md:py-16 lg:px-16">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">A selection of things I&apos;ve built</p>
      <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl">Projects</h1>
      <p className="mb-10 mt-3 font-mono text-sm text-blue-200/80 sm:text-base">Playground · small ideas to useful products</p>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((project, index) => (
          <ScrollReveal key={project.title} className="h-full" delay={index * 0.1}>
          <article className="education-style-card group flex h-full flex-col overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-900/60 transition duration-300 hover:border-zinc-600 hover:bg-zinc-900">
            <div className="relative aspect-[2/1] w-full shrink-0 overflow-hidden bg-zinc-800">
              <Image src={project.image} alt={`${project.title} preview`} fill sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 33vw" className="object-cover transition duration-500 group-hover:scale-[1.02]" />
              <span className="absolute right-3 top-3 rounded-full border border-white/10 bg-zinc-950/80 px-3 py-1 text-xs text-emerald-300 backdrop-blur">{project.status}</span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <h2 className="font-mono text-lg font-bold text-zinc-100">{project.title}</h2>
              <p className="mt-2 min-h-[7.5rem] text-sm leading-6 text-zinc-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">{project.tags.map((tag) => <span key={tag} className="inline-flex items-center gap-1.5 rounded-md bg-zinc-800 px-2.5 py-1 text-xs text-zinc-300">{tagIcons[tag] && <Image src={tagIcons[tag]} alt="" width={16} height={16} className="rounded-sm" />}{tag}</span>)}</div>
              <div className="mt-auto flex items-center justify-between border-t border-zinc-800 pt-4 font-mono text-xs">
                <a href={project.live} target="_blank" rel="noreferrer" className="rounded-lg bg-zinc-100 px-3 py-2 font-semibold text-zinc-950 transition hover:bg-white">Live demo ↗</a>
                <a href="https://github.com/anshul-sen-002" target="_blank" rel="noreferrer" className="text-zinc-300 hover:text-white">GitHub ↗</a>
              </div>
            </div>
          </article>
          </ScrollReveal>
        ))}
      </div>
      <section className="mt-14 border-t border-zinc-800 pt-8">
        <p className="mb-2 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">Tools & platforms</p>
        <h2 className="mb-6 font-mono text-xl font-bold text-zinc-100">Part of my toolkit</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {toolkit.map(([name, image], index) => <ScrollReveal key={name} delay={index * 0.025}><div className="education-style-card flex items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/50 p-3"><Image src={image} alt="" width={34} height={34} className="h-[34px] w-[34px] rounded-lg" /><span className="font-mono text-xs text-zinc-300 sm:text-sm">{name}</span></div></ScrollReveal>)}
        </div>
      </section>
    </section>
  );
}
