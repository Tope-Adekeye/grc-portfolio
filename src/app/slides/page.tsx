import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Metadata } from "next";
import ExpandingCardsDemo from "@/components/ui/expanding-cards-demo";

export const metadata: Metadata = {
  title: "Slides | Tope Adekeye",
  description:
    "View presentations, slide decks, and talks on Governance, Risk & Compliance topics.",
};

export default function Slides() {
  return (
    <Container>
      <span className="text-4xl">📊</span>
      <Heading className="font-black mb-2">Slides & Presentations</Heading>
      <Paragraph className="mb-10 max-w-xl">
        Explore my{" "}
        <Highlight>presentations and talks</Highlight> on{" "}
        <Highlight>Governance, Risk & Compliance</Highlight> topics, from AI governance frameworks to cybersecurity standards.
      </Paragraph>
      
      <div className="text-center mb-6">
        <p className="text-sm text-muted-foreground">
          Hover or click on a card to unveil the topic details and description.
        </p>
      </div>
      
      <ExpandingCardsDemo />
    </Container>
  );
}
