import { Github, Linkedin, Mail, Heart } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-[var(--border)]">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo */}
          <a href="#home" className="text-lg font-bold tracking-tight">
            <span className="text-[var(--accent-light)]">&lt;</span>
            AS
            <span className="text-[var(--accent-light)]"> /&gt;</span>
          </a>

          {/* Social links */}
          <div className="flex items-center gap-4">
            {[
              { icon: Github, href: "https://github.com/adityaS-123", label: "GitHub" },
              {
                icon: Linkedin,
                href: "https://linkedin.com/in/aditya-sharma1004",
                label: "LinkedIn",
              },
              {
                icon: Mail,
                href: "mailto:aditya.shrma.1004@gmail.com",
                label: "Email",
              },
            ].map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 text-[var(--muted)] hover:text-[var(--accent-light)] transition-colors duration-200"
                aria-label={label}
              >
                <Icon size={18} />
              </a>
            ))}
          </div>

          {/* Copyright */}
          <p className="text-sm text-[var(--muted)] flex items-center gap-1">
            Built with <Heart size={14} className="text-red-500" /> &copy;{" "}
            {currentYear} Aditya Sharma
          </p>
        </div>
      </div>
    </footer>
  );
}
