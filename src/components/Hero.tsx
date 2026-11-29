
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="container-width pb-20 pt-24 md:pb-28 md:pt-36">
      <div className="max-w-4xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-[var(--accent)]" />
          <p className="eyebrow">Frontend Developer · Hyderabad, India</p>
        </div>

        <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[88px]">
          Building thoughtful
          <br />
          digital experiences<span className="text-[var(--accent)]">.</span>
        </h1>

        <div className="mt-9 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-xl">
            <p className="text-lg leading-8 text-[var(--muted)] md:text-xl">
              I'm <span className="font-semibold text-[var(--foreground)]">Varsha Chintamani</span>,
              a frontend developer specializing in React.js and TypeScript.
              I enjoy building clean, responsive interfaces and useful
              digital products.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
className="primary-button rounded-full px-6 py-3 text-sm font-medium"              >
                Explore my work
                <ArrowUpRight size={16} />
              </a>

              <a
                href="#contact"
className="secondary-button rounded-full px-6 py-3 text-sm font-medium"              >
                Get in touch
              </a>
            </div>
          </div>

          <div className="flex items-center gap-4 md:pb-2">
            <a
              href="https://github.com/VarshaChintamani"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub profile"
              className="text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              <FaGithub size={22} />
            </a>

            <a
              href="https://www.linkedin.com/in/varsha-chintamani-80b72b208/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn profile"
              className="text-[var(--muted)] transition hover:text-[var(--accent)]"
            >
              <FaLinkedin size={22} />
            </a>

            <a
              href="#about"
              className="ml-2 inline-flex items-center gap-2 text-sm text-[var(--muted)] transition hover:text-[var(--foreground)]"
            >
              Scroll to explore
              <ArrowDown size={15} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-20 grid grid-cols-1 gap-3 sm:grid-cols-3">
                
<div className="bento-card flex min-h-36 flex-col justify-between p-6">
  <span className="eyebrow">What I work with</span>
  <div>
    <p className="text-xl font-semibold tracking-tight">
      Full-Stack Development
    </p>
    <p className="mt-1 text-sm text-[var(--muted)]">
      Frontend · Backend · Databases
    </p>
  </div>
</div>


        <div className="bento-card flex min-h-36 flex-col justify-between p-6">
          <span className="eyebrow">Core stack</span>
          <div>
            <p className="text-xl font-semibold tracking-tight">React · TypeScript</p>
            <p className="mt-1 text-sm text-[var(--muted)]">Redux · Material UI · REST APIs</p>
          </div>
        </div>

        <div className="bento-card flex min-h-36 flex-col justify-between p-6">
          <span className="eyebrow">Currently exploring</span>
          <div>
            <p className="text-xl font-semibold tracking-tight">Generative AI</p>
            <p className="mt-1 text-sm text-[var(--muted)]">LLMs · RAG · Agentic AI</p>
          </div>
        </div>
      </div>
    </section>
  );
}
