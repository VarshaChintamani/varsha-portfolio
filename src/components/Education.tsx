
const education = [
  {
    degree: "M.Tech — Software Engineering",
    institution: "BITS Pilani, Hyderabad",
    period: "2024 — Present",
    note: "Work Integrated Learning Programme · Pursuing",
  },
  {
    degree: "B.E. — Electrical & Electronics Engineering",
    institution: "Stanley College of Engineering and Technology for Women",
    period: "2018 — 2022",
    note: "",
  },
  {
    degree: "Intermediate",
    institution: "Narayana Junior College",
    period: "2016 — 2018",
    note: "",
  },
];

export default function Education() {
  return (
    <section
      id="education"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <p className="eyebrow">Academic background / 05</p>

        <div className="mt-5 grid gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-16">
          <div>
            <h2 className="section-heading">
              A foundation in engineering. A focus on software.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-[var(--muted)]">
              My academic journey began with electrical engineering
              and continues through postgraduate studies in software
              engineering.
            </p>
          </div>

          <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {education.map((item) => (
              <article key={item.degree} className="py-6">
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
                  <h3 className="text-base font-semibold">
                    {item.degree}
                  </h3>

                  <span className="shrink-0 text-sm text-[var(--accent)]">
                    {item.period}
                  </span>
                </div>

                <p className="mt-2 text-sm text-[var(--muted)]">
                  {item.institution}
                </p>

                {item.note && (
                  <p className="mt-2 text-xs text-[var(--muted)]">
                    {item.note}
                  </p>
                )}
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
