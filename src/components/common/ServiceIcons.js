import { Globe, Smartphone, Code2, Building2, Cloud, Webhook, BrainCircuit, Sparkles, LineChart, MessageSquareCode, Workflow, Server, GitBranch, ShieldCheck, PenTool, ShoppingCart, Boxes, Database, Users, Layers, BarChart3, Blocks, Cpu, Compass, FlaskConical, RefreshCw, } from "lucide-react";
const map = {
    "web-development": Globe,
    "mobile-app-development": Smartphone,
    "custom-software": Code2,
    "enterprise-software": Building2,
    "saas-development": Layers,
    "api-integration": Webhook,
    "ai-development": BrainCircuit,
    "generative-ai": Sparkles,
    "machine-learning": LineChart,
    "rag-chatbot-development": MessageSquareCode,
    "ai-automation": Workflow,
    "cloud-computing": Cloud,
    devops: GitBranch,
    cybersecurity: ShieldCheck,
    "ui-ux-design": PenTool,
    "ecommerce-development": ShoppingCart,
    "erp-solutions": Boxes,
    "crm-solutions": Users,
    "data-analytics": Database,
    "business-intelligence": BarChart3,
    blockchain: Blocks,
    "iot-solutions": Cpu,
    "it-consulting": Compass,
    "software-testing": FlaskConical,
    "digital-transformation": RefreshCw,
    "website-maintenance": Server,
};
export function getServiceIcon(slug) {
    return map[slug] ?? Code2;
}
