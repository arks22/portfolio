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

// イベントが期間内にあるかチェックし、位置を計算する関数
function calculateEventPosition(
  eventDate: string,
  periods: Array<{ startDate: string; endDate: string; title: string }>
): { isInPeriod: boolean; parentPeriod?: string; position?: number } {
  const eventTime = parseDate(eventDate);

  for (const period of periods) {
    const startTime = parseDate(period.startDate);
    const endTime = parseDate(period.endDate);

    if (eventTime >= startTime && eventTime <= endTime) {
      // 期間内での相対位置を計算（0-100%）
      const totalDuration = endTime - startTime;
      const eventOffset = eventTime - startTime;
      const position = (eventOffset / totalDuration) * 100;

      return {
        isInPeriod: true,
        parentPeriod: period.title,
        position: Math.max(10, Math.min(90, position)), // 10-90%の範囲に制限
      };
    }
  }

  return { isInPeriod: false };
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
  // 期間データを取得（実際の実装では、親コンポーネントから渡すべき）
  const periods = [
    {
      startDate: "2022-04",
      endDate: "2024-03",
      title: "新潟大学大学院自然科学研究科",
    },
    { startDate: "2018-04", endDate: "2022-03", title: "新潟大学" },
    {
      startDate: "2024-04",
      endDate: "2024-12",
      title: "株式会社インフキュリオン",
    },
    {
      startDate: "2024-10",
      endDate: "2024-12",
      title: "YOMLL（AI-OCRサービス）",
    },
  ];

  let eventPosition = null;
  if (type === "event" && eventDate) {
    eventPosition = calculateEventPosition(eventDate, periods);
  }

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
            // 単発のイベント：期間内に配置
            <>
              {eventPosition?.isInPeriod ? (
                // 期間内のイベント：親期間の線内に配置
                <div
                  className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-yellow-500 rounded-lg border-4 border-white z-10"
                  style={{ top: `${eventPosition.position}%` }}
                ></div>
              ) : (
                // 期間外のイベント：通常の位置
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-yellow-500 rounded-lg border-4 border-white z-10"></div>
              )}
            </>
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
            // 単発のイベント：期間内に配置
            <>
              {eventPosition?.isInPeriod ? (
                // 期間内のイベント：親期間の線内に配置
                <div
                  className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-yellow-500 rounded-lg border-4 border-white z-10"
                  style={{ top: `${eventPosition.position}%` }}
                ></div>
              ) : (
                // 期間外のイベント：通常の位置
                <div className="absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-yellow-500 rounded-lg border-4 border-white z-10"></div>
              )}
            </>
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
