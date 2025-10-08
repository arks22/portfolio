import { ReactNode } from "react";
import { Card, CardContent } from "@/components/ui/card";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  icon: ReactNode;
  gradientFrom: string;
  gradientTo: string;
  liveDemoUrl?: string;
  githubUrl?: string;
}

export function ProjectCard({
  title,
  description,
  technologies,
  icon,
  gradientFrom,
  gradientTo,
  liveDemoUrl = "#",
  githubUrl = "#"
}: ProjectCardProps) {
  return (
    <Card className="bg-gradient-to-br from-muted/50 to-muted/80 border-border">
      <CardContent className="p-6">
        <div className={`bg-gradient-to-r ${gradientFrom} ${gradientTo} h-48 rounded-lg mb-4 flex items-center justify-center`}>
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 mb-4">
          {description}
        </p>
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies.map((tech, index) => (
            <span key={index} className="bg-primary/20 text-muted-foreground px-2 py-1 rounded text-sm">
              {tech}
            </span>
          ))}
        </div>
        <div className="flex gap-4">
          <a
            href={liveDemoUrl}
            className="text-primary hover:text-muted-foreground transition-colors"
          >
            Live Demo
          </a>
          <a
            href={githubUrl}
            className="text-primary hover:text-muted-foreground transition-colors"
          >
            GitHub
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
