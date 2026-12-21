
import {
  ArrowUpRight,
  Blocks,
  Database,
  Layers3,
  Users,
} from "lucide-react";

const highlights = [
  {
    icon: Blocks,
    title: "Thoughtful Frontend Engineering",
    description:
      "Creating maintainable interfaces with React, TypeScript and reusable component architecture.",
  },
  {
    icon: Layers3,
    title: "End-to-End Development",
    description:
      "Connecting user experiences with backend services, APIs and application logic.",
  },
  {
    icon: Database,
    title: "Data-Driven Applications",
    description:
      "Building applications that work with structured data using PostgreSQL and MySQL.",
  },
  {
    icon: Users,
    title: "Collaborative Problem Solving",
    description:
      "Understanding business requirements and working with teams to deliver practical solutions.",
  },
];

export default function About() {
  return (
    <section
      id="about"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <p className="eyebrow">Beyond the code / 04</p>

        <div className="mt-5 grid gap-10 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
          <div>
            <h2 className="section-heading max-w-xl">
              Curious by nature. Focused on building useful software.
            </h2>

            <p className="mt-7 max-w-xl text-base leading-8 text-[var(--muted)]">
              I enjoy solving practical problems through software.
              My work spans frontend engineering, backend integration
              and database-driven applications, with an emphasis on
              building interfaces that are reliable, maintainable
              and easy to use.
            </p>

            <p className="mt-4 max-w-xl text-base leading-8 text-[var(--muted)]">
              Alongside application development, I'm expanding my
              knowledge of Generative AI, Large Language Models
              and Agentic AI. I enjoy applying what I learn through
              hands-on projects and exploring new ways to build
              useful software.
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
