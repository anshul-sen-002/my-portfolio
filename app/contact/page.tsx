
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";

const contacts = [
  {
    name: "Email",
    value: "anshulverma0103@gmail.com",
    href: "https://anshulverma0103@gmail.com",
    icon: "✉",
  },
  {
    name: "Twitter / X",
    value: "@Ans_hul__verma",
    href: "https://x.com/Ans_hul__verma",
    icon: "𝕏",
  },
  {
    name: "WhatsApp",
    value: "+91 92584 83604",
    href: "https://wa.me/919258483604?text=Hi%20Anshul%2C%20I%27d%20like%20to%20connect%20about%20a%20development%20problem%20or%20project.",
    icon: "WA",
  },
];

export default function ContactPage() {
  return (
    <section className="page-contact mx-auto min-h-screen w-full max-w-5xl px-5 py-12 sm:px-8 md:px-10 md:py-16 lg:px-12">

      <p className="mb-3 font-mono text-xs uppercase tracking-[0.18em] text-zinc-500">
        Let's connect
      </p>

      <h1 className="text-4xl font-bold tracking-tight text-zinc-100 sm:text-5xl md:text-6xl">
        Get in touch.
      </h1>

      <p className="mb-5 mt-4 max-w-3xl text-base leading-7 text-zinc-400 sm:text-lg">
        I'm always open to discussing software development,
        exploring new opportunities, collaborating on projects,
        or simply having a conversation about technology.
      </p>

      <div className="mb-8 flex items-center gap-2 text-sm text-emerald-400">
        <span className="h-2 w-2 rounded-full bg-emerald-400" />
        Open to entry-level opportunities and collaborations
      </div>

      <p className="mb-4 max-w-2xl text-sm leading-6 text-zinc-300 sm:text-base">
        Need help solving a development problem or want to connect? Message me on WhatsApp.
      </p>

      {/* Contact links */}
      <div className="mx-auto mb-7 grid w-full max-w-2xl grid-cols-1 gap-4 sm:grid-cols-2">

        {contacts.map((contact, index) => (
          <ScrollReveal key={contact.name} delay={index * 0.08}>
          <a
            href={contact.href}
            target={contact.name === "Email" ? undefined : "_blank"}
            rel="noreferrer"
            className="education-style-card group flex min-w-0 items-center gap-4 rounded-xl border border-zinc-800 bg-zinc-900/40 p-4 transition hover:border-zinc-600 hover:bg-zinc-900"
          >
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-zinc-800 text-lg">
              {contact.icon}
            </span>

            <span className="min-w-0">
              <small className="block text-zinc-500">
                {contact.name}
              </small>

              <strong className="block truncate font-mono text-sm text-zinc-200">
                {contact.value}
              </strong>
            </span>

            <span className="ml-auto text-zinc-500 transition group-hover:text-indigo-300">
              ↗
            </span>
          </a>
          </ScrollReveal>
        ))}

      </div>

      {/* Contact form */}
      <ScrollReveal className="mx-auto w-full max-w-3xl" delay={0.12} hover={false}>
      <form
        action="mailto:YOUR_EMAIL@example.com"
        method="post"
        encType="text/plain"
        className="education-style-card grid w-full gap-5 rounded-2xl border border-zinc-800 bg-zinc-900/40 p-5 sm:p-7 md:p-8"
      >

        <div>
          <h2 className="font-mono text-xl font-bold text-zinc-100">
            Send me a message
          </h2>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            Have an opportunity, project idea, or question?
            Feel free to drop me a message.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

          <label className="grid gap-2 font-mono text-xs text-zinc-400">
            Name

            <input
              name="name"
              required
              autoComplete="name"
              placeholder="Your name"
              className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3.5 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-zinc-500"
            />
          </label>

          <label className="grid gap-2 font-mono text-xs text-zinc-400">
            Email

            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="you@example.com"
              className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3.5 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-zinc-500"
            />
          </label>

        </div>

        <label className="grid gap-2 font-mono text-xs text-zinc-400">
          Subject

          <input
            name="subject"
            required
            placeholder="Job opportunity, collaboration, etc."
            className="rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3.5 text-sm text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-zinc-500"
          />
        </label>

        <label className="grid gap-2 font-mono text-xs text-zinc-400">
          Message

          <textarea
            name="message"
            required
            rows={6}
            placeholder="Tell me a little about what you have in mind..."
            className="resize-y rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3.5 text-sm leading-6 text-zinc-100 outline-none transition placeholder:text-zinc-600 focus:border-zinc-500"
          />
        </label>

        <button
          type="submit"
          className="inline-flex w-fit items-center gap-3 rounded-xl bg-zinc-100 px-5 py-3.5 font-mono text-sm font-semibold text-zinc-950 transition hover:-translate-y-0.5 hover:bg-white"
        >
          Send message
          <span aria-hidden="true">➤</span>
        </button>

        <p className="-mt-2 text-xs leading-5 text-zinc-500">
          Your email application will open with the message prepared.
        </p>

      </form>
      </ScrollReveal>

      <ScrollReveal delay={0.12} hover={false}>
      <div className="mt-10 border-t border-zinc-800 pt-6 text-center">
        <p className="font-mono text-sm text-zinc-400">
          Want to know more about my work?
        </p>

        <Link
          href="/projects"
          className="mt-3 inline-block font-mono text-sm text-indigo-300 underline underline-offset-4 transition hover:text-indigo-200"
        >
          Explore my projects ↗
        </Link>
      </div>
      </ScrollReveal>

    </section>
  );
}
