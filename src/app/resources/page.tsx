import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Metadata } from "next";
import GalleryHoverCarousel from "@/components/ui/gallery-hover-carousel";

export const metadata: Metadata = {
  title: "Resources | Tope Adekeye",
  description:
    "Curated GRC, AI governance, and cybersecurity resources—frameworks, playbooks, and practical guides aligned to NIST CSF, ISO 27001, HIPAA/HITRUST, SOC 2, and NIST AI RMF.",
};

export default function Resources() {
  return (
    <Container>
      <span className="text-4xl">📚</span>
      <Heading className="font-black mb-2">Resources</Heading>
      <Paragraph className="mb-10 max-w-xl">
        Discover a curated collection of <Highlight>GRC</Highlight>,{" "}
        <Highlight>AI governance</Highlight>, and{" "}
        <Highlight>cloud security</Highlight> resources I use in practice—frameworks,
        control mappings, and actionable guides for audits, risk, and compliance.
      </Paragraph>

      <GalleryHoverCarousel />
    </Container>
  );
}
