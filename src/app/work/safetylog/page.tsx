import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeaturedProjectBySlug } from "@/data/projects";
import { ProjectCaseStudy } from "@/components/sections/ProjectCaseStudy";

const project = getFeaturedProjectBySlug("safetylog");

export const metadata: Metadata = {
  title: "SafetyLog Case Study",
  description:
    "Product concept and mobile UI prototype designed to support workplace safety and machine reliability in manufacturing environments.",
};

export default function SafetyLogPage() {
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
