import {
  Code,
  Zap,
  Palette,
  Database,
  Globe,
  Shield,
  Rocket,
} from "lucide-react";
import { ExpandingCards, CardItem } from "@/components/ui/expanding-cards";

const presentationTopics: CardItem[] = [
  {
    id: "ai-governance",
    title: "AI Governance (NIST AI RMF & EU AI Act)",
    description:
      "Operationalize AI risk across the lifecycle—map, measure, manage, and govern with transparent controls, documentation, and model oversight.",
    imgSrc: "",
    icon: <Shield size={24} />,
    linkHref: "/resources#ai-governance",
    gradientClass: "from-sky-500 to-cyan-600",
  },
  {
    id: "iso-nist",
    title: "ISO 27001 & NIST CSF Alignment",
    description:
      "Design an ISMS, map controls to NIST CSF categories, and streamline certifications with automated evidence and continuous monitoring.",
    imgSrc: "",
    icon: <Code size={24} />,
    linkHref: "/resources#iso-nist",
    gradientClass: "from-emerald-500 to-teal-600",
  },
  {
    id: "hipaa-hitrust",
    title: "HIPAA & HITRUST for Healthcare",
    description:
      "Protect PHI with administrative, technical, and physical safeguards; map HITRUST controls and automate attestations across cloud workloads.",
    imgSrc: "",
    icon: <Shield size={24} />,
    linkHref: "/resources#hipaa-hitrust",
    gradientClass: "from-rose-500 to-fuchsia-600",
  },
  {
    id: "tprm-automation",
    title: "Vendor Risk (TPRM) Automation",
    description:
      "Automate third-party due diligence using external ratings, tiering, and remediation workflows integrated with your GRC platform.",
    imgSrc: "",
    icon: <Globe size={24} />,
    linkHref: "/resources#tprm",
    gradientClass: "from-amber-500 to-orange-600",
  },
  {
    id: "soc2-ccm",
    title: "SOC 2 & Continuous Controls Monitoring",
    description:
      "Map Trust Services Criteria to cloud-native checks, wire evidence collection, and drive down exceptions with real-time dashboards.",
    imgSrc: "",
    icon: <Database size={24} />,
    linkHref: "/resources#soc2",
    gradientClass: "from-indigo-600 to-blue-600",
  },
  {
    id: "zero-trust",
    title: "Zero Trust Architecture",
    description:
      "Identity-first segmentation, strong auth, and continuous verification across users, devices, and services—aligned to NIST SP 800-207.",
    imgSrc: "",
    icon: <Rocket size={24} />,
    linkHref: "/resources#zero-trust",
    gradientClass: "from-slate-700 to-gray-900",
  },
  {
    id: "fair-quant",
    title: "FAIR Risk Quantification",
    description:
      "Express cyber risk in financial terms; model frequency and magnitude to inform budget, prioritization, and control selection.",
    imgSrc: "",
    icon: <Zap size={24} />,
    linkHref: "/resources#fair",
    gradientClass: "from-violet-600 to-purple-700",
  },
];

export default function ExpandingCardsDemo() {
  return (
    <div className="flex w-full flex-col items-center justify-center space-y-8 bg-background p-4 md:p-8">
      <ExpandingCards items={presentationTopics} defaultActiveIndex={0} />
    </div>
  );
}
