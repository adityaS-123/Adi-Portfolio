"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";

const featuredProjects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-featured e-commerce platform with real-time inventory management, Stripe payment integration, and an admin dashboard. Built for scale with server-side rendering and optimistic UI updates.",
    tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Stripe"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/project-1.png",
  },
  {
    title: "AI Chat Application",
    description:
      "Real-time AI-powered chat application with streaming responses, conversation history, and multi-model support. Features a sleek interface with markdown rendering and code highlighting.",
    tech: ["React", "Node.js", "OpenAI API", "Socket.io", "Redis"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/project-2.png",
  },
  {
    title: "DevOps Dashboard",
    description:
      "A comprehensive monitoring dashboard for microservices architecture. Visualizes real-time metrics, logs, and deployment status with interactive charts and alerting capabilities.",
    tech: ["Next.js", "Python", "Docker", "Grafana", "AWS"],
    github: "https://github.com",
    live: "https://example.com",
    image: "/project-3.png",
  },
];

const otherProjects = [
  {
    title: "CLI Task Manager",
    description: "A powerful command-line task management tool with priority sorting, due dates, and project grouping.",
    tech: ["Rust", "SQLite"],
    github: "https://github.com",
  },
  {
    title: "Weather Forecast App",
    description: "Beautiful weather app with 7-day forecasts, hourly breakdowns, and location-based alerts.",
    tech: ["React Native", "OpenWeather API"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Markdown Blog Engine",
    description: "A static blog engine that converts markdown to beautifully styled pages with SEO optimization.",
    tech: ["Next.js", "MDX", "Tailwind"],
    github: "https://github.com",
    live: "https://example.com",
  },
  {
    title: "Portfolio Analytics",
    description: "Privacy-focused analytics dashboard for personal websites with real-time visitor tracking.",
    tech: ["SvelteKit", "PostgreSQL"],
    github: "https://github.com",
  },
  {
    title: "API Rate Limiter",
    description: "A distributed rate limiter package for Node.js applications using sliding window algorithm.",
    tech: ["TypeScript", "Redis"],
    github: "https://github.com",
  },
  {
    title: "Image Optimizer",
    description: "Automated image optimization pipeline that reduces file sizes by up to 80% without quality loss.",
    tech: ["Python", "Sharp", "AWS Lambda"],
    github: "https://github.com",
  },
];

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="projects" className="py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full bg-[var(--accent)]/5 blur-[120px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl sm:text-4xl font-bold">Projects</h2>
            <div className="flex-1 h-px bg-[var(--border)]" />
          </div>
          <p className="text-[var(--accent-light)] text-sm font-mono mb-12">
            03. &mdash; Things I&apos;ve Built
          </p>
        </motion.div>

        {/* Featured Projects */}
        <div className="space-y-24 mb-24">
          {featuredProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: idx * 0.15 }}
              className={`grid md:grid-cols-12 gap-4 items-center ${
                idx % 2 === 1 ? "md:text-right" : ""
              }`}
            >
              {/* Image placeholder */}
              <div
                className={`md:col-span-7 ${
                  idx % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <div className="relative group rounded-xl overflow-hidden border border-[var(--border)]">
                  <div className="aspect-video bg-gradient-to-br from-[var(--card)] to-[var(--accent)]/5 flex items-center justify-center">
                    <div className="text-6xl opacity-10 font-bold">
                      {String(idx + 1).padStart(2, "0")}
                    </div>
                  </div>
                  <div className="absolute inset-0 bg-[var(--accent)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </div>

              {/* Info */}
              <div
                className={`md:col-span-5 ${
                  idx % 2 === 1 ? "md:order-1" : ""
                }`}
              >
                <p className="text-[var(--accent-light)] text-sm font-mono mb-2">
                  Featured Project
                </p>
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <div className="p-6 rounded-xl bg-[var(--card)] border border-[var(--border)] mb-4">
                  <p className="text-[var(--muted)] text-sm leading-relaxed">
                    {project.description}
                  </p>
                </div>
                <div
                  className={`flex flex-wrap gap-2 mb-4 ${
                    idx % 2 === 1 ? "md:justify-end" : ""
                  }`}
                >
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--accent)]/10 text-[var(--accent-light)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div
                  className={`flex items-center gap-4 ${
                    idx % 2 === 1 ? "md:justify-end" : ""
                  }`}
                >
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                    aria-label="Live Demo"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other projects grid */}
        <motion.h3
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ delay: 0.5 }}
          className="text-2xl font-bold text-center mb-12"
        >
          Other Noteworthy Projects
        </motion.h3>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {otherProjects.map((project, idx) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.4, delay: 0.6 + idx * 0.1 }}
              className="group p-6 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)]/30 hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <Folder
                  size={28}
                  className="text-[var(--accent-light)]"
                />
                <div className="flex items-center gap-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                    aria-label="GitHub"
                  >
                    <Github size={18} />
                  </a>
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[var(--muted)] hover:text-[var(--foreground)] transition-colors"
                      aria-label="Live"
                    >
                      <ExternalLink size={18} />
                    </a>
                  )}
                </div>
              </div>
              <h4 className="text-lg font-semibold mb-2 group-hover:text-[var(--accent-light)] transition-colors">
                {project.title}
              </h4>
              <p className="text-sm text-[var(--muted)] leading-relaxed mb-4">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tech.map((t) => (
                  <span
                    key={t}
                    className="text-xs font-mono text-[var(--muted)]"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
