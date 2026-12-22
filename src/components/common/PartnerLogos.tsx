import React from "react";

export function AwsLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#232F3E" />
      <text x="16" y="14" textAnchor="middle" fill="#fff" fontSize="8.5" fontWeight="800" fontFamily="Inter,sans-serif">aws</text>
      <path d="M8 21c5 2.6 11 2.6 16-.3" stroke="#FF9900" strokeWidth="2" fill="none" strokeLinecap="round" />
      <path d="M22 19.2l2.5 1.4-2.2 1.9" stroke="#FF9900" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function AzureLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#0078D4" />
      <path d="M17.5 6L8 21.5l5.2 0 2-3.8 6.3-1.2L17.5 6z" fill="#fff" />
      <path d="M19.2 13.2l4.8 8.3H8l6.2-2.7h6.5l-1.5-5.6z" fill="#50E6FF" opacity="0.9" />
    </svg>
  );
}

export function GcpLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#fff" stroke="#E2E8F0" />
      <path d="M16 7l7 4v8l-7 4-7-4v-8l7-4z" fill="#4285F4" opacity="0.15" />
      <circle cx="16" cy="16" r="4.5" fill="#4285F4" />
      <path d="M16 7l4 2.3-4 2.3-4-2.3L16 7z" fill="#EA4335" />
      <path d="M23 11v6l-4 2.3v-4.6L23 11z" fill="#FBBC05" />
      <path d="M9 11l4 2.3v4.6L9 17v-6z" fill="#34A853" />
    </svg>
  );
}

export function OpenAiLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#0F172A" />
      <circle cx="16" cy="16" r="7" fill="none" stroke="#10A37F" strokeWidth="2.2" />
      <circle cx="16" cy="16" r="3" fill="#10A37F" />
      <path d="M16 9v4M23 16h-4M16 23v-4M9 16h4" stroke="#10A37F" strokeWidth="1.6" />
    </svg>
  );
}

export function DockerLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#2496ED" />
      <rect x="8" y="14" width="4" height="4" fill="#fff" />
      <rect x="13" y="14" width="4" height="4" fill="#fff" />
      <rect x="18" y="14" width="4" height="4" fill="#fff" />
      <rect x="13" y="9" width="4" height="4" fill="#fff" />
      <rect x="18" y="9" width="4" height="4" fill="#fff" />
      <path d="M6 20c0 3 2.5 5 6.5 5h6c3.5 0 6-2 6.5-5H6z" fill="#fff" />
    </svg>
  );
}

export function KubernetesLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#326CE5" />
      <polygon points="16,6 25,11 25,21 16,26 7,21 7,11" fill="#fff" opacity="0.2" />
      <circle cx="16" cy="16" r="4" fill="#fff" />
      <path d="M16 8v5M16 19v5M8.5 12l4.2 2.3M19.3 17.7L23.5 20M23.5 12l-4.2 2.3M12.7 17.7L8.5 20" stroke="#fff" strokeWidth="1.4" />
    </svg>
  );
}

export function StripeLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#635BFF" />
      <text x="16" y="21" textAnchor="middle" fill="#fff" fontSize="15" fontWeight="800" fontFamily="Inter,sans-serif">S</text>
    </svg>
  );
}

export function SalesforceLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#00A1E0" />
      <path d="M10 19.5c0-2 1.6-3.6 3.6-3.6.4-1.8 2-3.1 3.9-3.1 1.8 0 3.3 1 3.9 2.6 1.5.2 2.6 1.5 2.6 3 0 1.7-1.4 3.1-3.1 3.1H12c-1.1 0-2-.9-2-2z" fill="#fff" />
    </svg>
  );
}

export function CloudflareLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#F38020" />
      <path d="M9 19h14c1.2 0 2-.8 2-1.9 0-1-.8-1.8-1.9-1.9-.3-2.2-2.2-3.9-4.5-3.9-2 0-3.7 1.2-4.3 3-1.6.1-2.9 1.3-2.9 2.8 0 .5.2.9.5 1.2.3.5.7.7 1.1.7z" fill="#fff" />
    </svg>
  );
}

