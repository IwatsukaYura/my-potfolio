"use client";

import type { ComponentType } from "react";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import {
  GithubIcon,
  LinkedInIcon,
  XIcon,
  ZennIcon,
} from "@/components/icons";

interface SocialIconProps {
  size?: number;
  className?: string;
}

interface ContactLink {
  label: string;
  href: string;
  Icon: ComponentType<SocialIconProps>;
}

function resolveSocialUrl(value: string, base: string): string {
  if (/^https?:\/\//.test(value)) return value;
  return `${base}${value.replace(/^@/, "")}`;
}

function buildContactLinks(): ContactLink[] {
  const { x, linkedin, zenn } = profile.social;
  const links: ContactLink[] = [];

  if (x) {
    links.push({
      label: "X",
      href: resolveSocialUrl(x, "https://x.com/"),
      Icon: XIcon,
    });
  }
  if (linkedin) {
    links.push({
      label: "LinkedIn",
      href: resolveSocialUrl(linkedin, "https://www.linkedin.com/in/"),
      Icon: LinkedInIcon,
    });
  }
  if (zenn) {
    links.push({
      label: "Zenn",
      href: resolveSocialUrl(zenn, "https://zenn.dev/"),
      Icon: ZennIcon,
    });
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
        <span className="font-mono text-sm" style={{ color: "var(--accent)" }}>
          03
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
        <ul className="mt-10 grid gap-3 md:grid-cols-3">
          {links.map((link, idx) => {
            const { Icon } = link;
            return (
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
                  aria-label={link.label}
                  className="group relative flex items-center justify-between p-5 rounded-lg border transition-all hover:-translate-y-0.5 overflow-hidden"
                  style={{
                    borderColor: "var(--border-subtle)",
                    background: "rgba(39, 44, 65, 0.35)",
                  }}
                >
                  <div
                    className="absolute -right-8 -top-8 w-20 h-20 rounded-full blur-2xl opacity-10 transition-opacity group-hover:opacity-30"
                    style={{ background: "var(--accent)" }}
                  />
                  <div className="relative flex items-center gap-4">
                    <span style={{ color: "var(--accent)" }}>
                      <Icon size={22} />
                    </span>
                    <span
                      className="text-base md:text-lg font-medium"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {link.label}
                    </span>
                  </div>
                  <span
                    className="relative font-mono text-lg transition-transform group-hover:translate-x-1"
                    style={{ color: "var(--accent)" }}
                  >
                    →
                  </span>
                </a>
              </motion.li>
            );
          })}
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
