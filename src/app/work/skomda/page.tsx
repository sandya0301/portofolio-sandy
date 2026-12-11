import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getFeaturedProjectBySlug } from "@/data/projects";
import { ProjectCaseStudy } from "@/components/sections/ProjectCaseStudy";

const project = getFeaturedProjectBySlug("skomda");

export const metadata: Metadata = {
  title: "Skomda Infrastructure Architecture Case Study",
  description:
    "Exploring a scalable website infrastructure architecture planning integrating Cloudflare, Cloudinary, and Supabase/PostgreSQL.",
};

export default function SkomdaPage() {
  if (!project) notFound();
  return <ProjectCaseStudy project={project} />;
}
