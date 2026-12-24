import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { ClientLogosStrip } from "@/components/home/ClientLogosStrip";
import { SolutionsPreview } from "@/components/home/SolutionsPreview";
import { CapabilitiesAndProcess } from "@/components/home/CapabilitiesAndProcess";
import { CaseStudiesAndTechSection } from "@/components/home/CaseStudiesAndTechSection";
import { CtaBand } from "@/components/home/CtaBand";

export const metadata: Metadata = {
  title: "CLAAPS Technology & Services | Practical AI. Built for real business impact.",
  description:
    "CLAAPS Technology & Services delivers AI Calling / Voice Agents, AI Chatbots, RAG & Enterprise Knowledge Search, AI Workflow Automation, and Predictive Analytics.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ClientLogosStrip />
      <SolutionsPreview />
      <CapabilitiesAndProcess />
      <CaseStudiesAndTechSection />
      <CtaBand />
    </>
  );
}
