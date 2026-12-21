
import {
  ArrowUpRight,
  BrainCircuit,
  Database,
  Bot,
  ShieldCheck,
} from "lucide-react";

const learningAreas = [
  {
    number: "01",
    title: "LLM Engineering",
    description:
      "Building an understanding of large language models, their architecture and techniques for adapting them to applications.",
    topics: ["Tokens", "Embeddings", "Transformers", "Fine-tuning"],
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "Retrieval-Augmented Generation",
    description:
      "Learning to connect language models with external knowledge through document processing, retrieval and contextual generation.",
    topics: ["Document ingestion", "Chunking", "Vector search", "ChromaDB"],
    icon: Database,
  },
  {
    number: "03",
    title: "Agentic AI",
    description:
      "Exploring AI systems that use tools and multi-step workflows to accomplish tasks with greater autonomy.",
    topics: ["AI agents", "Tool calling", "Planning", "Workflows"],
    icon: Bot,
  },
  {
    number: "04",
    title: "Evaluation & AI Safety",
    description:
      "Understanding how to evaluate AI application quality and recognize risks that affect reliability and security.",
    topics: ["LLM evaluation", "Hallucinations", "Prompt injection", "Reliability"],
    icon: ShieldCheck,
  },
];

export default function AIJourney() {
  return (
    <section
      id="ai-journey"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <p className="eyebrow">Continuous learning / 06</p>

        <div className="mt-5 grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
          <h2 className="section-heading max-w-2xl">
            Exploring what's possible with AI.
          </h2>

          <p className="text-sm leading-7 text-[var(--muted)]">
            Alongside full-stack development, I'm expanding my
            knowledge of LLM engineering, RAG and Agentic AI through
            structured learning and hands-on projects.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {learningAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article key={area.number} className="bento-card p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">
                    {area.number} / Learning area
                  </span>
                  <Icon size={25} className="text-[var(--accent)]" />
                </div>

                <h3 className="mt-8 text-xl font-semibold tracking-tight">
                  {area.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                  {area.description}
                </p>

                <div className="mt-6 flex flex-wrap gap-2">
                  {area.topics.map((topic) => (
                    <span
                      key={topic}
                      className="rounded-full bg-[var(--accent-soft)] px-3 py-1.5 text-xs font-medium text-[var(--accent)]"
                    >
                      {topic}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-5 rounded-2xl border border-[var(--border)] p-6 md:flex md:items-center md:justify-between md:p-8">
          <div>
            <p className="eyebrow">Learning through building</p>
            <h3 className="mt-3 text-xl font-semibold">
              Turning AI concepts into applications.
            </h3>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Applying concepts through hands-on experiments and
              projects involving document Q&A and AI-powered workflows.
            </p>
          </div>

          <a
            href="#projects"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:opacity-75 md:mt-0"
          >
            Explore projects
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
