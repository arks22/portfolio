import {
  ArrowDownIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ProfileImage } from "@/components/ProfileImage";
import { ProjectCard } from "@/components/ProjectCard";
import { TimelineItem } from "@/components/TimelineItem";
import { Navigation } from "@/components/Navigation";
import { ContactSection } from "@/components/ContactSection";
import {
  experienceData,
  projectsData,
  contactLinks,
} from "@/data/portfolioData";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <ProfileImage
              src="/me.jpg"
              alt="佐々木明良のプロフィール画像"
              size={128}
              className="w-32 h-32 mx-auto mb-6"
            />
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
              {experienceData.map((item, index) => (
                <TimelineItem
                  key={index}
                  title={item.title}
                  subtitle={item.subtitle}
                  period={item.period}
                  description={item.description}
                  status={item.status}
                  statusColor={item.statusColor}
                  cardBgColor={item.cardBgColor}
                  lineColor={item.lineColor}
                  type={item.type}
                  startDate={item.startDate}
                  endDate={item.endDate}
                  eventDate={item.eventDate}
                  isLeft={item.isLeft}
                  url={item.url}
                />
              ))}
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
            {projectsData.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                technologies={project.technologies}
                icon={<CodeBracketIcon className="w-16 h-16 text-gray-900" />}
                gradientFrom={project.gradientFrom}
                gradientTo={project.gradientTo}
                liveDemoUrl={project.liveDemoUrl}
                githubUrl={project.githubUrl}
              />
            ))}
          </div>
        </div>
      </section>

      <ContactSection links={contactLinks} />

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
