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
              I&apos;m an{" "}
              <span className="text-[var(--foreground)]">
                Associate Cloud Engineer at AMNEX Infotechnologies
              </span>{" "}
              and a BTech Computer Science graduate of{" "}
              <span className="text-[var(--foreground)]">
                Bennett University
              </span>{" "}
              (CGPA: 8.8/10), with hands-on experience across{" "}
              <span className="text-[var(--foreground)]">
                cloud infrastructure, Kubernetes, DevOps, and full-stack development
              </span>
              . I love turning complex problems into elegant, scalable solutions.
            </p>
            <p className="text-[var(--muted)] leading-relaxed text-lg">
              I administer production Linux, GCP, and Azure infrastructure,
              run Grafana/Prometheus observability stacks, and maintain
              GitLab CI, Jenkins, and Ansible pipelines. I previously interned
              at AMNEX and worked as an AWS Freelance Hire at CloudStake,
              where I deployed production-grade applications and optimized
              cloud architectures. I&apos;m also an{" "}
              <span className="text-[var(--foreground)]">
                AWS Certified Cloud Practitioner
              </span>
              .
            </p>
            <p className="text-[var(--muted)] leading-relaxed text-lg">
              Outside of work, I compete in hackathons — winning 1st place at IBF
              DAppathon and reaching the finals among 1600 teams at Rajasthan
              Police Hackathon. I&apos;m passionate about cloud infrastructure,
              observability, and building developer tools.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              {[
                "GCP / Azure / AWS",
                "Kubernetes / Docker",
                "Grafana / Prometheus",
                "GitLab CI / Jenkins / Ansible",
                "Python / Bash / SQL",
                "React.js / Node.js / FastAPI",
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
                number: "5+",
                label: "Major Projects",
              },
              {
                icon: Coffee,
                number: "8.8",
                label: "CGPA at Bennett Univ.",
              },
              {
                icon: Rocket,
                number: "2",
                label: "AWS Certifications",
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
