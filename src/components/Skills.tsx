
import {
  Code2,
  Database,
  GitBranch,
  Monitor,
  Server,
  BrainCircuit,
} from "lucide-react";

const coreTechnologies = [
  { name: "React.js", type: "Frontend" },
  { name: "TypeScript", type: "Language" },
  { name: "JavaScript", type: "Language" },
  { name: "Node.js", type: "Backend" },
  { name: "Express.js", type: "Framework" },
  { name: "PostgreSQL", type: "Database" },
];

const skillCategories = [
  {
    title: "Frontend Engineering",
    subtitle: "Building responsive web interfaces",
    icon: Monitor,
    skills: [
      "React.js",
      "TypeScript",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Material UI",
      "Redux",
      "React Hook Form",
    ],
  },
  {
    title: "Backend Development",
    subtitle: "APIs and server-side applications",
    icon: Server,
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "Axios",
    ],
  },
  {
    title: "Databases",
    subtitle: "Relational data and persistence",
    icon: Database,
    skills: [
      "PostgreSQL",
      "MySQL",
      "Neon PostgreSQL",
    ],
  },
  {
    title: "AI Engineering",
    subtitle: "Exploring LLM-powered applications",
    icon: BrainCircuit,
    skills: [
      "Python",
      "FastAPI",
      "LLMs",
      "Retrieval-Augmented Generation",
      "ChromaDB",
      "Hugging Face",
    ],
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <div className="max-w-2xl">
          <p className="eyebrow">Technical expertise / 03</p>

          <h2 className="section-heading mt-5">
            Engineering across the stack.
          </h2>

          <p className="mt-5 text-base leading-8 text-[var(--muted)]">
            My technical foundation spans frontend engineering,
            backend development and relational databases, with
            additional experience exploring AI-powered applications.
          </p>
        </div>

        <div className="bento-card mt-12 overflow-hidden p-6 md:p-9">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="eyebrow">01 / Core technologies</p>
              <h3 className="mt-2 text-2xl font-semibold tracking-tight">
                My development foundation.
              </h3>
            </div>

            <Code2 className="text-[var(--accent)]" size={28} />
          </div>

          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {coreTechnologies.map((technology) => (
              <div
                key={technology.name}
                className="rounded-xl border border-[var(--border)] p-4 transition hover:border-[var(--accent)]"
              >
                <p className="font-semibold">{technology.name}</p>
                <p className="mt-2 text-xs text-[var(--muted)]">
                  {technology.type}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <div key={category.title} className="bento-card p-6 md:p-7">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="eyebrow">
                      0{index + 2} / Technology
                    </p>
                    <h3 className="mt-3 text-xl font-semibold">
                      {category.title}
                    </h3>
                    <p className="mt-1 text-sm text-[var(--muted)]">
                      {category.subtitle}
                    </p>
                  </div>

                  <Icon size={25} className="text-[var(--accent)]" />
                </div>

                <div className="mt-7 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-[var(--border)] px-3 py-2 text-sm text-[var(--muted)] transition hover:border-[var(--accent)] hover:text-[var(--foreground)]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="bento-card mt-4 flex flex-col gap-5 p-6 md:flex-row md:items-center md:justify-between md:p-7">
          <div className="flex items-center gap-3">
            <GitBranch size={25} className="text-[var(--accent)]" />
            <div>
              <h3 className="font-semibold">Tools & Workflow</h3>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Development and collaboration
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {["Git", "GitHub", "VS Code", "Agile", "Scrum"].map((tool) => (
              <span
                key={tool}
                className="rounded-full bg-[var(--accent-soft)] px-4 py-2 text-sm font-medium text-[var(--accent)]"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
