import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Products } from "@/components/Products";
import { TechStack } from "@/components/TechStack";
import Image from "next/image";

export default function Home() {
  return (
    <Container>
      <span className="text-4xl">👋</span>
      <Heading className="font-black">Hello there! I&apos;m Tope Adekeye</Heading>
      <Paragraph className="max-w-xl mt-4">
        I&apos;m a <Highlight>Governance, Risk &amp; Compliance (GRC) Analyst</Highlight> and{" "}
        <Highlight>AI Governance Specialist</Highlight> who builds secure, ethical systems in the cloud.
      </Paragraph>
      <Paragraph className="max-w-xl mt-4">
        With <Highlight>8+ years of experience</Highlight> delivering cybersecurity and compliance programs
        across healthcare, finance, and government, I help organizations reduce risk, achieve certifications,
        and implement responsible-AI practices.
      </Paragraph>
      <Heading
        as="h2"
        className="font-black text-lg md:text-lg lg:text-lg mt-20 mb-4"
      >
        What I&apos;ve been working on
      </Heading>
      <Products />
      <TechStack />
    </Container>
  );
}
