import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const techStack = [
  {
    name: "Vibe Coding",
    focus: "Claude Code, Codex, Cursor",
    experience: "1 年",
    evidence:
      "LLM を活用した Vibe Coding をスクラム運営に導入し、ペア開発やコードレビューの効率化を継続的に改善。",
  },
  {
    name: "Generative AI",
    focus: "LLM Prompting",
    experience: "1 年",
    evidence: "生成AIを活用したOCR SaaS (YOMLL) を構築・運用し、プロンプト設計や評価体制を整備。",
  },
  {
    name: "AI (ML / 非生成)",
    focus: "Applied Research",
    experience: "学部 + 修士研究",
    evidence: "太陽観測データの動画予測モデルを設計・評価し、修士号取得。国内外の学会発表を通じてフィードバックを得た。",
  },
  {
    name: "Java",
    focus: "Backend / Microservices / Java21 / Spring",
    experience: "1 + 年",
    evidence: "本業のペイメントサービスで Spring マイクロサービスを開発・運用し、高負荷環境に耐える設計をリード。",
  },
  {
    name: "AWS Serverless",
    focus: "API Gateway × Lambda",
    experience: "1 + 年",
    evidence:
      "API Gateway・Lambda を中心に、Cognito／DynamoDB／Step Functions と連携したサーバレス構成をプロダクション運用。",
  },
  {
    name: "Python",
    focus: "Automation / Data",
    experience: "研究での利用 + 個人開発",
    evidence: "修士研究で衛星データ解析や学習パイプラインを構築。個人開発ではバックエンド API や OCRパイプラインを Python で実装。",
  },
  {
    name: "TypeScript",
    focus: "Frontend Engineering",
    experience: "1 年",
    evidence: "個人開発のフロントエンドを Next.js/React で構築し、UI 設計からデプロイまで一貫して担当。",
  },
  {
    name: "PostgreSQL",
    focus: "Data Modeling",
    experience: "1 年",
    evidence: "本業のペイメントサービスで勘定系データのスキーマ設計・運用を担当。Serverless 環境への展開も対応。",
  },
  {
    name: "CI / CD",
    focus: "Automation",
    experience: "1 + 年",
    evidence: "GitHub Actions による IT/UT、自動デプロイ（IaC・バックエンド・フロント）パイプラインを整備し、モノレポ運用も支援。",
  },
];

export function TechStackSection() {
  return (
    <section id="tech" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-16 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-primary/80">
            Skill Matrix
          </p>
          <h2 className="mt-2 text-4xl font-bold text-gray-900">Tech Stack</h2>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            各技術領域に対するスキルレベルと、その裏付けとなる実績をまとめています。
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {techStack.map((tech) => (
            <Card
              key={tech.name}
              className="group border border-border/60 bg-white/90 shadow-sm transition hover:border-primary/40 hover:shadow-lg"
            >
              <CardHeader className="pb-1">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <CardTitle className="text-lg text-gray-900">
                      {tech.name}
                    </CardTitle>
                    <p className="text-sm text-gray-500">{tech.focus}</p>
                  </div>
                  <div className="rounded-lg border border-primary/10 bg-primary/5 px-3 py-2 text-right">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary/70">
                      Years
                    </span>
                    <span className="text-sm font-semibold text-gray-900">
                      {tech.experience}
                    </span>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3 pt-3">
                <div className="rounded-lg border border-dashed border-primary/20 bg-primary/5 px-3 py-2">
                  <span className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary/70">
                    Evidence
                  </span>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {tech.evidence}
                  </p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
