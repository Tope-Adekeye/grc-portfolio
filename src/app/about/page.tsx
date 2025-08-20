import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Metadata } from "next";
import About from "@/components/About";

export const metadata: Metadata = {
  title: "About | Tope Adekeye",
  description:
    "Tope Adekeye is a GRC Analyst & AI Governance Specialist with 8+ years leading cybersecurity, privacy, and responsible-AI programs across healthcare, finance, government, and AI startups — aligned to NIST CSF, ISO 27001, HIPAA/HITRUST, NIST AI RMF, and the EU AI Act.",
};

export default function AboutPage() {
  return (
    <Container>
      <span className="text-4xl">💬</span>
      <Heading className="font-black">About Me</Heading>
      <About />
    </Container>
  );
}
