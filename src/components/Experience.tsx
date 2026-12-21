
const experiences = [
  {
    period: "2025 — Present",
    company: "Blue Spire Inc",
    role: "Full Stack Developer",
    project: "Enterprise Human Resource Management System",
    description:
      "Contributing to an enterprise HRMS platform that supports employee lifecycle and organizational workflows across multiple modules.",
    contributions: [
      "Developing React and TypeScript interfaces for employee management, attendance, leave, payroll, performance and reimbursement workflows.",
      "Building reusable components and managing application state using Redux and Material UI.",
      "Implementing form workflows, validations and data handling with React Hook Form.",
      "Improving rendering performance for data-heavy interfaces containing 500+ rows through React.memo and component memoization.",
      "Working with REST APIs and implementing role-based access and multi-tenant application workflows.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Redux",
      "Material UI",
      "React Hook Form",
      "REST APIs",
    ],
  },
  {
    period: "2023 — 2025",
    company: "SV Algo Technologies Pvt Ltd",
    role: "Frontend Developer",
    project: "FlowOne — B2B Accounts Receivable, Credit & Inventory Platform",
    description:
      "Contributed to a business application supporting accounts receivable, credit management and inventory-related workflows through data-driven interfaces.",
    contributions: [
      "Developed reusable frontend components using React and TypeScript.",
      "Integrated REST APIs and managed application data using Redux.",
      "Built responsive interfaces for financial and operational business workflows.",
      "Maintained existing application features and improved frontend usability and performance.",
      "Collaborated with team members to implement and deliver application requirements.",
    ],
    technologies: [
      "React",
      "TypeScript",
      "Redux",
      "Material UI",
      "REST APIs",
    ],
  },
];

export default function Experience() {
  return (
    <section
      id="experience"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <p className="eyebrow">Professional experience / 02</p>

        <div className="mt-5 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <h2 className="section-heading max-w-2xl">
            Engineering solutions for real business workflows.
          </h2>

          <p className="max-w-sm text-sm leading-7 text-[var(--muted)]">
            Professional experience building and maintaining enterprise
            applications, with a focus on frontend engineering and full-stack
            collaboration.
          </p>
        </div>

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
                <p className="mt-3 text-sm font-medium">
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

                <div className="mt-7">
                  <p className="text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Key contributions
                  </p>

                  <ul className="mt-4 space-y-3">
                    {experience.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-7 text-[var(--muted)]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7">
                  <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-[var(--muted)]">
                    Technologies
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {experience.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-full border border-[var(--border)] px-3 py-1.5 text-xs text-[var(--muted)]"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
