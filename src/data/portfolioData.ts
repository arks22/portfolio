// Experience data
export const experienceData = [
  {
    title: "株式会社インフキュリオン",
    subtitle: "メンバー",
    description:
      "高成長を続ける金融サービスにおいて、マイクロサービスアーキテクチャを活用したバックエンド・インフラの設計・開発から保守・運用まで幅広く担当。AI-OCRの導入などAI技術を用いた機能拡張にも携わっています。",
    status: "2024年4月 - 現在",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    lineColor: "bg-gray-300",
    type: "period",
    startDate: "2024-04",
    endDate: "2100-12",
    isLeft: true,
    icon: "Briefcase"
  },
  {
    title: "YOMLL（OCRサービス）立ち上げ",
    subtitle: "個人開発",
    description:
      "「あらゆる帳票を誰でも簡単にデータ化できる」をコンセプトに、生成AIを活用したOCR SaaSを立ち上げ、現在リリースして運用中。小規模事業者からエンタープライズまで使いやすいUI/UXを追求。",
    status: "2024年10月 - 現在",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    lineColor: "bg-gray-300",
    type: "period",
    startDate: "2024-10",
    endDate: "2100-12",
    isLeft: false,
    url: "https://yomll.com",
    icon: "Rocket"
  },
  {
    title: "新潟大学 大学院",
    subtitle: "情報工学専攻",
    description:
      "修士では学部で培った深層学習の知識をさらに発展させ、未来の太陽の姿を「動画予測」という技術を用いて予測・生成する研究。三次元CNNや、CNNを内包したRNNなどの技術を活用。",
    status: "2022年4月 - 2024年3月",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    lineColor: "bg-gray-300",
    type: "period",
    startDate: "2022-04",
    endDate: "2024-03",
    isLeft: true,
    icon: "GraduationCap"
  },
  {
    title: "ハッカソン型インターン 優勝",
    description:
      "チーム開発でのハッカソンに参加し、優勝を獲得。限られた時間内でのプロダクト開発とプレゼンテーション能力を発揮。",
    status: "2022年9月",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    type: "event",
    eventDate: "2022-09",
    isLeft: false,
    icon: "Trophy"
  },
  {
    title: "国際学会での口頭発表",
    description:
      "プレースホルダ：国際学会にて研究成果を発表し、英語での質疑応答を担当。",
    status: "2023年7月",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    type: "event",
    eventDate: "2023-07",
    isLeft: true,
    icon: "Mic"
  },
  {
    title: "新潟大学",
    subtitle: "工学部工学科知能情報システムプログラム",
    description:
      "宇宙情報工学系の研究室に在籍し、「深層学習を使った太陽フィラメントの領域検出」というテーマで研究。深層学習の基礎を学び、画像認識技術の実装経験を積みました。",
    status: "2018年4月 - 2022年3月",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    lineColor: "bg-gray-300",
    type: "period",
    startDate: "2018-04",
    endDate: "2022-03",
    isLeft: true,
    icon: "BookOpen"
  },
  {
    title: "OSS 開発 • 運用",
    subtitle: "CLIコマンド作者",
    description:
      "tmux のセッション操作を一発で行える CLI ツールをOSSとして公開。fzfベースのインターフェイスを実装し、GitHub スター38を獲得。",
    status: "2019年 - 2022年",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    type: "event",
    eventDate: "2020-06",
    isLeft: true,
    icon: "Code",
    url: "https://github.com/arks22/tmuximum",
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
  },
  {
    title: "マイクロサービス基盤",
    description:
      "金融サービス向けのマイクロサービスアーキテクチャ設計・実装。AWS Lambda, API Gateway, Aurora, DynamoDB, S3を活用したサーバレス基盤構築。",
    technologies: ["Java", "AWS", "Serverless"],
    gradientFrom: "from-primary/80",
    gradientTo: "to-primary",
  },
  {
    title: "太陽動画予測研究",
    description:
      "修士研究で取り組んだ太陽の動画予測システム。三次元CNNやCNNを内包したRNNを使用し、国際学会での口頭発表も実施。深層学習の実践的な応用を経験。",
    technologies: ["Python", "CNN", "RNN"],
    gradientFrom: "from-secondary",
    gradientTo: "to-primary",
  },
  {
    title: "OSS活動",
    description:
      "tmux のセッション操作を一発で行える CLI ツール。fzf ベースのインターフェイスで attach / kill などの操作を高速化し、GitHub でスター 38 を獲得。",
    technologies: ["Shell", "tmux", "fzf"],
    gradientFrom: "from-muted/60",
    gradientTo: "to-primary/60",
  },
];

// Contact links data
