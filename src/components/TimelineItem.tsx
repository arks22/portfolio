import { CSSProperties } from "react";
import {
  Briefcase,
  Rocket,
  GraduationCap,
  Trophy,
  Mic,
  BookOpen,
} from "lucide-react";

export interface PeriodItem {
  title: string;
  subtitle: string;
  description: string;
  status: string;
  statusColor: string;
  cardBgColor: string;
  lineColor?: string;
  startDate: string;
  endDate: string;
  url?: string;
  icon?: string;
}

export interface EventItem {
  title: string;
  subtitle: string;
  description: string;
  status: string;
  statusColor: string;
  cardBgColor: string;
  eventDate: string;
  url?: string;
  icon?: string;
}

export interface TimelineLayout {
  top: number;
  height: number;
  side: "left" | "right";
}

export interface TimelineEventWithLayout {
  data: EventItem;
  offset: number;
  side: "left" | "right";
}

interface TimelineItemProps {
  period: PeriodItem;
  layout: TimelineLayout;
  events: TimelineEventWithLayout[];
}

const LINE_OFFSET_PX = 32;
const CARD_GAP_PX = LINE_OFFSET_PX + 16;

const periodIconMap = {
  Briefcase,
  Rocket,
  GraduationCap,
  Trophy,
  Mic,
  BookOpen,
} as const;

export function TimelineItem({ period, layout, events }: TimelineItemProps) {
  const lineOffset = layout.side === "left" ? -LINE_OFFSET_PX : LINE_OFFSET_PX;
  const lineColorClass = "bg-gray-300";
  const sidePaddingStyle: CSSProperties =
    layout.side === "left"
      ? { paddingRight: `${CARD_GAP_PX}px` }
      : { paddingLeft: `${CARD_GAP_PX}px` };
  const IconComponent =
    period.icon && period.icon in periodIconMap
      ? periodIconMap[period.icon as keyof typeof periodIconMap]
      : undefined;

  return (
    <div
      className="absolute inset-x-0"
      style={{ top: `${layout.top}px`, height: `${layout.height}px` }}
    >
      <div className="relative h-full">
        {/* 期間カード */}
        <div
          className={`absolute top-0 ${
            layout.side === "left" ? "right-1/2 justify-end" : "left-1/2 justify-start"
          } flex`}
          style={{ width: "calc(50% - 2rem)", ...sidePaddingStyle }}
        >
          <div
            className={`${period.cardBgColor} w-full max-w-xl rounded-2xl p-6 backdrop-blur-sm border border-border shadow-lg ${
              layout.side === "left" ? "ml-auto" : ""
            }`}
          >
            <div className="flex items-center justify-between gap-4 mb-3">
              <div className="flex items-center gap-2 text-left">
                {IconComponent && (
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                    <IconComponent className="h-3.5 w-3.5" strokeWidth={2} />
                  </span>
                )}
                <h3 className="text-xl font-semibold text-gray-900">
                  {period.title}
                </h3>
              </div>
              <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-sm font-semibold whitespace-nowrap">
                {period.status}
              </span>
            </div>
            <p className="text-muted-foreground font-medium mb-1 text-left">{period.subtitle}</p>
            <p className="text-gray-600 leading-relaxed text-left">{period.description}</p>
            {period.url && (
              <a
                href={period.url}
                className="text-primary hover:text-muted-foreground transition-colors text-sm mt-3 inline-block"
              >
                {period.url}
              </a>
            )}
          </div>
        </div>

        {/* シンボルと色付きライン */}
        <div className="absolute left-1/2 top-0 bottom-0 pointer-events-none">
          <div
            className={`absolute z-20 w-4 h-4 rounded-full border-4 border-white ${lineColorClass}`}
            style={{
              top: 0,
              left: `calc(50% + ${lineOffset}px)`,
              transform: "translate(-50%, -50%)",
            }}
          />
          <div
            className={`absolute z-20 w-4 h-4 rounded-full border-4 border-white ${lineColorClass}`}
            style={{
              bottom: 0,
              left: `calc(50% + ${lineOffset}px)`,
              transform: "translate(-50%, 50%)",
            }}
          />
          <div
            className={`absolute top-0 bottom-0 rounded-full ${lineColorClass}`}
            style={{
              left: `calc(50% + ${lineOffset}px)`,
              transform: "translateX(-50%)",
              width: "4px",
            }}
          />
        </div>

        {/* イベント */}
        {events.map((event, index) => {
          const eventPaddingStyle: CSSProperties =
            event.side === "left"
              ? { paddingRight: `${CARD_GAP_PX}px` }
              : { paddingLeft: `${CARD_GAP_PX}px` };
          const EventIcon =
            event.data.icon && event.data.icon in periodIconMap
              ? periodIconMap[event.data.icon as keyof typeof periodIconMap]
              : undefined;

          return (
            <div
              key={`${event.data.title}-${index}`}
              className="absolute inset-x-0"
              style={{ top: `${event.offset}px` }}
            >
              <div
                className="absolute w-4 h-4 rounded-full border-4 border-white z-30 bg-gray-900"
                style={{
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                }}
              />
              <div
                className={`absolute ${
                  event.side === "left"
                    ? "right-1/2 justify-end"
                    : "left-1/2 justify-start"
                } flex`}
                style={{
                  width: "calc(50% - 2rem)",
                  transform: "translateY(-50%)",
                  ...eventPaddingStyle,
                }}
              >
                <div
                  className={`bg-white w-full max-w-lg rounded-xl p-5 border border-border shadow-md ${
                    event.side === "left" ? "ml-auto" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-3 mb-2">
                    <div className="flex items-center gap-2">
                      {EventIcon && (
                        <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                          <EventIcon className="h-3.5 w-3.5" strokeWidth={2} />
                        </span>
                      )}
                      <h4 className="text-lg font-semibold text-gray-900 text-left">
                        {event.data.title}
                      </h4>
                    </div>
                    <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                      {event.data.status}
                    </span>
                  </div>
                  <p className="text-muted-foreground text-sm mb-1 text-left">
                    {event.data.subtitle}
                  </p>
                  <p className="text-gray-600 text-sm leading-relaxed text-left">
                    {event.data.description}
                  </p>
                  {event.data.url && (
                    <a
                      href={event.data.url}
                      className="text-primary hover:text-muted-foreground transition-colors text-xs mt-2 inline-block"
                    >
                      {event.data.url}
                    </a>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
