
import { ArrowDown, ArrowUpRight, Download } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  return (
    <section
      id="home"
      className="container-width pb-20 pt-24 md:pb-28 md:pt-36"
    >
      <div className="max-w-5xl">
        <div className="mb-8 flex items-center gap-3">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <p className="eyebrow">
            FULL-STACK DEVELOPER <span className="mx-2">/</span> HYDERABAD, INDIA
          </p>
        </div>

        <h1 className="max-w-5xl text-5xl font-semibold leading-[1.08] tracking-[-0.065em] sm:text-6xl md:text-7xl lg:text-[84px]">
          Engineering digital
          <br className="hidden sm:block" />
          experiences that solve
          <br className="hidden sm:block" />
          real problems<span className="text-[var(--accent)]">.</span>
        </h1>

        <div className="mt-9 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-lg leading-8 text-[var(--muted)] md:text-xl">
              I'm{" "}
              <span className="font-semibold text-[var(--foreground)]">
                Varsha Chintamani
              </span>
              , a Full-Stack Developer building scalable web applications
              using React, TypeScript, Node.js and modern backend technologies.
              I'm also exploring AI engineering and intelligent applications.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="primary-button text-sm"
              >
                Explore my work
                <ArrowUpRight size={16} />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="secondary-button text-sm"
              >
                Download resume
                <Download size={16} />
              </a>
            </div>
          </div>

          <div className="flex items-center gap-5 md:pb-3">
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
          <span className="eyebrow">01 / FRONTEND</span>
          <div>
            <p className="text-xl font-semibold tracking-tight">
              Interactive Interfaces
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              React · TypeScript · Redux · MUI
            </p>
          </div>
        </div>

        <div className="bento-card flex min-h-36 flex-col justify-between p-6">
          <span className="eyebrow">02 / BACKEND</span>
          <div>
            <p className="text-xl font-semibold tracking-tight">
              Application Development
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              Node.js · Express · REST APIs · SQL
            </p>
          </div>
        </div>

        <div className="bento-card flex min-h-36 flex-col justify-between p-6">
          <span className="eyebrow">03 / EXPLORING</span>
          <div>
            <p className="text-xl font-semibold tracking-tight">
              AI Engineering
            </p>
            <p className="mt-1 text-sm text-[var(--muted)]">
              LLMs · RAG · Agentic AI
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
