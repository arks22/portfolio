import {
  ArrowDownIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Image from "next/image";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="text-2xl font-bold text-gray-900">Portfolio</div>
            <div className="hidden md:flex space-x-8">
              <a
                href="#about"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                About
              </a>
              <a
                href="#experience"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Experience
              </a>
              <a
                href="#projects"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Projects
              </a>
              <a
                href="#contact"
                className="text-gray-700 hover:text-primary transition-colors"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto mb-6 rounded-full overflow-hidden border-4 border-primary/20">
              <Image
                src="/me.jpg"
                alt="佐々木明良のプロフィール画像"
                width={128}
                height={128}
                className="w-full h-full object-cover"
                priority
              />
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
              佐々木明良
            </h1>
            <p className="text-xl md:text-2xl text-primary mb-8">
              Backend Engineer & AI-OCR SaaS Founder
            </p>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto mb-12">
              Java×AWSマイクロサービスでバックエンド・サーバレス基盤を担当しつつ、
              生成AI×OCRのSaaS（YOMLL）をリリース・運用中。副業・業務委託で開発支援可能です。
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-4">
              <RocketLaunchIcon className="w-5 h-5 mr-2" />
              プロジェクトを見る
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-4">
              <CodeBracketIcon className="w-5 h-5 mr-2" />
              コードを見る
            </Button>
          </div>

          <div className="mt-16">
            <ArrowDownIcon className="w-8 h-8 text-primary mx-auto animate-bounce" />
          </div>
        </div>
      </section>

      {/* About Section */}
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

      {/* Experience Timeline Section */}
      <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            Experience
          </h2>
          <div className="relative">
            {/* Timeline line */}
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-primary to-primary/80"></div>

            {/* Timeline items */}
            <div className="space-y-12">
              {/* Current Job */}
              <div className="relative flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-gradient-to-br from-primary/20 to-primary/30 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                    <div className="flex items-center justify-end mb-2">
                      <span className="bg-primary text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                        現在
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      株式会社インフキュリオン
                    </h3>
                    <p className="text-muted-foreground font-medium mb-2">
                      メンバー
                    </p>
                    <p className="text-gray-600 text-sm">2024年4月 - 現在</p>
                    <p className="text-gray-600 mt-3">
                      高成長を続ける金融サービスにおいて、マイクロサービスアーキテクチャを活用したバックエンド・インフラの設計・開発から保守・運用まで幅広く担当。
                      AI-OCRの導入などAI技術を用いた機能拡張にも携わっています。
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
                <div className="w-1/2 pl-8"></div>
              </div>

              {/* YOMLL */}
              <div className="relative flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white"></div>
                <div className="w-1/2 pl-8">
                  <div className="bg-gradient-to-br from-primary/20 to-secondary/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                    <div className="flex items-center mb-2">
                      <span className="bg-primary text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                        現在
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      YOMLL（AI-OCRサービス）
                    </h3>
                    <p className="text-muted-foreground font-medium mb-2">
                      創業者（副業）
                    </p>
                    <p className="text-gray-600 text-sm">2024年10月 - 現在</p>
                    <p className="text-gray-600 mt-3">
                      「あらゆる帳票を誰でも簡単にデータ化できる」をコンセプトに、生成AIを活用したOCR
                      SaaSを立ち上げ、現在リリースして運用中。
                      小規模事業者からエンタープライズまで使いやすいUI/UXを追求。
                    </p>
                    <a
                      href="https://yomll.com"
                      className="text-primary hover:text-muted-foreground transition-colors text-sm mt-2 inline-block"
                    >
                      https://yomll.com
                    </a>
                  </div>
                </div>
              </div>

              {/* Graduate School */}
              <div className="relative flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                    <div className="flex items-center justify-end mb-2">
                      <span className="bg-green-500 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                        2024年3月
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      新潟大学大学院自然科学研究科
                    </h3>
                    <p className="text-green-200 font-medium mb-2">
                      情報工学専攻
                    </p>
                    <p className="text-gray-600 text-sm">
                      2022年4月 - 2024年3月
                    </p>
                    <p className="text-gray-600 mt-3">
                      修士では学部で培った深層学習の知識をさらに発展させ、未来の太陽の姿を「動画予測」という技術を用いて予測・生成する研究。
                      三次元CNNや、CNNを内包したRNNなどの技術を活用。国際学会での口頭発表も実施。
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-green-500 rounded-full border-4 border-white"></div>
                <div className="w-1/2 pl-8"></div>
              </div>

              {/* Hackathon */}
              <div className="relative flex items-center">
                <div className="w-1/2 pr-8"></div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-yellow-500 rounded-full border-4 border-white"></div>
                <div className="w-1/2 pl-8">
                  <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                    <div className="flex items-center mb-2">
                      <span className="bg-yellow-500 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                        2022年9月
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      ハッカソン型インターン
                    </h3>
                    <p className="text-yellow-200 font-medium mb-2">優勝</p>
                    <p className="text-gray-600 text-sm">
                      パーソルプロセス&テクノロジー
                    </p>
                    <p className="text-gray-600 mt-3">
                      チーム開発でのハッカソンに参加し、優勝を獲得。限られた時間内でのプロダクト開発とプレゼンテーション能力を発揮。
                    </p>
                  </div>
                </div>
              </div>

              {/* Undergraduate */}
              <div className="relative flex items-center">
                <div className="w-1/2 pr-8 text-right">
                  <div className="bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
                    <div className="flex items-center justify-end mb-2">
                      <span className="bg-indigo-500 text-gray-900 px-3 py-1 rounded-full text-sm font-semibold">
                        2022年3月
                      </span>
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      新潟大学
                    </h3>
                    <p className="text-indigo-200 font-medium mb-2">
                      工学部工学科知能情報システムプログラム
                    </p>
                    <p className="text-gray-600 text-sm">
                      2018年4月 - 2022年3月
                    </p>
                    <p className="text-gray-600 mt-3">
                      宇宙情報工学系の研究室に在籍し、「深層学習を使った太陽フィラメントの領域検出」というテーマで研究。
                      深層学習の基礎を学び、画像認識技術の実装経験を積みました。
                    </p>
                  </div>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-indigo-500 rounded-full border-4 border-white"></div>
                <div className="w-1/2 pl-8"></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-gray-900 text-center mb-16">
            Projects
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-muted/50 to-muted/80 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <div className="bg-gradient-to-r from-primary/80 to-primary h-48 rounded-lg mb-4 flex items-center justify-center">
                <CodeBracketIcon className="w-16 h-16 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                YOMLL - AI-OCR SaaS
              </h3>
              <p className="text-gray-600 mb-4">
                「あらゆる帳票を誰でも簡単にデータ化できる」をコンセプトに、生成AIを活用したOCR
                SaaS。
                ドラッグ&ドロップでフォーマット作成、AIによるゼロショット学習を実装。
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-primary/20 text-muted-foreground px-2 py-1 rounded text-sm">
                  Python
                </span>
                <span className="bg-primary/20 text-muted-foreground px-2 py-1 rounded text-sm">
                  AWS
                </span>
                <span className="bg-primary/20 text-muted-foreground px-2 py-1 rounded text-sm">
                  AI/ML
                </span>
              </div>
              <div className="flex gap-4">
                <a
                  href="https://yomll.com"
                  className="text-primary hover:text-muted-foreground transition-colors"
                >
                  Live Demo
                </a>
                <a
                  href="#"
                  className="text-primary hover:text-muted-foreground transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-muted/50 to-secondary/50 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <div className="bg-gradient-to-r from-secondary to-primary h-48 rounded-lg mb-4 flex items-center justify-center">
                <RocketLaunchIcon className="w-16 h-16 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                マイクロサービス基盤
              </h3>
              <p className="text-gray-600 mb-4">
                金融サービス向けのマイクロサービスアーキテクチャ設計・実装。 AWS
                Lambda, API Gateway, Aurora, DynamoDB,
                S3を活用したサーバレス基盤構築。
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-primary/20 text-muted-foreground px-2 py-1 rounded text-sm">
                  Java
                </span>
                <span className="bg-primary/20 text-muted-foreground px-2 py-1 rounded text-sm">
                  AWS
                </span>
                <span className="bg-primary/20 text-muted-foreground px-2 py-1 rounded text-sm">
                  Serverless
                </span>
              </div>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-primary hover:text-muted-foreground transition-colors"
                >
                  Live Demo
                </a>
                <a
                  href="#"
                  className="text-primary hover:text-muted-foreground transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-500/10 to-emerald-500/10 rounded-2xl p-6 backdrop-blur-sm border border-white/10">
              <div className="bg-gradient-to-r from-green-400 to-emerald-400 h-48 rounded-lg mb-4 flex items-center justify-center">
                <UserIcon className="w-16 h-16 text-gray-900" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                太陽動画予測研究
              </h3>
              <p className="text-gray-600 mb-4">
                修士研究で取り組んだ太陽の動画予測システム。三次元CNNやCNNを内包したRNNを使用し、
                国際学会での口頭発表も実施。深層学習の実践的な応用を経験。
              </p>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-green-500/20 text-green-200 px-2 py-1 rounded text-sm">
                  Python
                </span>
                <span className="bg-green-500/20 text-green-200 px-2 py-1 rounded text-sm">
                  CNN
                </span>
                <span className="bg-green-500/20 text-green-200 px-2 py-1 rounded text-sm">
                  RNN
                </span>
              </div>
              <div className="flex gap-4">
                <a
                  href="#"
                  className="text-green-300 hover:text-green-200 transition-colors"
                >
                  Live Demo
                </a>
                <a
                  href="#"
                  className="text-green-300 hover:text-green-200 transition-colors"
                >
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-8">Contact</h2>
          <p className="text-xl text-gray-600 mb-12">
            お仕事のご相談やご質問がございましたら、お気軽にお問い合わせください。
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Button size="lg" className="text-lg px-8 py-4" asChild>
              <a href="mailto:arks22@example.com">Email Me</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4"
              asChild
            >
              <a href="https://github.com/arks22">GitHub</a>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 py-4"
              asChild
            >
              <a href="https://linkedin.com/in/arks22">LinkedIn</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 sm:px-6 lg:px-8 bg-gray-100 border-t border-gray-200">
        <div className="max-w-7xl mx-auto text-center">
          <p className="text-gray-600">
            © 2024 佐々木明良. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}
