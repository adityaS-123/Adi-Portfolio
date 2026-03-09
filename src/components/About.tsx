"use client";

import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Coffee, Rocket } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-32 relative">
      <div className="max-w-6xl mx-auto px-6" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl sm:text-4xl font-bold">About Me</h2>
            <div className="flex-1 h-px bg-[var(--border)]" />
          </div>
          <p className="text-[var(--accent-light)] text-sm font-mono mb-12">
            01. &mdash; Who I Am
          </p>
        </motion.div>

        <div className="grid md:grid-cols-5 gap-12 items-start">
          {/* Text */}
          <motion.div
            className="md:col-span-3 space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-[var(--muted)] leading-relaxed text-lg">
              I&apos;m a software engineer with a deep passion for building
              products that make a difference. I specialize in creating{" "}
              <span className="text-[var(--foreground)]">
                full-stack web applications
              </span>{" "}
              using modern frameworks and cloud-native architectures.
            </p>
            <p className="text-[var(--muted)] leading-relaxed text-lg">
              With a strong foundation in computer science and years of hands-on
              experience, I bring ideas to life through clean code, thoughtful
              design, and scalable systems. I&apos;m driven by curiosity and a
              desire to continuously learn and grow.
            </p>
            <p className="text-[var(--muted)] leading-relaxed text-lg">
              When I&apos;m not coding, you&apos;ll find me exploring new
              technologies, contributing to open-source projects, or enjoying a
              good cup of coffee while brainstorming the next big idea.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                "JavaScript / TypeScript",
                "React / Next.js",
                "Node.js / Express",
                "Python / FastAPI",
                "PostgreSQL / MongoDB",
                "AWS / GCP / Docker",
              ].map((tech) => (
                <div
                  key={tech}
                  className="flex items-center gap-2 text-sm text-[var(--muted)]"
                >
                  <span className="text-[var(--accent-light)]">▹</span>
                  {tech}
                </div>
              ))}
            </div>
          </motion.div>

          {/* Stats cards */}
          <motion.div
            className="md:col-span-2 space-y-4"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {[
              {
                icon: Code2,
                number: "50+",
                label: "Projects Completed",
              },
              {
                icon: Coffee,
                number: "3+",
                label: "Years Experience",
              },
              {
                icon: Rocket,
                number: "20+",
                label: "Technologies Mastered",
              },
            ].map(({ icon: Icon, number, label }) => (
              <div
                key={label}
                className="p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)]/30 transition-colors duration-300 group"
              >
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-[var(--accent)]/10 text-[var(--accent-light)] group-hover:bg-[var(--accent)]/20 transition-colors">
                    <Icon size={24} />
                  </div>
                  <div>
                    <div className="text-2xl font-bold">{number}</div>
                    <div className="text-sm text-[var(--muted)]">{label}</div>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
