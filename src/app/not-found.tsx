import { ArrowLeft } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { Footer } from "@/components/layout/Footer";

export default function NotFound() {
  return (
    <div className="flex min-h-[calc(100vh-72px)] flex-col justify-between">
      <section className="container-editorial py-24 sm:py-32">
        <div className="max-w-lg space-y-5">
          <p className="font-mono text-xs uppercase tracking-[0.12em] text-primary">
            404 / PAGE NOT FOUND
          </p>
          <h1 className="font-heading text-3xl sm:text-4xl font-bold text-ink">
            This page could not be found.
          </h1>
          <p className="text-base text-body leading-relaxed">
            The link you followed may have moved or does not exist. Return to
            the main portfolio to explore projects and case studies.
          </p>
          <div className="pt-2">
            <ButtonLink href="/" variant="primary">
              <ArrowLeft aria-hidden="true" className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </ButtonLink>
          </div>
        </div>
      </section>
      <Footer backToTopHref="/" />
    </div>
  );
}
