import { ReactNode } from "react";

interface TimelineItemProps {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  status: string;
  statusColor: string;
  isLeft: boolean;
  icon?: ReactNode;
  url?: string;
}

export function TimelineItem({
  title,
  subtitle,
  period,
  description,
  status,
  statusColor,
  isLeft,
  icon,
  url,
}: TimelineItemProps) {
  return (
    <div className="relative flex items-center">
      {isLeft ? (
        <>
          <div className="w-1/2 pr-8 text-right">
            <div className="bg-gradient-to-br from-primary/20 to-primary/30 rounded-2xl p-6 backdrop-blur-sm border border-border">
              <div className="flex items-center justify-end mb-2">
                <span
                  className={`${statusColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}
                >
                  {status}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {title}
              </h3>
              <p className="text-muted-foreground font-medium mb-2">
                {subtitle}
              </p>
              <p className="text-gray-600 text-sm">{period}</p>
              <p className="text-gray-600 mt-3">{description}</p>
              {url && (
                <a
                  href={url}
                  className="text-primary hover:text-muted-foreground transition-colors text-sm mt-2 inline-block"
                >
                  {url}
                </a>
              )}
            </div>
          </div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
          <div className="w-1/2 pl-8"></div>
        </>
      ) : (
        <>
          <div className="w-1/2 pr-8"></div>
          <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
          <div className="w-1/2 pl-8">
            <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-6 backdrop-blur-sm border border-border">
              <div className="flex items-center mb-2">
                <span
                  className={`${statusColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}
                >
                  {status}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-white mb-2">
                {title}
              </h3>
              <p className="text-muted-foreground font-medium mb-2">
                {subtitle}
              </p>
              <p className="text-gray-600 text-sm">{period}</p>
              <p className="text-gray-600 mt-3">{description}</p>
              {url && (
                <a
                  href={url}
                  className="text-primary hover:text-muted-foreground transition-colors text-sm mt-2 inline-block"
                >
                  {url}
                </a>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
}
