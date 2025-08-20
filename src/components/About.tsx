"use client";
import { Paragraph } from "@/components/Paragraph";
import RBLanyard from "@/components/RBLanyard";

export default function About() {
  return (
    <div>
      <RBLanyard
        name="Tope Adekeye"
        title="GRC Analyst • AI Governance"
        avatar="/images/joshua.png"
        tags={["GRC", "AI Governance", "Cloud Security"]}
        linkHref="/resume"
        className="my-10"
      />

      <div className="max-w-4xl">
        <Paragraph className="mt-4">
          I’m <strong>Tope Adekeye</strong> — a Governance, Risk &amp; Compliance (GRC) Analyst and{" "}
          <strong>AI Governance Specialist</strong> focused on building secure, ethical, and compliant
          cloud ecosystems that enable innovation without compromising trust.
        </Paragraph>

        <Paragraph className="mt-4">
          Over the last <strong>8+ years</strong>, I’ve led programs across healthcare, finance, government,
          and AI-driven startups, aligning security and privacy with frameworks like{" "}
          <strong>NIST CSF</strong>, <strong>ISO&nbsp;27001</strong>, <strong>HIPAA/HITRUST</strong>, and
          emerging AI regulations (<strong>NIST AI RMF</strong>, <strong>EU AI Act</strong>).
          My work has delivered a <strong>40% reduction</strong> in audit findings, a{" "}
          <strong>35% decrease</strong> in vendor-related risks, and up to{" "}
          <strong>70% faster</strong> evidence collection through automation.
        </Paragraph>

        <Paragraph className="mt-4">
          I love translating complex risk into clear, executive-ready insights and partnering with data,
          engineering, and legal teams to operationalize controls. Recent projects include an{" "}
          <strong>AI Model Trust Dashboard</strong> (MLflow&nbsp;+&nbsp;SHAP&nbsp;+&nbsp;ServiceNow),
          a <strong>serverless vendor risk engine</strong> (SecurityScorecard&nbsp;+&nbsp;AWS Lambda),
          and a <strong>unified compliance evidence bot</strong> across AWS/Azure/Splunk/AuditBoard.
        </Paragraph>

        <Paragraph className="mt-4">
          When I’m not mapping controls or tuning detections, I’m building repeatable playbooks,
          harmonizing policies, and mentoring teams on practical GRC and responsible AI practices.
          If you’re scaling security, privacy, or AI governance, I’m always up for a good challenge.
        </Paragraph>
      </div>
    </div>
  );
}
