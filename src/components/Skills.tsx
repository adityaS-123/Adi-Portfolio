"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    title: "Languages",
    skills: [
      { name: "JavaScript", level: 92 },
      { name: "Python", level: 85 },
      { name: "C++", level: 82 },
      { name: "Java", level: 80 },
      { name: "SQL", level: 85 },
    ],
  },
  {
    title: "Frameworks & Libraries",
    skills: [
      { name: "React.js", level: 92 },
      { name: "Next.js", level: 88 },
      { name: "Node.js", level: 90 },
      { name: "Express.js", level: 88 },
      { name: "HTML / CSS", level: 95 },
    ],
  },
  {
    title: "Cloud & DevOps",
    skills: [
      { name: "AWS (EC2, Lambda, S3, RDS)", level: 90 },
      { name: "Azure", level: 75 },
      { name: "GCP", level: 72 },
      { name: "Render / SupaBase", level: 78 },
      { name: "Clerk Auth", level: 75 },
    ],
  },
  {
    title: "Databases & Other",
    skills: [
      { name: "MongoDB / DynamoDB", level: 88 },
      { name: "SQL / RDS", level: 85 },
      { name: "Blockchain / MOVE", level: 78 },
      { name: "Data Structures & Algo", level: 88 },
      { name: "Git / GitHub", level: 92 },
    ],
  },
];

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="skills" className="py-32 relative">
      {/* Background accent */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/2 left-0 w-72 h-72 rounded-full bg-[var(--accent)]/5 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl sm:text-4xl font-bold">Skills</h2>
            <div className="flex-1 h-px bg-[var(--border)]" />
          </div>
          <p className="text-[var(--accent-light)] text-sm font-mono mb-12">
            02. &mdash; My Toolkit
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 * catIdx }}
              className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)]/20 transition-colors duration-300"
            >
              <h3 className="text-lg font-semibold mb-6 text-[var(--accent-light)]">
                {category.title}
              </h3>
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between mb-1.5">
                      <span className="text-sm text-[var(--foreground)]">
                        {skill.name}
                      </span>
                      <span className="text-xs text-[var(--muted)]">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1.5 rounded-full bg-[var(--border)] overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={
                          isInView ? { width: `${skill.level}%` } : { width: 0 }
                        }
                        transition={{
                          duration: 1,
                          delay: 0.3 + catIdx * 0.1,
                          ease: "easeOut",
                        }}
                        className="h-full rounded-full bg-gradient-to-r from-[var(--accent)] to-[var(--accent-light)]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
