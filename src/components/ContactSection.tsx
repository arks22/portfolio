import { Button } from "@/components/ui/button";

interface ContactLink {
  label: string;
  href: string;
  variant?: "default" | "outline";
}

interface ContactSectionProps {
  title?: string;
  description?: string;
  links: ContactLink[];
}

export function ContactSection({
  title = "Contact",
  description = "お仕事のご相談やご質問がございましたら、お気軽にお問い合わせください。",
  links
}: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">{title}</h2>
        <p className="text-xl text-gray-600 mb-12">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row gap-6 justify-center">
          {links.map((link, index) => (
            <Button
              key={index}
              size="lg"
              variant={link.variant || "default"}
              className="text-lg px-8 py-4"
              asChild
            >
              <a href={link.href}>{link.label}</a>
            </Button>
          ))}
        </div>
      </div>
    </section>
  );
}
