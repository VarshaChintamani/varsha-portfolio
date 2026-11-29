
import { ArrowUpRight, Blocks, Database, Layers3, Users } from "lucide-react";

const highlights = [
  {
    icon: Blocks,
    title: "Frontend Development",
    description:
      "Building responsive interfaces and reusable components with React and TypeScript.",
  },
  {
    icon: Layers3,
    title: "Full-Stack Applications",
    description:
      "Working across frontend and backend using Node.js, Express and modern web technologies.",
  },
  {
    icon: Database,
    title: "Database Integration",
    description:
      "Working with relational databases including PostgreSQL and MySQL.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working with teams to understand requirements, integrate APIs and deliver maintainable solutions.",
  },
];

export default function About() {
  return (
    <section id="about" className="section-spacing border-t border-[var(--border)]">
      <div className="container-width">
        <p className="eyebrow">A little about me</p>

        <div className="mt-5 grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <h2 className="section-heading max-w-xl">
              I enjoy turning ideas into useful digital products.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[var(--muted)]">
              I'm a developer who enjoys working across the web development
              stack — from creating intuitive user interfaces to connecting
              APIs and working with databases.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--muted)]">
              My experience includes building enterprise applications,
              reusable components, data-driven interfaces and solutions
              that support real business workflows. I'm also exploring
              Generative AI and Agentic AI to expand what I can build.
            </p>

            <a
              href="#experience"
              className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:opacity-75"
            >
              Explore my experience
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="bento-card p-5">
                  <Icon size={22} className="text-[var(--accent)]" />

                  <h3 className="mt-7 text-base font-semibold">
                    {item.title}
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
