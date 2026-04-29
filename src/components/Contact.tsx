"use client";

import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { GithubIcon } from "@/components/icons";

interface ContactLink {
  label: string;
  value: string;
  href: string;
}

function parseSocialEntry(
  value: string,
  defaultBase: string,
): { handle: string; url: string } {
  if (/^https?:\/\//.test(value)) {
    try {
      const parsed = new URL(value);
      const handle = parsed.pathname.split("/").filter(Boolean).pop() ?? "";
      return { handle, url: value };
    } catch {
      return { handle: value, url: value };
    }
  }
  const handle = value.replace(/^@/, "");
  return { handle, url: `${defaultBase}${handle}` };
}

function buildContactLinks(): ContactLink[] {
  const { x, linkedin, zenn } = profile.social;
  const links: ContactLink[] = [];

  if (x) {
    const { handle, url } = parseSocialEntry(x, "https://x.com/");
    links.push({ label: "X", value: `@${handle}`, href: url });
  }
  if (linkedin) {
    const { handle, url } = parseSocialEntry(
      linkedin,
      "https://www.linkedin.com/in/",
    );
    links.push({ label: "LinkedIn", value: handle, href: url });
  }
  if (zenn) {
    const { handle, url } = parseSocialEntry(zenn, "https://zenn.dev/");
    links.push({ label: "Zenn", value: `@${handle}`, href: url });
  }

  return links;
}

export function Contact() {
  const links = buildContactLinks();

  return (
    <section
      id="contact"
      className="relative px-6 py-32 max-w-5xl mx-auto w-full"
    >
      <motion.div
        initial={{ opacity: 0, x: -16 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6 }}
        className="flex items-end gap-4 border-b pb-4"
        style={{ borderColor: "var(--border-subtle)" }}
      >
        <span
          className="font-mono text-sm"
          style={{ color: "var(--accent)" }}
        >
          04
        </span>
        <span
          className="font-mono text-xs tracking-[0.3em] uppercase"
          style={{ color: "var(--text-muted)" }}
        >
          Contact
        </span>
        <h2 className="ml-auto text-2xl md:text-3xl font-bold tracking-tight">
          Get in touch
        </h2>
      </motion.div>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-10 text-base md:text-lg leading-relaxed max-w-2xl"
        style={{ color: "var(--text-secondary)" }}
      >
        ご連絡・お仕事のご相談は以下のチャネルからお願いします。
      </motion.p>

      {links.length > 0 ? (
        <ul className="mt-10 grid gap-3 md:grid-cols-2">
          {links.map((link, idx) => (
            <motion.li
              key={link.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5, delay: idx * 0.08 }}
            >
              <a
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between p-5 rounded-lg border transition-all"
                style={{
                  borderColor: "var(--border-subtle)",
                  background: "rgba(39, 44, 65, 0.35)",
                }}
              >
                <div className="flex items-center gap-4">
                  <span
                    className="font-mono text-[10px] tracking-[0.3em] uppercase w-20"
                    style={{ color: "var(--accent)" }}
                  >
                    {link.label}
                  </span>
                  <span
                    className="text-base md:text-lg"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {link.value}
                  </span>
                </div>
                <span
                  className="font-mono text-lg transition-transform group-hover:translate-x-1"
                  style={{ color: "var(--accent)" }}
                >
                  →
                </span>
              </a>
            </motion.li>
          ))}
        </ul>
      ) : (
        <p
          className="mt-10 font-mono text-sm"
          style={{ color: "var(--text-muted)" }}
        >
          {"// "}Set social links in src/data/profile.ts
        </p>
      )}

      <footer
        className="mt-24 pt-8 border-t font-mono text-xs flex items-center justify-between"
        style={{
          borderColor: "var(--border-subtle)",
          color: "var(--text-muted)",
        }}
      >
        <span>© {new Date().getFullYear()} Iwatsuka Yura</span>
        {profile.github && (
          <a
            href={`https://github.com/${profile.github.replace(/^@/, "")}`}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--text-muted)" }}
          >
            <GithubIcon size={18} />
          </a>
        )}
      </footer>
    </section>
  );
}
