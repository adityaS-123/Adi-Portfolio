"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, Award, BookOpen } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="education" className="py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/3 w-72 h-72 rounded-full bg-[var(--accent)]/5 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl sm:text-4xl font-bold">
              Education & Certifications
            </h2>
            <div className="flex-1 h-px bg-[var(--border)]" />
          </div>
          <p className="text-[var(--accent-light)] text-sm font-mono mb-12">
            05. &mdash; Credentials
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Education */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)]/20 transition-colors duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-[var(--accent)]/10 text-[var(--accent-light)]">
                <GraduationCap size={24} />
              </div>
              <h3 className="text-xl font-bold">Education</h3>
            </div>

            <div className="space-y-4">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h4 className="text-lg font-semibold">
                    BTech in Computer Science
                  </h4>
                  <p className="text-[var(--accent-light)] text-sm">
                    Bennett University
                  </p>
                  <p className="text-[var(--muted)] text-sm mt-1">
                    CGPA: 8.8 / 10
                  </p>
                </div>
                <span className="text-xs text-[var(--muted)] shrink-0">
                  Sept 2022 — Jul 2026
                </span>
              </div>
              <div className="border-t border-[var(--border)] pt-4">
                <div className="flex items-center gap-2 mb-3 text-sm text-[var(--muted)]">
                  <BookOpen size={14} className="text-[var(--accent-light)]" />
                  <span className="font-medium text-[var(--foreground)]">
                    Relevant Coursework
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    "Computer Architecture",
                    "Computational Theory",
                    "Cloud Computing",
                  ].map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-full text-xs bg-[var(--accent)]/10 text-[var(--accent-light)]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)]/20 transition-colors duration-300"
          >
            <div className="flex items-center gap-3 mb-6">
              <div className="p-3 rounded-xl bg-[var(--accent)]/10 text-[var(--accent-light)]">
                <Award size={24} />
              </div>
              <h3 className="text-xl font-bold">Certifications</h3>
            </div>

            <div className="space-y-6">
              {[
                {
                  title: "AWS Certified Cloud Practitioner",
                  issuer: "Amazon Web Services",
                  badge: "☁️",
                },
                {
                  title: "AWS Fundamentals Specialization",
                  issuer: "Coursera",
                  badge: "🎓",
                },
              ].map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-start gap-4 p-4 rounded-xl bg-[var(--background)] border border-[var(--border)] hover:border-[var(--accent)]/20 transition-colors"
                >
                  <div className="text-2xl">{cert.badge}</div>
                  <div>
                    <h4 className="font-semibold text-sm">{cert.title}</h4>
                    <p className="text-[var(--muted)] text-xs mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            {/* Hackathons */}
            <div className="mt-6 pt-6 border-t border-[var(--border)]">
              <h4 className="text-sm font-semibold text-[var(--foreground)] mb-4">
                🏆 Hackathon Achievements
              </h4>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--muted)]">IBF DAppathon</span>
                  <span className="px-3 py-0.5 rounded-full text-xs bg-yellow-500/10 text-yellow-400 font-medium">
                    🥇 1st Place
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--muted)]">
                    Rajasthan Police Hackathon
                  </span>
                  <span className="px-3 py-0.5 rounded-full text-xs bg-blue-500/10 text-blue-400 font-medium">
                    🏅 Finalist / 1600 teams
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
