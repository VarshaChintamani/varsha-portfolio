

const experiences = [
  {
    period: "2025 — Present",
    company: "Blue Spire Inc",
    role: "Full Stack Developer",
    project: "Human Resource Management System (HRMS)",
    description:
      "Contributing to an HRMS application supporting employee operations, including employee management, attendance, leave, payroll and performance.",
    contributions: [
      "Developing responsive interfaces and reusable React components.",
      "Integrating REST APIs and managing application state with Redux.",
      "Implementing form handling and validation using React Hook Form.",
      "Collaborating with backend developers to deliver application features.",
    ],
    technologies: ["React", "TypeScript", "Redux", "Material UI", "REST APIs"],
  },
  {
    period: "2023 — 2025",
    company: "SV Algo Technologies Pvt Ltd",
    role: "Frontend Developer",
    project: "FlowOne — B2B Accounts Receivable, Credit & Inventory Platform",
    description:
      "Worked on a business platform designed to support financial and operational workflows through data-driven interfaces.",
    contributions: [
      "Building reusable UI components using React and TypeScript.",
      "Integrating REST APIs and managing application data with Redux.",
      "Developing responsive screens for business workflows.",
      "Improving frontend performance and maintaining existing features.",
    ],
    technologies: ["React", "TypeScript", "Redux", "Material UI", "REST APIs"],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <p className="eyebrow">Professional journey</p>

        <h2 className="section-heading mt-5 max-w-2xl">
          Experience built through real-world applications.
        </h2>

        <div className="mt-14">
          {experiences.map((experience, index) => (
            <article
              key={experience.company}
              className={`grid gap-6 py-10 md:grid-cols-[220px_1fr] md:gap-14 ${
                index === 0 ? "border-t border-[var(--border)]" : ""
              } border-b border-[var(--border)]`}
            >
              <div>
                <p className="text-sm font-semibold text-[var(--accent)]">
                  {experience.period}
                </p>
                <p className="mt-3 text-sm text-[var(--muted)]">
                  {experience.company}
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-semibold tracking-tight">
                  {experience.role}
                </h3>

                <p className="mt-2 text-sm font-medium text-[var(--accent)]">
                  {experience.project}
                </p>

                <p className="mt-5 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                  {experience.description}
                </p>

                <ul className="mt-5 space-y-3">
                  {experience.contributions.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-6 text-[var(--muted)]"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                      {item}
                    </li>
                  ))}
                </ul>

                <div className="mt-6 flex flex-wrap gap-2">
                  {experience.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent)]"
                    >
                      {technology}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
