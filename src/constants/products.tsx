import sidefolioAceternity from "public/images/sidefolio-aceternity-2.png";
import sidefolioAceternity2 from "public/images/sidefolio-aceternity-2.png";
import sidefolioAlgochurn from "public/images/sidefolio-algochurn.png";
import sidefolioAlgochurn2 from "public/images/sidefolio-algochurn.png";
import sidefolioMoonbeam from "public/images/sidefolio-moonbeam.png";
import sidefolioMoonbeam2 from "public/images/sidefolio-moonbeam-2.png";
import sidefolioTailwindMasterKit from "public/images/sidefolio-tailwindmasterkit.png";
import sidefolioTailwindMasterKit2 from "public/images/sidefolio-tailwindmasterkit-2.png";

export const products = [
  {
    href: "#",
    title: "AI Model Trust Dashboard",
    description:
      "Real-time risk dashboard streaming MLflow metrics, SHAP plots & bias/drift alerts into ServiceNow — cutting model-validation effort by 50%.",
    thumbnail: sidefolioAceternity,
    images: [sidefolioAceternity, sidefolioAceternity2],
    stack: ["Python", "MLflow", "ServiceNow"],
    slug: "ai-model-trust-dashboard",
    content: (
      <div>
        <p>
          I designed and implemented a comprehensive AI governance dashboard
          that continuously ingests model metadata from MLflow, calculates
          explainability scores using SHAP, and monitors drift/fairness over
          time. The dashboard syncs directly into ServiceNow GRC, enabling risk
          owners, data scientists, and compliance teams to receive automated
          alerts when model performance deteriorates or ethical thresholds are
          breached.
        </p>
        <p>
          The solution dramatically reduced reliance on manual spreadsheet-based
          validation, accelerated incident response, and served as the primary
          evidence source for internal AI Ethics reviews — lifting regulatory
          transparency scores by 40% and shrinking review time from 3 days to 3
          hours.
        </p>
      </div>
    ),
  },
  {
    href: "#",
    title: "Automated Vendor Risk Scoring Engine",
    description:
      "Serverless AWS Lambda pipeline pulling SecurityScorecard API feeds to auto-score vendors daily — boosting prioritization accuracy 30%.",
    thumbnail: sidefolioAlgochurn,
    images: [sidefolioAlgochurn, sidefolioAlgochurn2],
    stack: ["AWS", "Python", "SecurityScorecard"],
    slug: "vendor-risk-scoring-engine",
    content: (
      <div>
        <p>
          Developed a serverless vendor-risk engine using AWS Lambda,
          DynamoDB, and the SecurityScorecard API to automate daily retrieval
          of partner security ratings (network hygiene, DNS posture, data leak
          exposure, etc.). The pipeline calculates a composite vendor-risk
          score mapped to NIST SP 800-30 likelihood/impact factors and pushes
          the results to the enterprise risk register.
        </p>
        <p>
          This eliminated manual risk triaging and reduced escalation delays by
          25%. Procurement, legal, and security teams now receive automated
          alerts on high-risk vendors and can take immediate remediation
          actions — helping reduce the vendor-related incident surface by 35%.
        </p>
      </div>
    ),
  },
  {
    href: "#",
    title: "Unified Compliance Evidence Bot",
    description:
      "RPA + API integrations across AWS, Azure, Splunk & AuditBoard to auto-collect compliance evidence — accelerating audits by 70%.",
    thumbnail: sidefolioMoonbeam,
    images: [sidefolioMoonbeam, sidefolioMoonbeam2],
    stack: ["Python", "AWS", "AuditBoard"],
    slug: "unified-compliance-bot",
    content: (
      <div>
        <p>
          Built an intelligent compliance bot that orchestrates RPA workflows
          and API integrations across AWS, Azure, Splunk, Microsoft Defender and
          AuditBoard to auto-collect audit evidence such as access logs,
          configuration snapshots, and control-implementation screenshots. The
          bot tags and archives evidence against ISO27001, SOC 2, and HIPAA
          control IDs and automatically populates compliance workpapers.
        </p>
        <p>
          This eliminated 80% of manual evidence collection tasks, shortened
          AuditBoard readiness prep from several weeks to days, and enabled a
          “continuous monitoring” posture. The initiative improved audit
          readiness scores by 40% and delivered a clean SOC 2 Type II with zero
          exceptions.
        </p>
      </div>
    ),
  },
  {
    href: "#",
    title: "Zero Trust Security Architecture Rollout",
    description:
      "Led design & rollout of Zero Trust architecture across 200+ cloud workloads, reducing misconfigurations by 45%.",
    thumbnail: sidefolioTailwindMasterKit,
    images: [sidefolioTailwindMasterKit, sidefolioTailwindMasterKit2],
    stack: ["AWS", "Azure", "Okta"],
    slug: "zero-trust-center-excellence",
    content: (
      <div>
        <p>
          Established a Zero Trust Center of Excellence and led a cross-functional
          team to deploy identity-centric controls across AWS, Azure, and
          multi-SaaS environments. The program included micro-segmentation,
          hardened bastions (Okta + Guacamole), RBAC policies, conditional
          access rules, and continuous monitoring pipelines in GuardDuty,
          Security Hub, and Azure Defender.
        </p>
        <p>
          The rollout reduced cloud misconfiguration rates by 45%, enabled
          real-time alerting on privilege escalation attempts, and elevated the
          organization’s cyber-maturity from CIS Control Tier 2 to Tier 3,
          achieving Zero Trust implementation milestones six months ahead of
          schedule.
        </p>
      </div>
    ),
  },
];
