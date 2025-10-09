import {
  TimelineItem,
  PeriodItem as TimelinePeriodItem,
  EventItem as TimelineEventItem,
  TimelineLayout,
  TimelineEventWithLayout,
  timelineIconMap,
} from "@/components/TimelineItem";

interface ExperienceSectionProps {
  items: typeof import("@/data/portfolioData").experienceData;
}

function parseDate(date: string): number {
  const [year, month] = date.split("-").map(Number);
  if (Number.isNaN(year) || Number.isNaN(month)) {
    return 0;
  }
  return year * 12 + (month - 1);
}

export function ExperienceSection({ items }: ExperienceSectionProps) {
  const TIMELINE_PADDING = 120;
  const MIN_SEGMENT_HEIGHT = 32;
  const MAX_SEGMENT_HEIGHT = 180;
  const PIXELS_PER_MONTH = 3;
  const SIDE_GAP = 12;
  const PERIOD_CARD_HEIGHT = 225;
  const PERIOD_BOTTOM_MARGIN = 32;
  const EVENT_CARD_HEIGHT = 110;
  const EVENT_VERTICAL_GAP = 32;
  const EVENT_TOP_MARGIN = 12;
  const currentMonthIndex = (() => {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  })();
  const clampToCurrent = (dateStr: string) =>
    Math.min(parseDate(dateStr), currentMonthIndex);

  const periods = items
    .filter(
      (item): item is TimelinePeriodItem =>
        item.type === "period" &&
        Boolean(item.startDate) &&
        Boolean(item.endDate)
    )
    .sort((a, b) => {
      const endDiff = clampToCurrent(b.endDate!) - clampToCurrent(a.endDate!);
      if (endDiff !== 0) {
        return endDiff;
      }
      return parseDate(b.startDate!) - parseDate(a.startDate!);
    });

  const events = items
    .filter(
      (item): item is TimelineEventItem =>
        item.type === "event" && Boolean(item.eventDate)
    )
    .sort(
      (a, b) => clampToCurrent(a.eventDate!) - clampToCurrent(b.eventDate!)
    );

  const timelineEntries = periods.map((period) => ({
    period,
    startIndex: parseDate(period.startDate!),
    endIndex: clampToCurrent(period.endDate!),
    events: [] as Array<{ data: TimelineEventItem; index: number }>,
  }));

  events.forEach((event) => {
    if (!event.eventDate) {
      return;
    }

    const eventIndex = clampToCurrent(event.eventDate!);
    const parent = timelineEntries.find(
      ({ startIndex, endIndex }) =>
        eventIndex >= startIndex && eventIndex <= endIndex
    );

    if (parent) {
      parent.events.push({ data: event, index: eventIndex });
    }
  });

  const datePoints = new Set<number>();
  timelineEntries.forEach((entry) => {
    datePoints.add(entry.startIndex);
    datePoints.add(entry.endIndex);
    entry.events.forEach((event) => {
      datePoints.add(event.index);
    });
  });

  const sortedDates = Array.from(datePoints).sort((a, b) => b - a);

  const dateToPosition = new Map<number, number>();
  let positionCursor = TIMELINE_PADDING;

  sortedDates.forEach((date, index) => {
    dateToPosition.set(date, positionCursor);
    if (index < sortedDates.length - 1) {
      const nextDate = sortedDates[index + 1];
      const diff = Math.max(1, date - nextDate);
      const segmentHeight = Math.min(
        MAX_SEGMENT_HEIGHT,
        Math.max(MIN_SEGMENT_HEIGHT, diff * PIXELS_PER_MONTH)
      );
      positionCursor += segmentHeight;
    }
  });

  const dateIndex = new Map<number, number>();
  sortedDates.forEach((date, idx) => dateIndex.set(date, idx));

  const shiftDates = (startIdx: number, delta: number) => {
    if (delta <= 0) {
      return;
    }
    for (let i = startIdx; i < sortedDates.length; i += 1) {
      const key = sortedDates[i];
      const current = dateToPosition.get(key) ?? TIMELINE_PADDING;
      dateToPosition.set(key, current + delta);
    }
  };

  const sideOccupiedBottom: Record<"left" | "right", number> = {
    left: TIMELINE_PADDING - SIDE_GAP,
    right: TIMELINE_PADDING - SIDE_GAP,
  };

  const timeline: {
    period: TimelinePeriodItem;
    layout: TimelineLayout;
    events: TimelineEventWithLayout[];
  }[] = [];
  let maxBottom = TIMELINE_PADDING;

  timelineEntries.forEach((entry, index) => {
    const side: "left" | "right" = index % 2 === 0 ? "left" : "right";

    const endIdx = dateIndex.get(entry.endIndex) ?? 0;
    let periodTop = dateToPosition.get(entry.endIndex) ?? TIMELINE_PADDING;
    const requiredTop = Math.max(
      periodTop,
      sideOccupiedBottom[side] + SIDE_GAP
    );
    if (requiredTop > periodTop) {
      shiftDates(endIdx, requiredTop - periodTop);
      periodTop = requiredTop;
    }

    const startIdx = dateIndex.get(entry.startIndex) ?? sortedDates.length - 1;
    let periodBottomBase =
      dateToPosition.get(entry.startIndex) ?? periodTop + MIN_SEGMENT_HEIGHT;
    const baseHeight = Math.max(
      periodBottomBase - periodTop,
      MIN_SEGMENT_HEIGHT
    );

    const eventCount = entry.events.length;
    const requiredHeightForEvents =
      eventCount > 0
        ? PERIOD_CARD_HEIGHT +
          EVENT_TOP_MARGIN +
          eventCount * EVENT_CARD_HEIGHT +
          Math.max(0, eventCount - 1) * EVENT_VERTICAL_GAP +
          PERIOD_BOTTOM_MARGIN
        : PERIOD_CARD_HEIGHT + PERIOD_BOTTOM_MARGIN;

    let periodHeight = Math.max(baseHeight, requiredHeightForEvents);

    const orderedEvents = [...entry.events].sort((a, b) => b.index - a.index);

    const eventsWithLayout: TimelineEventWithLayout[] = [];

    orderedEvents.forEach((event) => {
      const baseCenter =
        (dateToPosition.get(event.index) ?? periodTop) - periodTop;
      const minCenter =
        PERIOD_CARD_HEIGHT + EVENT_TOP_MARGIN + EVENT_CARD_HEIGHT / 2;
      let center = Math.max(baseCenter, minCenter);

      if (eventsWithLayout.length > 0) {
        const prevCenter = eventsWithLayout[eventsWithLayout.length - 1].offset;
        center = Math.max(
          center,
          prevCenter + EVENT_CARD_HEIGHT + EVENT_VERTICAL_GAP
        );
      }

      if (
        center + EVENT_CARD_HEIGHT / 2 + PERIOD_BOTTOM_MARGIN >
        periodHeight
      ) {
        periodHeight = center + EVENT_CARD_HEIGHT / 2 + PERIOD_BOTTOM_MARGIN;
      }

      eventsWithLayout.push({
        data: event.data,
        offset: center,
        side,
      });
    });

    const periodBottom = periodTop + periodHeight;
    periodBottomBase = dateToPosition.get(entry.startIndex) ?? periodBottom;
    const bottomDelta = periodBottom - periodBottomBase;
    if (bottomDelta > 0) {
      shiftDates(startIdx, bottomDelta);
    }

    timeline.push({
      period: entry.period as TimelinePeriodItem,
      layout: {
        top: periodTop,
        height: periodHeight,
        side,
      },
      events: eventsWithLayout,
    });

    sideOccupiedBottom[side] = periodBottom + SIDE_GAP;
    maxBottom = Math.max(maxBottom, periodBottom);
  });

  const topOffset =
    timeline.length > 0
      ? Math.min(...timeline.map((item) => item.layout.top))
      : 0;

  const adjustedTimeline = timeline.map((item) => ({
    period: item.period,
    layout: {
      ...item.layout,
      top: item.layout.top - topOffset,
    },
    events: item.events,
  }));

  const adjustedMaxBottom = maxBottom - topOffset;

  const timelineHeight =
    adjustedTimeline.length > 0
      ? adjustedMaxBottom + TIMELINE_PADDING
      : TIMELINE_PADDING * 2;

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          Experience
        </h2>
        <div className="relative hidden md:block">
          <div
            className="absolute left-1/2 top-0 -translate-x-1/2 w-1 bg-gradient-to-b from-primary to-primary/80"
            style={{ height: `${timelineHeight}px` }}
          />
          <div className="absolute left-1/2 -translate-x-1/2 -top-6 flex flex-col items-center gap-1 text-primary z-20 pointer-events-none select-none">
            <span className="text-xs font-semibold tracking-[0.2em] uppercase">
              NOW
            </span>
            <div className="relative translate-y-1">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <div className="absolute left-1/2 -translate-x-1/2 top-2 h-3 w-[2px] bg-primary" />
            </div>
          </div>

          <div className="relative" style={{ height: `${timelineHeight}px` }}>
            {adjustedTimeline.map(({ period, layout, events }) => (
              <TimelineItem
                key={`${period.title}-${period.startDate}`}
                period={period}
                layout={layout}
                events={events}
              />
            ))}
          </div>
        </div>

        <div className="md:hidden mt-12">
          <div className="relative pl-6">
            <div className="absolute left-2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-primary via-primary/40 to-transparent" />
            <div className="space-y-10">
              {adjustedTimeline.map(({ period, events }, index) => {
                const PeriodIcon =
                  period.icon in timelineIconMap
                    ? timelineIconMap[period.icon as keyof typeof timelineIconMap]
                    : undefined;

                return (
                  <div
                    key={`${period.title}-${period.startDate}-mobile-${index}`}
                  className="space-y-4 relative"
                  >
                    <div className="absolute left-[-22px] top-3 h-3 w-3 rounded-full border-[3px] border-white bg-primary/80" />
                    <div
                      className={`${period.cardBgColor} rounded-2xl p-5 border border-border shadow-lg backdrop-blur-sm`}
                    >
                      <div className="flex items-center justify-between gap-4 mb-3">
                        <div className="flex items-center gap-2 text-left">
                          {PeriodIcon && (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                              <PeriodIcon className="h-3.5 w-3.5" strokeWidth={2} />
                            </span>
                          )}
                          <h3 className="text-lg font-semibold text-gray-900">
                            {period.title}
                          </h3>
                        </div>
                        <span className="bg-gray-900 text-white px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap">
                          {period.status}
                        </span>
                      </div>
                      {period.subtitle && (
                        <p className="text-muted-foreground font-medium mb-1 text-left">
                          {period.subtitle}
                        </p>
                      )}
                      <p className="text-gray-600 text-sm leading-relaxed text-left">
                        {period.description}
                      </p>
                      {period.url && (
                        <a
                          href={period.url}
                          className="text-primary hover:text-muted-foreground transition-colors text-sm mt-3 inline-block"
                        >
                          {period.url}
                        </a>
                      )}
                    </div>

                    {events.map((event, eventIndex) => {
                      const EventIcon =
                        event.data.icon in timelineIconMap
                          ? timelineIconMap[
                              event.data.icon as keyof typeof timelineIconMap
                            ]
                          : undefined;

                      return (
                        <div
                          key={`${event.data.title}-${eventIndex}-mobile-event`}
                          className="bg-white rounded-xl p-4 border border-border shadow-md relative"
                        >
                          <div className="absolute left-[-21px] top-4 h-2.5 w-2.5 rounded-full border-[3px] border-white bg-gray-300" />
                          <div className="flex items-center justify-between gap-3 mb-2">
                            <div className="flex items-center gap-2">
                              {EventIcon && (
                                <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gray-100 text-gray-500">
                                  <EventIcon
                                    className="h-3.5 w-3.5"
                                    strokeWidth={2}
                                  />
                                </span>
                              )}
                              <h4 className="text-base font-semibold text-gray-900 text-left">
                                {event.data.title}
                              </h4>
                            </div>
                            <span className="bg-gray-900 text-white px-3 py-0.5 rounded-full text-xs font-semibold whitespace-nowrap">
                              {event.data.status}
                            </span>
                          </div>
                          <p className="text-gray-600 text-sm leading-relaxed text-left">
                            {event.data.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