export function VercelLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#000" />
      <polygon points="16,8 25,23 7,23" fill="#fff" />
    </svg>
  );
}

export function PostgresLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#336791" />
      <ellipse cx="16" cy="11" rx="8" ry="3.5" fill="#fff" opacity="0.9" />
      <path d="M8 11v10c0 2 3.6 3.5 8 3.5s8-1.5 8-3.5V11" fill="#fff" opacity="0.55" />
    </svg>
  );
}

export function MongoLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#13AA52" />
      <path d="M16 6c-4 4.5-6 8.2-6 12.2 0 3 2.2 5.4 5.2 6.2L16 27l.8-2.6c3-.8 5.2-3.2 5.2-6.2 0-4-2-7.7-6-12.2z" fill="#fff" />
    </svg>
  );
}

export function TwilioLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#F22F46" />
      <circle cx="12" cy="12" r="2.3" fill="#fff" />
      <circle cx="20" cy="12" r="2.3" fill="#fff" />
      <circle cx="12" cy="20" r="2.3" fill="#fff" />
      <circle cx="20" cy="20" r="2.3" fill="#fff" />
      <circle cx="16" cy="16" r="11" fill="none" stroke="#fff" strokeWidth="1.7" />
    </svg>
  );
}

export function GithubLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#181717" />
      <path
        d="M16 6C10.5 6 6 10.5 6 16c0 4.4 2.8 8.1 6.8 9.4.5.1.7-.2.7-.5v-1.8c-2.8.6-3.4-1.3-3.4-1.3-.4-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 015.2 0c2-1.3 2.8-1 2.8-1 .5 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.4 4.7-4.6 5 .4.3.7 1 .7 1.9V25c0 .3.2.6.7.5A10 10 0 0026 16c0-5.5-4.5-10-10-10z"
        fill="#fff"
      />
    </svg>
  );
}

export function FigmaLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#1E1E1E" />
      <path d="M12 7h4v6h-4a3 3 0 010-6z" fill="#F24E1E" />
      <path d="M16 7h4a3 3 0 010 6h-4V7z" fill="#FF7262" />
      <path d="M16 13h4a3 3 0 010 6h-4v-6z" fill="#1ABCFE" />
      <path d="M12 13h4v6h-4a3 3 0 010-6z" fill="#A259FF" />
      <path d="M12 19h4v3a3 3 0 11-4-3z" fill="#0ACF83" />
    </svg>
  );
}

export function SlackLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#4A154B" />
      <circle cx="12" cy="12" r="2.4" fill="#36C5F0" />
      <circle cx="20" cy="12" r="2.4" fill="#2EB67D" />
      <circle cx="12" cy="20" r="2.4" fill="#ECB22E" />
      <circle cx="20" cy="20" r="2.4" fill="#E01E5A" />
    </svg>
  );
}

export function ReactLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="-11.5 -10.23174 23 20.46348" className={className} aria-hidden="true">
      <circle cx="0" cy="0" r="2.05" fill="#61DAFB" />
      <g stroke="#61DAFB" strokeWidth="1" fill="none">
        <ellipse rx="11" ry="4.2" />
        <ellipse rx="11" ry="4.2" transform="rotate(60)" />
        <ellipse rx="11" ry="4.2" transform="rotate(120)" />
      </g>
    </svg>
  );
}

export function TypeScriptLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#3178C6" />
      <text x="17" y="22" textAnchor="middle" fill="#fff" fontSize="14" fontWeight="800" fontFamily="Inter,sans-serif">TS</text>
    </svg>
  );
}

export function NodeLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#339933" />
      <path d="M16 7l8 4.5v9L16 25l-8-4.5v-9L16 7z" fill="#fff" opacity="0.22" />
      <text x="16" y="20.5" textAnchor="middle" fill="#fff" fontSize="11" fontWeight="800" fontFamily="Inter,sans-serif">JS</text>
    </svg>
  );
}

