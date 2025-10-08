// Experience data
export const experienceData = [
  {
    title: "株式会社インフキュリオン",
    subtitle: "メンバー",
    period: "2024年4月 - 現在",
    description:
      "高成長を続ける金融サービスにおいて、マイクロサービスアーキテクチャを活用したバックエンド・インフラの設計・開発から保守・運用まで幅広く担当。AI-OCRの導入などAI技術を用いた機能拡張にも携わっています。",
    status: "2024年4月 - 現在",
    statusColor: "bg-blue-500",
    cardBgColor: "bg-gradient-to-br from-blue-50 to-blue-100",
    lineColor: "bg-blue-500",
    type: "period",
    startDate: "2024-04",
    endDate: "2024-12", // 現在を2024年12月として仮定
    isLeft: true,
  },
  {
    title: "YOMLL（AI-OCRサービス）",
    subtitle: "創業者（副業）",
    period: "2024年10月 - 現在",
    description:
      "「あらゆる帳票を誰でも簡単にデータ化できる」をコンセプトに、生成AIを活用したOCR SaaSを立ち上げ、現在リリースして運用中。小規模事業者からエンタープライズまで使いやすいUI/UXを追求。",
    status: "2024年10月 - 現在",
    statusColor: "bg-green-500",
    cardBgColor: "bg-gradient-to-br from-green-50 to-green-100",
    lineColor: "bg-green-500",
    type: "period",
    startDate: "2024-10",
    endDate: "2024-12",
    isLeft: false,
    url: "https://yomll.com",
  },
  {
    title: "新潟大学大学院自然科学研究科",
    subtitle: "情報工学専攻",
    period: "2022年4月 - 2024年3月",
    description:
      "修士では学部で培った深層学習の知識をさらに発展させ、未来の太陽の姿を「動画予測」という技術を用いて予測・生成する研究。三次元CNNや、CNNを内包したRNNなどの技術を活用。国際学会での口頭発表も実施。",
    status: "2022年4月 - 2024年3月",
    statusColor: "bg-purple-500",
    cardBgColor: "bg-gradient-to-br from-purple-50 to-purple-100",
    lineColor: "bg-purple-500",
    type: "period",
    startDate: "2022-04",
    endDate: "2024-03",
    isLeft: true,
  },
  {
    title: "ハッカソン型インターン",
    subtitle: "優勝",
    period: "2022年9月",
    description:
      "チーム開発でのハッカソンに参加し、優勝を獲得。限られた時間内でのプロダクト開発とプレゼンテーション能力を発揮。",
    status: "2022年9月",
    statusColor: "bg-yellow-500",
    cardBgColor: "bg-gradient-to-br from-yellow-50 to-yellow-100",
    type: "event",
    eventDate: "2022-09",
    isLeft: false,
  },
  {
    title: "新潟大学",
    subtitle: "工学部工学科知能情報システムプログラム",
    period: "2018年4月 - 2022年3月",
    description:
      "宇宙情報工学系の研究室に在籍し、「深層学習を使った太陽フィラメントの領域検出」というテーマで研究。深層学習の基礎を学び、画像認識技術の実装経験を積みました。",
    status: "2018年4月 - 2022年3月",
    statusColor: "bg-orange-500",
    cardBgColor: "bg-gradient-to-br from-orange-50 to-orange-100",
    lineColor: "bg-orange-500",
    type: "period",
    startDate: "2018-04",
    endDate: "2022-03",
    isLeft: true,
  },
];

// Projects data
export const projectsData = [
  {
    title: "YOMLL - AI-OCR SaaS",
    description:
      "「あらゆる帳票を誰でも簡単にデータ化できる」をコンセプトに、生成AIを活用したOCR SaaS。ドラッグ&ドロップでフォーマット作成、AIによるゼロショット学習を実装。",
    technologies: ["Python", "AWS", "AI/ML"],
    gradientFrom: "from-primary/80",
    gradientTo: "to-primary",
    liveDemoUrl: "https://yomll.com",
    githubUrl: "#",
  },
  {
    title: "マイクロサービス基盤",
    description:
      "金融サービス向けのマイクロサービスアーキテクチャ設計・実装。AWS Lambda, API Gateway, Aurora, DynamoDB, S3を活用したサーバレス基盤構築。",
    technologies: ["Java", "AWS", "Serverless"],
    gradientFrom: "from-primary/80",
    gradientTo: "to-primary",
    liveDemoUrl: "#",
    githubUrl: "#",
  },
  {
    title: "太陽動画予測研究",
    description:
      "修士研究で取り組んだ太陽の動画予測システム。三次元CNNやCNNを内包したRNNを使用し、国際学会での口頭発表も実施。深層学習の実践的な応用を経験。",
    technologies: ["Python", "CNN", "RNN"],
    gradientFrom: "from-secondary",
    gradientTo: "to-primary",
    liveDemoUrl: "#",
    githubUrl: "#",
  },
];

// Contact links data
export const contactLinks = [
  {
    label: "Email Me",
    href: "mailto:arks22@example.com",
    variant: "default" as const,
  },
  {
    label: "GitHub",
    href: "https://github.com/arks22",
    variant: "outline" as const,
  },
  {
    label: "LinkedIn",
    href: "https://linkedin.com/in/arks22",
    variant: "outline" as const,
  },
];
