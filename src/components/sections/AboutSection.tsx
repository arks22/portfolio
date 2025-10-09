export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          About Me
        </h2>
        <div className="max-w-4xl mx-auto space-y-6 text-left">
          <p className="text-gray-600 text-lg leading-relaxed">
            本業ではJava×AWSリソースを使ったマイクロサービス（AWS Lambda, API Gateway,
            Aurora, Postgres, DynamoDB, S3）でバックエンドやサーバレス基盤を担当しつつ、個人では生成AI×OCRのSaaS（YOMLL）をリリース・運用中です。
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            また、修士研究では NASA SDO/AIA データを使って太陽活動を動画予測する深層学習モデルを設計し、国際学会で成果を発表しました。観測データから意味を抽出し高速に推論へ繋げる経験が、AI 応用案件での強みになっています。
          </p>
          <p className="text-gray-600 text-lg leading-relaxed">
            副業・業務委託を募集しており、平日夜・土日中心での開発支援が可能です。生成AIやクラウドサービスを利用したOCR機能実装、API設計、サーバレス実装、Stripe,
            Cognitoを利用した課金モデル実装などが可能です。
          </p>
        </div>
      </div>
    </section>
  );
}
