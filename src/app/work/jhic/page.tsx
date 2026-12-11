import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeaturedProjectBySlug } from "@/data/projects";
import { ProjectCaseStudy } from "@/components/sections/ProjectCaseStudy";

const project = getFeaturedProjectBySlug("jhic");

export const metadata: Metadata = {
  title: "JHIC Case Study",
  description:
    "Digital school ecosystem website redesign focused on sitemap, navigation structure, and multi-audience information architecture.",
};

export default function JhicPage() {
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
