import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function AboutSection() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
          About Me
        </h2>
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">
              私について
            </h3>
            <p className="text-gray-600 text-lg leading-relaxed mb-6">
              普段はJava×AWSリソースを使ったマイクロサービス（AWS Lambda, API
              Gateway, Aurora, Postgres, DynamoDB, S3）で
              バックエンドやサーバレス基盤を担当しつつ、個人では生成AI×OCRのSaaS（YOMLL）をリリース・運用中です。
            </p>
            <p className="text-gray-600 text-lg leading-relaxed">
              副業・業務委託を募集しており、平日夜・土日中心での開発支援が可能です。
              生成AIやクラウドサービスを利用したOCR機能実装、API設計、サーバレス実装、Stripe,
              Cognitoを利用した課金モデル実装などが可能です。
            </p>
          </div>
          <Card className="bg-gradient-to-br from-muted to-muted/50 border-border">
            <CardHeader>
              <CardTitle className="text-gray-900">技術スタック</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white rounded-lg p-4 text-center border border-border">
                  <div className="text-gray-900 font-semibold">Java</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center border border-border">
                  <div className="text-gray-900 font-semibold">AWS</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center border border-border">
                  <div className="text-gray-900 font-semibold">Python</div>
                </div>
                <div className="bg-white rounded-lg p-4 text-center border border-border">
                  <div className="text-gray-900 font-semibold">AI/ML</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}

