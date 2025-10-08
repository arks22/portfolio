import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const techStack = [
  {
    name: "Vibe Coding",
    focus: "Claude Code, Codex, Cursor",
    metrics: [
      { label: "Sessions", value: "プレースホルダ" },
      { label: "Teams", value: "プレースホルダ" },
      { label: "Retention", value: "プレースホルダ" },
    ],
    evidence:
      "プレースホルダ：Vibe Coding を取り入れたチーム運営を実践し、開発者体験の向上を推進。",
  },
  {
    name: "Java",
    focus: "Backend / Microservices",
    metrics: [
      { label: "Years", value: "5+" },
      { label: "Projects", value: "8" },
      { label: "Cert", value: "プレースホルダ" },
    ],
    evidence: "プレースホルダ：マイクロサービス基盤のサーバサイド開発を担当。",
  },
  {
    name: "Serverless on AWS",
    focus: "API Gateway × Lambda",
    metrics: [
      { label: "Years", value: "4" },
      { label: "Active APIs", value: "12" },
      { label: "Latency", value: "<200ms" },
    ],
    evidence:
      ",プレースホルダ：API Gateway / Lambda を中心に、DynamoDB・Cognito・Step Functions などを組み合わせたマイクロサービスを運用。",
  },
  {
    name: "Python",
    focus: "Automation / Data",
    metrics: [
      { label: "Years", value: "4" },
      { label: "Repos", value: "12" },
      { label: "AI PoC", value: "3" },
    ],
    evidence: "プレースホルダ：AI/OCR プロトタイピングとデータ処理の経験。",
  },
  {
    name: "Generative AI",
    focus: "LLM / OCR Prompting",
    metrics: [
      { label: "Prod", value: "YOMLL" },
      { label: "Models", value: "GPT / Claude" },
      { label: "Pipelines", value: "Doc OCR" },
    ],
    evidence: "プレースホルダ：生成AIを活用したOCR SaaSのプロダクト化・運用をリード。",
  },
  {
    name: "AI (ML / 非生成)",
    focus: "Applied Research",
    metrics: [
      { label: "Studies", value: "修士" },
      { label: "Papers", value: "2" },
      { label: "Models", value: "CNN / RNN" },
    ],
    evidence: "プレースホルダ：動画予測・OCRなどのML案件でモデル設計と評価を担当。",
  },
  {
    name: "TypeScript",
    focus: "Frontend Engineering",
    metrics: [
      { label: "Years", value: "3" },
      { label: "Apps", value: "5" },
      { label: "Stack", value: "Next.js" },
    ],
    evidence: "プレースホルダ：React/Next.js プロトタイプの UI 実装。",
  },
  {
    name: "PostgreSQL",
    focus: "Data Modeling",
    metrics: [
      { label: "Years", value: "5" },
      { label: "Schemas", value: "20+" },
      { label: "Ops", value: "Serverless" },
    ],
    evidence: "プレースホルダ：サーバレス構成でのスキーマ設計・運用。",
  },
  {
    name: "CI / CD",
    focus: "Automation",
    metrics: [
      { label: "Pipelines", value: "15" },
      { label: "Tools", value: "GitHub Actions" },
      { label: "Quality", value: ">85%" },
    ],
    evidence: "プレースホルダ：品質指標をモニタリングしながらデリバリーを高速化。",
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
                <CardTitle className="text-lg text-gray-900">
                  {tech.name}
                </CardTitle>
                <p className="text-sm text-gray-500">{tech.focus}</p>
              </CardHeader>
              <CardContent className="space-y-3 pt-3">
                <div className="grid grid-cols-3 gap-2">
                  {tech.metrics.map((metric) => (
                    <div
                      key={metric.label}
                      className="rounded-lg border border-primary/10 bg-primary/5 px-2 py-2 text-center"
                    >
                      <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary/70">
                        {metric.label}
                      </span>
                      <span className="text-sm font-semibold text-gray-900">
                        {metric.value}
                      </span>
                    </div>
                  ))}
                </div>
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
