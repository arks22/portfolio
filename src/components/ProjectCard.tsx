import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { AspectRatio } from "@/components/ui/aspect-ratio";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  imageSrc?: string;
  imageAlt?: string;
  links?: Array<{ label: string; href: string }>;
}

export function ProjectCard({
  title,
  description,
  technologies,
  imageSrc,
  imageAlt,
  links = []
}: ProjectCardProps) {
  return (
    <Card className="bg-white border-border overflow-hidden shadow-sm">
      <CardContent className="p-6">
        {imageSrc && imageAlt && (
          <AspectRatio ratio={16 / 9} className="mb-4 overflow-hidden rounded-xl">
            <Image
              src={imageSrc}
              alt={imageAlt}
              fill
              className="object-cover"
              sizes="(min-width: 1024px) 50vw, 100vw"
              priority
            />
          </AspectRatio>
        )}
        <h3 className="text-xl font-semibold text-gray-900 mb-2">
          {title}
        </h3>
        <p className="text-gray-600 mb-4">
          {description}
        </p>
        <div className="flex flex-wrap gap-2">
          {technologies.map((tech, index) => (
            <span key={index} className="bg-primary/20 text-muted-foreground px-2 py-1 rounded text-sm">
              {tech}
            </span>
          ))}
        </div>
        {links.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-3">
            {links.map((link) => (
              <Button
                key={`${title}-${link.label}`}
                asChild
                variant="outline"
                size="sm"
                className="text-sm font-medium"
              >
                <a href={link.href} target="_blank" rel="noreferrer" className="flex items-center gap-1">
                  <span>{link.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </Button>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
