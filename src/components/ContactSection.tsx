import { Button } from "@/components/ui/button";
import { EnvelopeIcon } from "@heroicons/react/24/outline";

interface ContactSectionProps {
  title?: string;
  description?: string;
  email?: string;
}

export function ContactSection({
  title = "Contact",
  description = "お仕事のご相談やご質問がございましたら、お気軽にお問い合わせください。",
  email = "sasaki.10222022@gmail.com",
}: ContactSectionProps) {
  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold text-gray-900 mb-8">{title}</h2>
        <p className="text-xl text-gray-600 mb-12">{description}</p>
        <div className="flex justify-center">
          <Button size="lg" className="text-lg px-8 py-4" asChild>
            <a
              href={`mailto:${email}`}
              className="flex items-center gap-2"
            >
              <EnvelopeIcon className="h-5 w-5" />
              {email}
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
