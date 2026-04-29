"use client";

import { motion } from "framer-motion";
import { profile, type Skill } from "@/data/profile";

const CATEGORY_LABEL: Record<Skill["category"], string> = {
  language: "Language",
  frontend: "Frontend",
  cloud: "Cloud",
  infra: "Infrastructure",
};

export function Skills() {
  return (
    <section
      id="skills"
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
          02
        </span>
        <span
          className="font-mono text-xs tracking-[0.3em] uppercase"
          style={{ color: "var(--text-muted)" }}
        >
          Skills
        </span>
        <h2 className="ml-auto text-2xl md:text-3xl font-bold tracking-tight">
          Technical Stack
        </h2>
      </motion.div>

      <div className="mt-16 grid gap-4 grid-cols-2 md:grid-cols-3">
        {profile.skills.map((skill, idx) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, delay: idx * 0.06 }}
            className="group relative aspect-[5/4] rounded-lg border p-5 flex flex-col justify-between transition-all hover:-translate-y-0.5 overflow-hidden"
            style={{
              borderColor: "var(--border-subtle)",
              background:
                "linear-gradient(135deg, rgba(39, 44, 65, 0.5), rgba(1, 17, 32, 0.3))",
            }}
          >
            <div
              className="absolute -right-8 -top-8 w-24 h-24 rounded-full blur-2xl opacity-10 transition-opacity group-hover:opacity-30"
              style={{ background: "var(--accent)" }}
            />

            <div
              className="relative font-mono text-[9px] tracking-[0.3em] uppercase"
              style={{ color: "var(--accent)" }}
            >
              {String(idx + 1).padStart(2, "0")} / {CATEGORY_LABEL[skill.category]}
            </div>

            <div className="relative">
              <p className="text-xl md:text-2xl font-bold tracking-tight">
                {skill.name}
              </p>
              <div
                className="mt-3 h-px w-8 transition-all group-hover:w-16"
                style={{ background: "var(--accent)" }}
              />
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
