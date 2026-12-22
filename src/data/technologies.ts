export interface TechGroup {
  title: string;
  items: { name: string; note: string }[];
}

export const techGroups: TechGroup[] = [
  { title: "Frontend", items: [{ name: "React", note: "UI architecture" }, { name: "TypeScript", note: "Type-safe code" }, { name: "Next.js", note: "SSR & SSG" }, { name: "Tailwind CSS", note: "Design systems" }, { name: "Vite", note: "Build tooling" }] },
  { title: "Backend", items: [{ name: "Node.js", note: "Services & APIs" }, { name: "Python", note: "AI & data" }, { name: "FastAPI", note: "Python APIs" }, { name: "GraphQL", note: "API layer" }] },
  { title: "Mobile", items: [{ name: "React Native", note: "Cross-platform" }, { name: "Flutter", note: "Cross-platform" }] },
  { title: "Cloud", items: [{ name: "AWS", note: "Compute & storage" }, { name: "Azure", note: "Enterprise cloud" }, { name: "GCP", note: "Data & ML" }] },
  { title: "AI & ML", items: [{ name: "PyTorch", note: "Model training" }, { name: "TensorFlow", note: "Model training" }, { name: "OpenAI", note: "LLM APIs" }, { name: "LangChain", note: "Orchestration" }] },
  { title: "Databases", items: [{ name: "PostgreSQL", note: "Relational" }, { name: "MongoDB", note: "Document" }, { name: "Redis", note: "Cache & queues" }] },
  { title: "DevOps", items: [{ name: "Docker", note: "Containers" }, { name: "Kubernetes", note: "Orchestration" }, { name: "GitHub Actions", note: "CI/CD" }, { name: "Terraform", note: "Infrastructure" }] },
  { title: "Design", items: [{ name: "Figma", note: "UI design" }, { name: "Storybook", note: "Component docs" }] },
];