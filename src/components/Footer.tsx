
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="border-t border-[var(--border)] py-7">
      <div className="container-width flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
        <a
          href="#home"
          className="text-xl font-bold tracking-[-0.08em]"
        >
          VC<span className="text-[var(--accent)]">.</span>
        </a>

        <p className="text-xs text-[var(--muted)]">
          © {new Date().getFullYear()} Varsha Chintamani. Built with React.
        </p>

        <div className="flex items-center gap-5">
          <a
            href="https://github.com/VarshaChintamani"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="text-[var(--muted)] hover:text-[var(--accent)]"
          >
            <FaGithub size={19} />
          </a>

          <a
            href="https://www.linkedin.com/in/varsha-chintamani-80b72b208/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            className="text-[var(--muted)] hover:text-[var(--accent)]"
          >
            <FaLinkedin size={19} />
          </a>

          <a
            href="#home"
            className="flex items-center gap-1 text-xs text-[var(--muted)] hover:text-[var(--accent)]"
          >
            Back to top
            <ArrowUpRight size={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}
