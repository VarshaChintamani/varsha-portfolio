
import { ArrowUpRight, BrainCircuit, Database, Bot, ShieldCheck } from "lucide-react";

const learningAreas = [
  {
    number: "01",
    title: "LLM Fundamentals",
    description:
      "Understanding how large language models work, including tokens, embeddings, transformers, attention and model training.",
    topics: ["Tokenization", "Embeddings", "Transformers", "Fine-tuning"],
    icon: BrainCircuit,
  },
  {
    number: "02",
    title: "Retrieval-Augmented Generation",
    description:
      "Exploring how external knowledge can be connected to language models to build context-aware applications.",
    topics: ["Document processing", "Chunking", "Vector search", "RAG"],
    icon: Database,
  },
  {
    number: "03",
    title: "Agentic AI",
    description:
      "Learning how AI systems can use tools, follow multi-step workflows and make decisions to accomplish tasks.",
    topics: ["AI agents", "Tool calling", "Planning", "Workflows"],
    icon: Bot,
  },
  {
    number: "04",
    title: "AI Safety & Security",
    description:
      "Understanding the risks involved in building AI applications and how to make them more reliable and secure.",
    topics: ["Hallucinations", "Prompt injection", "Jailbreaks", "Evaluation"],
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
        <p className="eyebrow">Beyond development</p>

        <div className="mt-5 grid gap-8 md:grid-cols-[1fr_0.8fr] md:items-end">
          <h2 className="section-heading max-w-2xl">
            Exploring the world of AI, one concept at a time.
          </h2>

          <p className="text-sm leading-7 text-[var(--muted)]">
            Alongside full-stack development, I'm building my understanding
            of Large Language Models, RAG and Agentic AI through structured
            learning and hands-on projects.
          </p>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {learningAreas.map((area) => {
            const Icon = area.icon;

            return (
              <article key={area.number} className="bento-card p-6 md:p-8">
                <div className="flex items-center justify-between">
                  <span className="eyebrow">{area.number} / Learning area</span>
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
              From concepts to practical applications.
            </h3>
            <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
              Exploring AI through projects such as my AI Document Q&A Assistant.
            </p>
          </div>

          <a
            href="#projects"
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)] hover:opacity-75 md:mt-0"
          >
            See my projects
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  );
}
