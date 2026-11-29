
import { ArrowUpRight, Database, FileSearch, Factory, BrainCircuit } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "Smart Factory",
    category: "Manufacturing · Full-Stack",
    description:
      "A manufacturing and predictive maintenance platform that brings factory, machine and maintenance information into one dashboard.",
    highlights: [
      "Factory and machine monitoring",
      "Maintenance tracking",
      "Operational dashboard",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    icon: Factory,
    featured: true,
  },
  {
    number: "02",
    name: "AI Document Q&A Assistant",
    category: "Generative AI · RAG",
    description:
      "A document question-answering application that lets users upload PDF files and ask questions based on their content.",
    highlights: [
      "PDF text extraction",
      "Document chunking and retrieval",
      "AI-generated answers",
    ],
    technologies: ["Python", "FastAPI", "React", "Gemini", "RAG"],
    icon: FileSearch,
    featured: true,
  },
  {
    number: "03",
    name: "Employee Attrition Predictor",
    category: "Machine Learning",
    description:
      "A machine learning application that estimates employee attrition risk using employee-related data and classification models.",
    highlights: [
      "Logistic Regression",
      "Random Forest",
      "Prediction API and React interface",
    ],
    technologies: ["Python", "Scikit-learn", "FastAPI", "React"],
    icon: BrainCircuit,
    featured: false,
  },
  {
    number: "04",
    name: "Invoice Tracker",
    category: "Business Application · Full-Stack",
    description:
      "An invoice management application with OCR-based data extraction and database integration.",
    highlights: [
      "Invoice data extraction",
      "Payment information tracking",
      "PostgreSQL data storage",
    ],
    technologies: ["Node.js", "OCR", "PostgreSQL", "Neon"],
    icon: Database,
    featured: false,
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <p className="eyebrow">Selected work</p>

        <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="section-heading max-w-2xl">
            Projects that bring ideas to life.
          </h2>

          <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
            A selection of applications I've built and explored across
            full-stack development, business workflows and AI.
          </p>
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <article
                key={project.number}
                className={`bento-card flex flex-col p-6 md:p-8 ${
                  project.featured ? "md:min-h-[390px]" : "md:min-h-[340px]"
                }`}
              >
                <div className="flex items-start justify-between">
                  <span className="eyebrow">{project.number} / Project</span>
                  <Icon size={27} className="text-[var(--accent)]" />
                </div>

                <div className="mt-9">
                  <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Key features
                  </p>

                  <ul className="mt-3 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-center gap-2 text-sm text-[var(--muted)]"
                      >
                        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-7">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6">
          <p className="text-sm text-[var(--muted)]">
            More code and experiments on GitHub.
          </p>

          <a
            href="https://github.com/VarshaChintamani"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:opacity-75"
          >
            Visit GitHub
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
