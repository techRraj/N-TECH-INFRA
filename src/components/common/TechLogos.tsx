import React from "react";

export function ReactLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} aria-hidden="true">
      <circle cx="0" cy="0" r="2.05" fill="#61dafb" />
      <g stroke="#61dafb" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function TypeScriptLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path
        d="M18.5 16.5c-.3-.5-.9-.9-1.7-1.1-.6-.2-1-.4-1.1-.5-.2-.2-.2-.5 0-.7.3-.3.9-.2 1.3 0 .3.2.4.5.4.8h2c0-.8-.3-1.4-.9-1.8-.6-.4-1.5-.6-2.4-.6-1 0-1.8.2-2.4.7-.6.5-.9 1.1-.9 1.9 0 .9.5 1.5 1.7 1.9.6.2 1.1.4 1.3.6.3.2.3.6.1.8-.3.3-1 .4-1.6.1-.4-.2-.6-.5-.6-1h-2c0 .9.3 1.6.9 2 .7.5 1.6.7 2.7.7 1.1 0 2-.2 2.7-.7.6-.5.9-1.2.9-2.1 0-.9-.5-1.5-1.4-1.9zM14 12.5h-5v1.7h1.6V19h1.8v-4.8H14v-1.7z"
        fill="#fff"
      />
    </svg>
  );
}

export function NodeLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M12 1.5L2.5 7v10L12 22.5 21.5 17V7L12 1.5z"
        fill="#539E43"
      />
      <path
        d="M11.8 4.5l-6.4 3.6v7.8l6.4 3.6 6.4-3.6V8.1l-6.4-3.6zm0 2.2l4.4 2.5v5.6l-4.4 2.5-4.4-2.5V9.2l4.4-2.5z"
        fill="#fff"
        fillOpacity="0.9"
      />
    </svg>
  );
}

export function PythonLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M11.9 2c-4.7 0-4.4 2-4.4 2v2.1h4.5v.7H5.7S2 6.4 2 11.2c0 4.8 3.2 4.6 3.2 4.6h1.9v-2.2s-.1-3.2 3.2-3.2h4.5s3-.1 3-2.9V4.9S18.3 2 11.9 2zm-2.3 1.4a.8.8 0 110 1.6.8.8 0 010-1.6z"
        fill="#3776AB"
      />
      <path
        d="M12.1 22c4.7 0 4.4-2 4.4-2v-2.1h-4.5v-.7h6.3S22 17.6 22 12.8c0-4.8-3.2-4.6-3.2-4.6h-1.9v2.2s.1 3.2-3.2 3.2H9.2s-3 .1-3 2.9v4.6S5.7 22 12.1 22zm2.3-1.4a.8.8 0 110-1.6.8.8 0 010 1.6z"
        fill="#FFD343"
      />
    </svg>
  );
}

export function AwsLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M6.5 9.5L3 11l3.5 1.5v-3z" fill="#FF9900" />
      <path
        d="M4.5 15.5c4.5 2.2 11.5 2.2 16-.5"
        stroke="#FF9900"
        strokeWidth="1.8"
        fill="none"
        strokeLinecap="round"
      />
      <path d="M18.5 13l2.5 2-2.7 1.5" stroke="#FF9900" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="6.5" y="9" fill="currentColor" fontSize="6.8" fontWeight="700" fontFamily="Inter, sans-serif">
        AWS
      </text>
    </svg>
  );
}

export function DockerLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        d="M13.5 6.5h2v2h-2v-2zm0 2.5h2v2h-2V9zm-2.5 0h2v2h-2V9zm0-2.5h2v2h-2V6.5zm-2.5 2.5h2v2H8.5V9zm-2.5 0h2v2h-2V9zm10 0h2v2h-2V9zm-2.5 2.5h2v2h-2v-2zm-2.5 0h2v2h-2v-2zm-2.5 0h2v2H8.5v-2zM3 12.5h18c0 4-2.5 7-7 7H8c-3.2 0-5-2.2-5-7z"
        fill="#2496ED"
      />
    </svg>
  );
}

