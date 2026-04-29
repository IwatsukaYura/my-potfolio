"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { profile } from "@/data/profile";
import { GithubIcon } from "@/components/icons";

export function Hero() {
  const githubHandle = profile.github.replace(/^@/, "");
  const githubUrl = githubHandle ? `https://github.com/${githubHandle}` : "";

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center items-center px-6 py-24"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="flex flex-col items-center text-center max-w-3xl"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="relative mb-10"
        >
          <div
            className="absolute inset-0 rounded-full blur-2xl"
            style={{
              background:
                "radial-gradient(circle, rgba(65, 229, 154, 0.5), transparent 70%)",
            }}
          />
          <div
            className="relative w-36 h-36 md:w-44 md:h-44 rounded-full border-2 overflow-hidden"
            style={{
              borderColor: "var(--accent)",
              boxShadow: "0 0 40px rgba(65, 229, 154, 0.25)",
            }}
          >
            <Image
              src={profile.profileImage}
              alt={profile.nameJa}
              fill
              priority
              sizes="(max-width: 768px) 144px, 176px"
              className="object-cover"
            />
          </div>
        </motion.div>

        <p
          className="font-mono text-xs md:text-sm tracking-[0.3em] uppercase mb-4"
          style={{ color: "var(--accent)" }}
        >
          {"// "}SRE × Cloud Native
        </p>

        <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-3">
          {profile.nameJa}
        </h1>

        <p
          className="font-mono text-sm md:text-base tracking-widest mb-6"
          style={{ color: "var(--text-secondary)" }}
        >
          {profile.nameEn}
        </p>

        <div className="flex items-center gap-3 mb-8 text-sm md:text-base">
          <span style={{ color: "var(--text-muted)" }}>{profile.role}</span>
          <span style={{ color: "var(--accent)" }}>/</span>
          <a
            href={profile.companyUrl}
            target="_blank"
            rel="noreferrer"
            className="transition-colors hover:opacity-80"
            style={{ color: "var(--accent)" }}
          >
            {profile.company}
          </a>
        </div>

        <p
          className="text-base md:text-lg leading-relaxed max-w-xl"
          style={{ color: "var(--text-secondary)" }}
        >
          {profile.intro}
        </p>

        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub Profile"
            className="mt-8 inline-flex items-center gap-2 px-4 py-2 rounded-md border font-mono text-xs tracking-[0.2em] uppercase transition-all hover:-translate-y-0.5"
            style={{
              borderColor: "var(--border-subtle)",
              color: "var(--text-secondary)",
              background: "rgba(39, 44, 65, 0.4)",
            }}
          >
            <GithubIcon size={16} />
            <span>GitHub</span>
            <span style={{ color: "var(--accent)" }}>@{githubHandle}</span>
          </a>
        )}
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-10 flex flex-col items-center gap-2"
      >
        <span
          className="font-mono text-[10px] tracking-[0.3em] uppercase"
          style={{ color: "var(--text-muted)" }}
        >
          Scroll
        </span>
        <div
          className="w-px h-10"
          style={{
            background:
              "linear-gradient(to bottom, var(--accent), transparent)",
          }}
        />
      </motion.div>
    </section>
  );
}
