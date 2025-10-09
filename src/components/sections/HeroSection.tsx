import { ArrowDownIcon } from "@heroicons/react/24/outline";
import { Button } from "@/components/ui/button";
import { ProfileImage } from "@/components/ProfileImage";
import Image from "next/image";

export function HeroSection() {
  const heroBadges = [
    "マイクロサービス",
    "Java",
    "Python",
    "AWS Serverless",
    "CI/CD",
    "生成AI活用",
    "データサイエンス",
    "副業・業務委託 OK",
  ];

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
          <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-2">
            佐々木 明良
          </h1>
          <p className="text-sm md:text-base text-gray-500 mb-6">
            Akira SASAKI
          </p>
          <p className="text-xl md:text-2xl text-primary mb-8">
            バックエンドエンジニア & AI/ML エンジニア
          </p>
          <div className="flex flex-wrap justify-center gap-3 mb-12">
            {heroBadges.map((badge) => (
              <span
                key={badge}
                className="rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm font-medium text-primary/80"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-lg px-8 py-4"
          >
            <a
              href="https://github.com/arks22"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2"
            >
              <Image
                src="/github-mark/github-mark.svg"
                alt="GitHub"
                width={24}
                height={24}
                className="h-5 w-5"
              />
              GitHub
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-lg px-8 py-4"
          >
            <a
              href="https://qiita.com/arks22"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2"
            >
              <Image
                src="/qiita-icon-png/qiita-icon.png"
                alt="Qiita"
                width={24}
                height={24}
                className="h-5 w-5"
              />
              Qiita
            </a>
          </Button>
          <Button
            asChild
            size="lg"
            variant="outline"
            className="text-lg px-8 py-4"
          >
            <a
              href="https://www.wantedly.com/id/arks22"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-2"
            >
              <Image
                src="/WantedlyCorporateLogo/Mark/Color/RGB/Wantedly_Mark_LightBG.svg"
                alt="Wantedly"
                width={24}
                height={24}
                className="h-5 w-5"
              />
              Wantedly
            </a>
          </Button>
        </div>

        <div className="mt-16">
          <ArrowDownIcon className="w-8 h-8 text-primary mx-auto animate-bounce" />
        </div>
      </div>
    </section>
  );
}
