import {
  Code2, Server, BrainCircuit, Cloud, Database, Smartphone,
  ShieldCheck, Building2, PenTool, Cpu, RefreshCw, type LucideIcon,
} from "lucide-react";

const map: Record<string, LucideIcon> = {
  Frontend: Code2,
  Backend: Server,
  "AI & Machine Learning": BrainCircuit,
  "Cloud & DevOps": Cloud,
  Databases: Database,
  Mobile: Smartphone,
  Security: ShieldCheck,
  "Enterprise Systems": Building2,
  "Design & UX": PenTool,
  "Emerging Tech": Cpu,
  "Digital Transformation": RefreshCw,
};

export function getCategoryIcon(category: string): LucideIcon {
  return map[category] ?? Code2;
}