export function KubernetesLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <polygon points="12,2 20.6,7 20.6,17 12,22 3.4,17 3.4,7" fill="#326CE5" />
      <circle cx="12" cy="12" r="3.2" fill="#fff" />
      <path d="M12 5v4M12 15v4M5.8 8.5l3.4 2M14.8 13.5l3.4 2M18.2 8.5l-3.4 2M9.2 13.5l-3.4 2" stroke="#fff" strokeWidth="1.1" />
    </svg>
  );
}

export function PostgresLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <ellipse cx="12" cy="6" rx="7" ry="3" fill="#336791" />
      <path d="M5 6v12c0 1.7 3.1 3 7 3s7-1.3 7-3V6" fill="#336791" opacity="0.85" />
      <ellipse cx="12" cy="11" rx="5.5" ry="2.2" fill="#fff" opacity="0.2" />
    </svg>
  );
}

export function FigmaLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path d="M8.5 2h3.5v6.5H8.5a3.25 3.25 0 010-6.5z" fill="#F24E1E" />
      <path d="M12 2h3.5a3.25 3.25 0 010 6.5H12V2z" fill="#FF7262" />
      <path d="M12 8.5h3.5a3.25 3.25 0 010 6.5H12V8.5z" fill="#1ABCFE" />
      <path d="M8.5 8.5H12V15H8.5a3.25 3.25 0 010-6.5z" fill="#A259FF" />
      <path d="M8.5 15H12v3.25A3.25 3.25 0 118.5 15z" fill="#0ACF83" />
    </svg>
  );
}

export function GithubLogo({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M12 .5C5.7.5.5 5.7.5 12a11.5 11.5 0 007.9 10.9c.6.1.8-.3.8-.6v-2c-3.2.7-3.9-1.5-3.9-1.5-.5-1.3-1.3-1.7-1.3-1.7-1-.7.1-.7.1-.7 1.2.1 1.8 1.2 1.8 1.2 1 1.8 2.7 1.3 3.4 1 .1-.8.4-1.3.7-1.6-2.6-.3-5.3-1.3-5.3-5.8 0-1.3.5-2.3 1.2-3.1-.1-.3-.5-1.5.1-3.1 0 0 1-.3 3.3 1.2a11.3 11.3 0 016 0C17.6 4.7 18.6 5 18.6 5c.6 1.6.2 2.8.1 3.1.8.8 1.2 1.8 1.2 3.1 0 4.5-2.7 5.5-5.3 5.8.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A11.5 11.5 0 0023.5 12C23.5 5.7 18.3.5 12 .5z" />
    </svg>
  );
}

export interface TechLogoItem {
  name: string;
  category: string;
  logo: React.ReactNode;
}

export const trustTechLogos: TechLogoItem[] = [
  { name: "React", category: "Frontend", logo: <ReactLogo /> },
  { name: "TypeScript", category: "Language", logo: <TypeScriptLogo /> },
  { name: "Node.js", category: "Backend", logo: <NodeLogo /> },
  { name: "Python", category: "AI & Data", logo: <PythonLogo /> },
  { name: "AWS", category: "Cloud", logo: <AwsLogo /> },
  { name: "Docker", category: "Containers", logo: <DockerLogo /> },
  { name: "Kubernetes", category: "Orchestration", logo: <KubernetesLogo /> },
  { name: "PostgreSQL", category: "Database", logo: <PostgresLogo /> },
  { name: "Figma", category: "Design", logo: <FigmaLogo /> },
  { name: "GitHub", category: "DevOps", logo: <GithubLogo /> },
];

export function TechTrustStrip() {
  return (
    <div className="border-y border-[color:var(--line)] bg-surface/70 py-8 backdrop-blur-sm">
      <div className="shell">
        <p className="text-center font-mono text-[11px] uppercase tracking-[0.2em] text-ink/55 dark:text-slate-400">
          Built on production-grade technology ecosystems & engineering standards
        </p>
        <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
          {trustTechLogos.map((item) => (
            <div key={item.name} className="logo-pill">
              {item.logo}
              <div className="text-left leading-tight">
                <span className="block text-sm font-semibold">{item.name}</span>
                <span className="block text-[10px] font-mono uppercase tracking-wider text-ink/50 dark:text-slate-400">
                  {item.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}