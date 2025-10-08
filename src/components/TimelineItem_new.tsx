import { ReactNode } from "react";

interface TimelineItemProps {
  title: string;
  subtitle: string;
  period: string;
  description: string;
  status: string;
  statusColor: string;
  cardBgColor: string;
  lineColor?: string;
  isLeft: boolean;
  type: "period" | "event";
  startDate?: string;
  endDate?: string;
  eventDate?: string;
  icon?: ReactNode;
  url?: string;
}

// 日付を数値に変換する関数
function parseDate(dateStr: string): number {
  const [year, month] = dateStr.split("-").map(Number);
  return year * 12 + month - 1; // 月を0ベースの数値に変換
}

// イベントが期間内にあるかチェックする関数
function isEventInPeriod(
  eventDate: string,
  periods: Array<{ startDate: string; endDate: string }>
): boolean {
  const eventTime = parseDate(eventDate);
  return periods.some((period) => {
    const startTime = parseDate(period.startDate);
    const endTime = parseDate(period.endDate);
    return eventTime >= startTime && eventTime <= endTime;
  });
}

export function TimelineItem({
  title,
  subtitle,
  period,
  description,
  status,
  statusColor,
  cardBgColor,
  lineColor,
  isLeft,
  type,
  startDate,
  endDate,
  eventDate,
  icon,
  url,
}: TimelineItemProps) {
  return (
    <div className="relative flex items-center">
      {isLeft ? (
        <>
          <div className="w-1/2 pr-8 text-right">
            <div
              className={`${cardBgColor} rounded-2xl p-6 backdrop-blur-sm border border-border shadow-lg`}
            >
              <div className="flex items-center justify-end mb-2">
                <span
                  className={`${statusColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}
                >
                  {status}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {title}
              </h3>
              <p className="text-muted-foreground font-medium mb-2">
                {subtitle}
              </p>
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
          {type === "period" ? (
            // 期間のある項目：色付きの線と開始・終了点
            <>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-white top-0 z-10"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-white bottom-0 z-10"></div>
              {/* 色付きの線（メインのタイムラインの隣に表示） */}
              <div
                className={`absolute left-1/2 transform translate-x-2 w-3 h-full ${lineColor} z-5 rounded-full`}
              ></div>
            </>
          ) : (
            // 単発のイベント：四角形で区別
            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-yellow-500 rounded-lg border-4 border-white z-10"></div>
          )}
          <div className="w-1/2 pl-8"></div>
        </>
      ) : (
        <>
          <div className="w-1/2 pr-8"></div>
          {type === "period" ? (
            // 期間のある項目：色付きの線と開始・終了点
            <>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-white top-0 z-10"></div>
              <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-white bottom-0 z-10"></div>
              {/* 色付きの線（メインのタイムラインの隣に表示） */}
              <div
                className={`absolute left-1/2 transform -translate-x-5 w-3 h-full ${lineColor} z-5 rounded-full`}
              ></div>
            </>
          ) : (
            // 単発のイベント：四角形で区別
            <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-yellow-500 rounded-lg border-4 border-white z-10"></div>
          )}
          <div className="w-1/2 pl-8">
            <div
              className={`${cardBgColor} rounded-2xl p-6 backdrop-blur-sm border border-border shadow-lg`}
            >
              <div className="flex items-center mb-2">
                <span
                  className={`${statusColor} text-white px-3 py-1 rounded-full text-sm font-semibold`}
                >
                  {status}
                </span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {title}
              </h3>
              <p className="text-muted-foreground font-medium mb-2">
                {subtitle}
              </p>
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
