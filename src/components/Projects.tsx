"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ExternalLink, Github, Folder } from "lucide-react";

const featuredProjects = [
  {
    title: "Project Spark",
    description:
      "Built a Google Gemini-powered AI agent enabling hyper-personalized, voice-first shopping experiences. Integrated a voice interface via Web Speech API with a Next.js frontend. Deployed a headless Node.js/Express backend on AWS with DynamoDB for conversation context memory, achieving 99.9% uptime under load tests. Implemented proactive notifications via WhatsApp and email, improving re-engagement by 25%.",
    tech: ["Next.js", "Node.js / Express", "AWS", "DynamoDB", "Gemini API"],
    github: "https://github.com/adityaS-123",
    live: "#",
    image: "/project-1.png",
  },
  {
    title: "AWS Lex Hotel Booking Chatbot",
    description:
      "Designed a hotel booking chatbot using AWS Lex and Lambda, handling over 100+ queries/day in testing. Reduced booking process time by 40%, increasing user task completion rate to 90%. Implemented real-time monitoring with AWS CloudWatch, reducing error rates by 30%.",
    tech: ["AWS Lex", "Lambda", "CloudWatch", "React.js"],
    github: "https://github.com/adityaS-123",
    live: "#",
    image: "/project-2.png",
  },
  {
    title: "Decentralized Voting System",
    description:
      "Built a decentralized voting system processing 500+ test votes with zero duplication across multiple events. Increased polling transparency by 100% through immutable blockchain records. Improved vote counting speed by 70% compared to traditional digital polling systems.",
    tech: ["React.js", "MOVE", "AWS EC2", "AWS S3", "Lambda"],
    github: "https://github.com/adityaS-123",
    live: "#",
    image: "/project-3.png",
  },
];

const otherProjects: Array<{
  title: string;
  description: string;
  tech: string[];
  github: string;
  live?: string;
}> = [
  {
    title: "NFT Collection on APTOS",
    description: "Cloud-based special NFT collection/drop on the APTOS chain. Won 1st place at IBF DAppathon hackathon.",
    tech: ["Blockchain", "APTOS", "Cloud"],
    github: "https://github.com/adityaS-123",
  },
  {
    title: "Crime Reporting DApp",
    description: "Blockchain-based decentralized crime reporting DApp. Finalist among 1600 teams at Rajasthan Police Hackathon 1.0.",
    tech: ["Blockchain", "React.js", "Solidity"],
    github: "https://github.com/adityaS-123",
  },
  {
    title: "Mess Coupon Automation System",
    description: "Digital mess coupon system cutting manual effort by 80%. QR-based coupon scanning for 500+ employees with centralized admin controls.",
    tech: ["Cloud", "QR Systems", "Node.js"],
    github: "https://github.com/adityaS-123",
  },
  {
    title: "Cross-Server Backup Validator",
    description: "Automated shell script for cross-server backup validation across 10+ production servers via secure IP-based logins.",
    tech: ["Shell Scripting", "Linux", "AWS"],
    github: "https://github.com/adityaS-123",
  },
  {
    title: "Cloud Network Optimizer",
    description: "Redesigned cloud network architectures for internal projects, achieving up to 40% faster packet delivery.",
    tech: ["AWS", "Networking", "DevOps"],
    github: "https://github.com/adityaS-123",
  },
  {
    title: "Production Web Apps on EC2",
    description: "Deployed and optimized 3 production-grade web applications on AWS EC2, improving deployment speed by 30%.",
    tech: ["AWS EC2", "RDS", "MongoDB"],
    github: "https://github.com/adityaS-123",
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
