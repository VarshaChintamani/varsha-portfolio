
import {
  ArrowUpRight,
  Database,
  FileSearch,
  Factory,
  BrainCircuit,
} from "lucide-react";

const projects = [
  {
    number: "01",
    name: "SmartFactory",
    category: "Full-Stack · Manufacturing",
    status: "Personal project",
    description:
      "A manufacturing operations dashboard for monitoring factories, production lines and machine health, with maintenance visibility across operations.",
    highlights: [
      "Factory, production line and machine monitoring",
      "Operational status and maintenance tracking",
      "React dashboard integrated with backend APIs",
    ],
    technologies: ["React", "TypeScript", "Node.js", "Express", "PostgreSQL"],
    icon: Factory,
    featured: true,
    github: "https://github.com/VarshaChintamani",
  },
  {
    number: "02",
    name: "Invoice OCR Tracker",
    category: "Full-Stack · OCR",
    status: "Personal project",
    description:
      "An invoice management application that uses OCR to extract invoice information and stores structured data for tracking.",
    highlights: [
      "Invoice image upload and processing",
      "OCR-based information extraction",
      "PostgreSQL database integration",
    ],
    technologies: ["React", "TypeScript", "Express", "PostgreSQL", "Tesseract.js"],
    icon: Database,
    featured: true,
    github: "https://github.com/VarshaChintamani",
  },
  {
    number: "03",
    name: "FinDoc AI",
    category: "AI Engineering · RAG",
    status: "In progress",
    description:
      "An AI-powered financial document assistant exploring document ingestion, retrieval-augmented generation and contextual question answering.",
    highlights: [
      "Document ingestion and processing",
      "Retrieval-based context generation",
      "LLM-powered question answering",
    ],
    technologies: ["Python", "FastAPI", "RAG", "LLMs"],
    icon: FileSearch,
    featured: true,
    github: "https://github.com/VarshaChintamani",
  },
  {
    number: "04",
    name: "Employee Attrition Predictor",
    category: "Machine Learning",
    status: "Personal project",
    description:
      "A machine learning application that predicts employee attrition risk using classification models and a web-based interface.",
    highlights: [
      "Logistic Regression classification",
      "Random Forest model exploration",
      "FastAPI prediction endpoint and React interface",
    ],
    technologies: ["Python", "Scikit-learn", "FastAPI", "React"],
    icon: BrainCircuit,
    featured: false,
    github: "https://github.com/VarshaChintamani",
  },
];

export default function Projects() {
  return (
    <section
      id="projects"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <p className="eyebrow">Selected work / 2026</p>

        <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="section-heading max-w-2xl">
            Building applications beyond the interface.
          </h2>

          <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
            Selected work across full-stack engineering, business applications
            and applied AI.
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
                  <span className="eyebrow">
                    {project.number} / Project
                  </span>
                  <Icon size={27} className="text-[var(--accent)]" />
                </div>

                <div className="mt-9">
                  <div className="flex flex-wrap items-center gap-3">
                    <p className="text-xs font-medium uppercase tracking-wider text-[var(--accent)]">
                      {project.category}
                    </p>
                    <span className="text-xs text-[var(--muted)]">
                      {project.status}
                    </span>
                  </div>

                  <h3 className="mt-3 text-2xl font-semibold tracking-tight md:text-3xl">
                    {project.name}
                  </h3>

                  <p className="mt-4 max-w-lg text-sm leading-7 text-[var(--muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Engineering highlights
                  </p>

                  <ul className="mt-3 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2 text-sm text-[var(--muted)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-auto pt-7">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:opacity-75"
                  >
                    View source code
                    <ArrowUpRight size={16} />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
