"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, Calendar } from "lucide-react";

const experiences = [
  {
    role: "Cloud Computing Intern",
    company: "AMNEX Infotechnologies Pvt. Ltd.",
    companyUrl: "https://amnex.com",
    duration: "On-site",
    description: [
      "Engineered and deployed a digital mess coupon automation system, cutting manual effort by 80% and streamlining meal access for 500+ employees via QR-based coupon scanning.",
      "Redesigned and optimized cloud network architectures for internal projects, achieving up to 40% faster packet delivery and improving system responsiveness under load.",
      "Developed an automated shell script for cross-server backup validation, verifying file presence, size, and timestamps across 10+ production servers via secure IP-based logins.",
    ],
    tech: ["Cloud Computing", "Shell Scripting", "QR Systems", "Networking"],
  },
  {
    role: "AWS Freelance Hire",
    company: "CloudStake",
    companyUrl: "https://cloudstake.com",
    duration: "Remote",
    description: [
      "Deployed and optimized 3 production-grade web applications on AWS EC2, improving deployment speed by 30% through automation and custom scripts.",
      "Managed backend storage using AWS RDS and MongoDB, ensuring 99.9% uptime and handling datasets of over 500K+ records with high query efficiency.",
    ],
    tech: ["AWS EC2", "RDS", "MongoDB", "Automation", "DevOps"],
  },
  {
    role: "Hackathon Winner — IBF DAppathon",
    company: "IBF DAppathon",
    companyUrl: "#",
    duration: "1st Place",
    description: [
      "Won 1st place for building a cloud-based special NFT collection/drop on the APTOS chain.",
      "Competed against multiple teams and delivered a fully functional blockchain project.",
    ],
    tech: ["Blockchain", "APTOS", "NFT", "Cloud"],
  },
  {
    role: "Hackathon Finalist — Rajasthan Police Hackathon 1.0",
    company: "Rajasthan Police",
    companyUrl: "#",
    duration: "Finalist / 1600 Teams",
    description: [
      "Built a blockchain-based decentralized crime reporting DApp.",
      "Reached the finals among 1600 competing teams with an innovative approach to transparent crime reporting.",
    ],
    tech: ["Blockchain", "React.js", "Solidity", "DApp"],
  },
];

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="experience" className="py-32 relative">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/3 right-0 w-72 h-72 rounded-full bg-purple-600/5 blur-[100px]" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
        >
          <div className="flex items-center gap-4 mb-4">
            <h2 className="text-3xl sm:text-4xl font-bold">Experience</h2>
            <div className="flex-1 h-px bg-[var(--border)]" />
          </div>
          <p className="text-[var(--accent-light)] text-sm font-mono mb-12">
            04. &mdash; Where I&apos;ve Worked
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-[19px] top-2 bottom-2 w-px bg-[var(--border)] hidden md:block" />

          <div className="space-y-12">
            {experiences.map((exp, idx) => (
              <motion.div
                key={exp.role}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.2 + idx * 0.15 }}
                className="relative md:pl-16"
              >
                {/* Timeline dot */}
                <div className="absolute left-[11px] top-2 w-[17px] h-[17px] rounded-full border-2 border-[var(--accent)] bg-[var(--background)] hidden md:block" />

                <div className="p-6 sm:p-8 rounded-2xl bg-[var(--card)] border border-[var(--border)] hover:border-[var(--accent)]/20 transition-colors duration-300">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
                    <div>
                      <h3 className="text-xl font-bold">
                        {exp.role}{" "}
                        <span className="text-[var(--accent-light)]">
                          @{" "}
                          <a
                            href={exp.companyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:underline"
                          >
                            {exp.company}
                          </a>
                        </span>
                      </h3>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[var(--muted)] shrink-0">
                      <Calendar size={14} />
                      {exp.duration}
                    </div>
                  </div>

                  <ul className="space-y-3 mb-4">
                    {exp.description.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-3 text-[var(--muted)] text-sm leading-relaxed"
                      >
                        <span className="text-[var(--accent-light)] mt-1 shrink-0">
                          ▹
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2">
                    {exp.tech.map((t) => (
                      <span
                        key={t}
                        className="px-3 py-1 rounded-full text-xs font-mono bg-[var(--accent)]/10 text-[var(--accent-light)]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
