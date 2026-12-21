
import { ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section
      id="contact"
      className="section-spacing border-t border-[var(--border)]"
    >
      <div className="container-width">
        <p className="eyebrow">Get in touch / 07</p>

        <div className="mt-5 grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
          <div>
            <h2 className="section-heading max-w-2xl">
              Let's build something meaningful together.
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)]">
              I'm open to Full-Stack Developer and React Developer
              opportunities. If you're hiring or would like to discuss
              a project, feel free to reach out.
            </p>

            <a
              href="mailto:varsha.chintamani11@gmail.com"
              className="primary-button mt-8 rounded-full px-6 py-4 text-sm font-medium"
            >
              <Mail size={17} />
              Contact me
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="bento-card p-6 md:p-8">
            <p className="eyebrow">Contact details</p>

            <a
              href="mailto:varsha.chintamani11@gmail.com"
              className="mt-5 flex items-center justify-between gap-3 border-b border-[var(--border)] py-4 text-sm transition hover:text-[var(--accent)]"
            >
              <span className="break-all">
                varsha.chintamani11@gmail.com
              </span>
              <ArrowUpRight size={17} className="shrink-0" />
            </a>

            <a
              href="https://www.linkedin.com/in/varsha-chintamani-80b72b208/"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between border-b border-[var(--border)] py-4 text-sm transition hover:text-[var(--accent)]"
            >
              <span className="flex items-center gap-3">
                <FaLinkedin size={18} />
                LinkedIn
              </span>
              <ArrowUpRight size={17} />
            </a>

            <a
              href="https://github.com/VarshaChintamani"
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between py-4 text-sm transition hover:text-[var(--accent)]"
            >
              <span className="flex items-center gap-3">
                <FaGithub size={18} />
                GitHub
              </span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
