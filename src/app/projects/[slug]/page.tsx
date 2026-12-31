import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { portfolioData } from "@/data/portfolio";
import { ProjectDetailClient } from "@/components/projects/ProjectDetailClient";

export function generateStaticParams() {
  return portfolioData.projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = portfolioData.projects.find((p) => p.slug === slug);

  if (!project) {
    return { title: "Project Not Found" };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = portfolioData.projects.findIndex((p) => p.slug === slug);

  if (index === -1) {
    notFound();
  }

  const project = portfolioData.projects[index];
  const prevProject =
    index > 0 ? portfolioData.projects[index - 1] : undefined;
  const nextProject =
    index < portfolioData.projects.length - 1
      ? portfolioData.projects[index + 1]
      : undefined;

  return (
    <ProjectDetailClient
      project={project}
      prevProject={prevProject}
      nextProject={nextProject}
    />
  );
}
