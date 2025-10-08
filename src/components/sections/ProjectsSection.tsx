import { CodeBracketIcon } from "@heroicons/react/24/outline";
import { ProjectCard } from "@/components/ProjectCard";

interface ProjectsSectionProps {
  projects: typeof import("@/data/portfolioData").projectsData;
}

export function ProjectsSection({ projects }: ProjectsSectionProps) {
  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          Projects
        </h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <ProjectCard
              key={index}
              title={project.title}
              description={project.description}
              technologies={project.technologies}
              icon={<CodeBracketIcon className="w-16 h-16 text-gray-900" />}
              gradientFrom={project.gradientFrom}
              gradientTo={project.gradientTo}
              liveDemoUrl={project.liveDemoUrl}
              githubUrl={project.githubUrl}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

