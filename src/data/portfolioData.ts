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
    status: "2025年6月 - 現在",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    lineColor: "bg-gray-300",
    type: "period",
    startDate: "2025-06",
    endDate: "2100-12",
    isLeft: false,
    url: "https://yomll.com",
    icon: "Rocket"
  },
  {
    title: "新潟大学 大学院",
    subtitle: "情報工学専攻",
    description:
      "太陽活動による宇宙天気擾乱を長期予測するため、SDO/AIA 全球紫外線像に対する動画予測モデルを構築。Motion-Aware Unit により差動回転モデル比で輝度誤差を1/3以下に抑えた高速推論を実現し、波長拡張や専門家向け入力生成の可能性を検証。",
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
      "学生チームのリーダーとして参加し、塾講師向けの学習進捗管理 Web アプリを短期間で開発。高い実装力と推進力が評価され優勝。",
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
      "Japan Geoscience Union Meeting 2023 にて修士研究の成果を口頭発表。深層学習による太陽全球紫外線像の動画予測手法と評価結果を共有。",
    status: "2023年5月",
    statusColor: "bg-gray-900",
    cardBgColor: "bg-white",
    type: "event",
    eventDate: "2023-05",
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
    status: "2018年 - 現在",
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
    title: "YOMLL - AI-OCR SaaS 立ち上げ",
    description:
      "「あらゆる帳票を誰でも簡単にデータ化できる」をコンセプトに、生成AIを活用したOCR SaaS。ドラッグ&ドロップでフォーマット作成、AIによるゼロショット学習を実装。",
    technologies: ["Python", "AWS", "AI/ML"],
    imageSrc: "/projects/yomll.png",
    imageAlt: "YOMLL サービス画面のスクリーンショット",
    links: [
      { label: "サービスサイト", href: "https://yomll.com/" },
    ],
  },
  {
    title: "ペイメントサービスのバックエンド開発",
    description:
      "金融サービス向けのマイクロサービスアーキテクチャ設計・実装。AWS Lambda, API Gateway, Aurora, DynamoDB, S3を活用したサーバレス基盤構築。",
    technologies: ["Java", "AWS", "Serverless"],
    imageSrc: "/projects/company.svg",
    imageAlt: "企業向けマイクロサービス基盤のイメージ",
  },
  {
    title: "太陽紫外線動画予測の研究",
    description:
      "SDO/AIA 全球紫外線像を用いた動画予測モデルを研究。Motion-Aware Unit による48時間先までの高精度予測と差動回転モデルとの比較評価を実施し、Japan Geoscience Union Meeting 2023 で成果を発表。",
    technologies: ["Python", "CNN", "RNN"],
    imageSrc: "/projects/lab.png",
    imageAlt: "研究室での実験のイメージ",
    links: [
      { label: "修士論文", href: "https://github.com/arks22/thesis/blob/main/main.pdf" },
      { label: "国際学会", href: "https://confit.atlas.jp/guide/event/jpgu2023/subject/PEM09-07/tables?cryptoId=" },
    ],
  },
  {
    title: "OSS活動",
    description:
      "tmux のセッション操作を一発で行える CLI ツール。fzf ベースのインターフェイスで attach / kill などの操作を高速化し、GitHub でスター 38 を獲得。",
    technologies: ["Shell", "tmux", "fzf"],
    imageSrc: "/projects/oss.png",
    imageAlt: "tmuximum コマンドラインツールのスクリーンショット",
    links: [
      { label: "GitHub", href: "https://github.com/arks22/tmuximum" },
      { label: "Qiita", href: "https://qiita.com/arks22/items/cb109867c7aa094354e5" },
    ],
  },
];

// Contact links data
