import {
  ArrowDownIcon,
  CodeBracketIcon,
  RocketLaunchIcon,
} from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { ProfileImage } from "@/components/ProfileImage";

export function HeroSection() {
  return (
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
  );
}

