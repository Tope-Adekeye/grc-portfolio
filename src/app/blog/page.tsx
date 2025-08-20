import { Container } from "@/components/Container";
import { Heading } from "@/components/Heading";
import { Highlight } from "@/components/Highlight";
import { Paragraph } from "@/components/Paragraph";
import { Products } from "@/components/Products";
import { getAllBlogs } from "../../../lib/getAllBlogs";
import { Blogs } from "@/components/Blogs";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Articles | Tope Adekeye",
  description:
    "Tope Adekeye is a GRC Analyst and AI Governance Specialist. Expert insights on cybersecurity, compliance, and responsible AI practices.",
};

export default async function Blog() {
  const blogs = await getAllBlogs();
  const data = blogs.map(({ component, ...meta }) => meta);

  return (
    <Container>
      <span className="text-4xl">📝</span>
      <Heading className="font-black pb-4">I write about GRC & AI Governance</Heading>
      <Paragraph className="pb-10">
        Sharing insights on{" "}
        <Highlight>Governance, Risk & Compliance</Highlight>, cybersecurity frameworks, and responsible AI practices.
      </Paragraph>
      <Blogs blogs={data} />
    </Container>
  );
}
