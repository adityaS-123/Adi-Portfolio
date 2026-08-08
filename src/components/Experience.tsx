"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Calendar } from "lucide-react";

const experiences = [
  {
    role: "Associate Cloud Engineer",
    company: "AMNEX Infotechnologies Pvt. Ltd.",
    companyUrl: "https://amnex.com",
    duration: "Feb 2026 — Present",
    description: [
      "Administered Linux VM infrastructure on GCP and Azure across 4 production environments, maintaining 24x7 hosting reliability; managed SFTP/SSH hardening with chroot isolation and key-based auth.",
      "Deployed and maintained a Docker-based Grafana + Prometheus observability stack with persistent volumes and SMTP alerting, integrated with GCP Cloud Monitoring; authored Python/Shell scripts automating SLA-tracked uptime reporting across GKE, VMs, and Cloud SQL.",
      "Troubleshot Kubernetes and cloud infrastructure failures on AKS in production — Azure Files CIFS mount errors, NSG misconfigurations, CSI driver failures, PVC degradation — via kubectl debug, dmesg, and storage account audits, restoring availability with zero data loss.",
      "Maintained GitLab CE and Jenkins CI/CD pipelines covering backup verification, mail delivery tracing, and cron-based automation; standardized Ansible inventories across multi-VM environments.",
      "Implemented VPC traffic segmentation, service account scoping, and NSG/firewall rule authoring aligned with GCP and Azure security best practices.",
      "Built a full-stack real-time fleet monitoring platform (FastAPI, PostgreSQL/PostGIS, Docker, React/MapLibre GL) delivering live telemetry for field-deployed devices.",
    ],
    tech: ["GCP", "Azure", "Kubernetes", "Grafana", "Prometheus", "GitLab CI", "Jenkins", "Ansible"],
  },
  {
    role: "Cloud Computing Intern",
    company: "AMNEX Infotechnologies Pvt. Ltd.",
    companyUrl: "https://amnex.com",
    duration: "Jul 2025 — Nov 2025",
    description: [
      "Redesigned and optimized cloud network architectures for internal projects, achieving up to 40% faster packet delivery and improving system responsiveness under load.",
      "Built an automated shell script for cross-server backup validation across 10+ production servers via secure IP-based logins, and a QR-based automation system cutting manual effort by 80% for 500+ users.",
    ],
    tech: ["Cloud Networking", "Bash", "Automation"],
  },
  {
    role: "AWS Freelance Hire",
    company: "CloudStake",
    companyUrl: "https://cloudstake.com",
    duration: "Dec 2024 — Jan 2025",
    description: [
      "Deployed and optimized 3 production-grade web applications on AWS EC2, improving deployment speed by 30% through automation and custom scripts.",
      "Managed backend storage using AWS RDS and MongoDB, ensuring 99.9% uptime and handling datasets of over 500K+ records with high query efficiency.",
    ],
    tech: ["AWS EC2", "AWS RDS", "MongoDB"],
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