export function PythonLogo({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <rect width="32" height="32" rx="7" fill="#3776AB" />
      <path d="M15.8 7c-3.8 0-3.6 1.7-3.6 1.7V10h3.7v.6h-5.2S7 10.2 7 14.2s3.4 3.8 3.4 3.8h1.5v-2s-.1-2.6 2.6-2.6h3.7s2.4 0 2.4-2.3V8.8S20.9 7 15.8 7z" fill="#FFD343" />
      <path d="M16.2 25c3.8 0 3.6-1.7 3.6-1.7V22h-3.7v-.6h5.2s3.7.5 3.7-3.5-3.4-3.8-3.4-3.8h-1.5v2s.1 2.6-2.6 2.6h-3.7s-2.4 0-2.4 2.3v2.2S11.1 25 16.2 25z" fill="#fff" />
    </svg>
  );
}

export interface PartnerLogoItem {
  name: string;
  category: string;
  badge: string;
  logo: React.ReactNode;
}

export const partnerLogos: PartnerLogoItem[] = [
  { name: "Amazon Web Services", category: "Cloud Infrastructure", badge: "Cloud Partner", logo: <AwsLogo /> },
  { name: "Microsoft Azure", category: "Enterprise Cloud", badge: "Cloud Ecosystem", logo: <AzureLogo /> },
  { name: "Google Cloud", category: "Data & AI Cloud", badge: "Cloud Ecosystem", logo: <GcpLogo /> },
  { name: "OpenAI", category: "LLM & RAG APIs", badge: "AI Integration", logo: <OpenAiLogo /> },
  { name: "Docker", category: "Containerization", badge: "DevOps Standard", logo: <DockerLogo /> },
  { name: "Kubernetes", category: "Orchestration", badge: "Cloud Native", logo: <KubernetesLogo /> },
  { name: "Stripe", category: "Payments & Billing", badge: "Verified Integration", logo: <StripeLogo /> },
  { name: "Salesforce", category: "CRM Platform", badge: "Enterprise Integration", logo: <SalesforceLogo /> },
  { name: "Cloudflare", category: "Edge & Security", badge: "Security & CDN", logo: <CloudflareLogo /> },
  { name: "Vercel", category: "Frontend Cloud", badge: "Deployment Partner", logo: <VercelLogo /> },
  { name: "PostgreSQL", category: "Relational Database", badge: "Core Stack", logo: <PostgresLogo /> },
  { name: "MongoDB", category: "Document Database", badge: "Core Stack", logo: <MongoLogo /> },
  { name: "Twilio", category: "SMS & Communication", badge: "Notifications", logo: <TwilioLogo /> },
  { name: "GitHub", category: "CI/CD & Source", badge: "DevOps Ecosystem", logo: <GithubLogo /> },
  { name: "Figma", category: "UI/UX Design", badge: "Design System", logo: <FigmaLogo /> },
  { name: "Slack", category: "Team Collaboration", badge: "Workflow Integration", logo: <SlackLogo /> },
];

export const coreTechLogos: PartnerLogoItem[] = [
  { name: "React", category: "Frontend", badge: "Core", logo: <ReactLogo /> },
  { name: "TypeScript", category: "Language", badge: "Core", logo: <TypeScriptLogo /> },
  { name: "Node.js", category: "Backend", badge: "Core", logo: <NodeLogo /> },
  { name: "Python", category: "AI & Data", badge: "Core", logo: <PythonLogo /> },
  { name: "AWS", category: "Cloud", badge: "Partner", logo: <AwsLogo /> },
  { name: "Docker", category: "Containers", badge: "DevOps", logo: <DockerLogo /> },
  { name: "Kubernetes", category: "Orchestration", badge: "Scale", logo: <KubernetesLogo /> },
  { name: "PostgreSQL", category: "Database", badge: "Core", logo: <PostgresLogo /> },
];