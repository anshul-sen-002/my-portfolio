import ScrollReveal from "@/components/ScrollReveal";

const education = [
  {
    level: "Bachelor of Computer Applications",
    institution: "Dr. Bhimrao Ambedkar University",
    detail: "Currently in the 6th semester",
    result: "8.2+ CGPA",
    note: "Maintaining an 8.2+ CGPA across semesters while focusing on building practical products.",
    current: true,
  },
  {
    level: "Class 12",
    institution: "CBSE Board",
    detail: "Senior Secondary",
    result: "72%",
    note: "",
    current: false,
  },
  {
    level: "Class 10",
    institution: "CBSE Board",
    detail: "Secondary School",
    result: "81%",
    note: "",
    current: false,
  },
];

export default function EducationPage() {
  return (
    <section className="page-education mx-auto min-h-screen w-full max-w-5xl px-5 py-12 sm:px-8 md:px-10 md:py-16 lg:px-12">
      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
        Academic background
      </p>
      <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
        Education
      </h1>
      <p className="mb-10 mt-4 max-w-2xl text-base leading-7 text-zinc-400 sm:text-lg">
        Building a strong foundation in computing while turning what I learn into useful products.
      </p>

      <div className="grid gap-5 md:grid-cols-2">
        {education.map((item, index) => (
          <ScrollReveal key={item.level} className={item.current ? "md:col-span-2" : undefined} delay={index * 0.1}>
          <article
            className="education-style-card h-full rounded-2xl border p-6 transition duration-300 hover:border-zinc-600"
          >
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-sky-400">
                  {item.detail}
                </p>
                <h2 className="mt-2 text-xl font-bold text-zinc-100 sm:text-2xl">
                  {item.level}
                </h2>
                <p className="mt-2 text-sm text-zinc-400 sm:text-base">
                  {item.institution}
                </p>
              </div>
              <span className="rounded-full border border-zinc-700 bg-zinc-800/70 px-4 py-2 font-mono text-sm font-semibold text-zinc-200">
                {item.result}
              </span>
            </div>
            {item.note && (
              <p className="mt-5 max-w-3xl leading-7 text-zinc-300">
                {item.note}
              </p>
            )}
            {item.current && (
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />
                Currently studying
              </div>
            )}
          </article>
          </ScrollReveal>
        ))}
      </div>
    </section>
  );
}
