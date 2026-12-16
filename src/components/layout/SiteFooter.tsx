import {useTranslations} from "next-intl";
import type {ReactNode} from "react";
import {toolHubs} from "@/config/navigation";
import {seoPriorityHomeToolSlugs} from "@/config/seo-focus";
import {siteConfig} from "@/config/site";
import {getTool, tools} from "@/config/tools";
import {Link} from "@/i18n/navigation";

const hubLabelKeys: Record<string, string> = {
  tools: "common.nav.tools",
  "ai-diagram": "common.nav.aiDiagram",
  "preview-tools": "common.nav.previewTools",
  converters: "common.nav.converters",
  "developer-diagrams": "common.nav.developerDiagrams",
  "data-visualizers": "common.nav.dataVisualizers"
};

export function SiteFooter() {
  const t = useTranslations();
  const fallbackTools = tools.filter((tool) => tool.popular && !seoPriorityHomeToolSlugs.includes(tool.slug));
  const popularTools = seoPriorityHomeToolSlugs
    .map((slug) => getTool(slug))
    .filter((tool): tool is NonNullable<typeof tool> => Boolean(tool))
    .concat(fallbackTools)
    .slice(0, 8);

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.4fr_repeat(4,1fr)] lg:px-8">
        <div>
          <div className="text-base font-bold text-ink">{t("common.brand")}</div>
          <p className="mt-3 max-w-sm text-sm leading-6 text-slate-600">{t("common.footer.summary")}</p>
        </div>
        <FooterColumn title={t("common.footer.popularTools")}>
          {popularTools.map((tool) => (
            <Link key={tool.slug} href={`/${tool.slug}`} className="text-sm text-slate-600 hover:text-primary">
              {t(`tools.${tool.slug}.name`)}
            </Link>
          ))}
        </FooterColumn>
        <FooterColumn title={t("common.footer.categories")}>
          {toolHubs.map((hub) => (
            <Link key={hub.slug} href={hub.href} className="text-sm text-slate-600 hover:text-primary">
              {t(hubLabelKeys[hub.slug] ?? "common.nav.tools")}
            </Link>
          ))}
        </FooterColumn>
        <FooterColumn title={t("common.footer.resources")}>
          <Link href="/templates" className="text-sm text-slate-600 hover:text-primary">
            Templates
          </Link>
          <Link href="/workflows" className="text-sm text-slate-600 hover:text-primary">
            Workflows
          </Link>
          <Link href="/blog" className="text-sm text-slate-600 hover:text-primary">
            {t("common.nav.blog")}
          </Link>
          <Link href="/help-center" locale="en" className="text-sm text-slate-600 hover:text-primary">
            Help Center
          </Link>
          <Link href="/contact" locale="en" className="text-sm text-slate-600 hover:text-primary">
            Contact
          </Link>
          <a href={siteConfig.feedbackUrl} className="text-sm text-slate-600 hover:text-primary">
            {t("common.actions.feedback")}
          </a>
        </FooterColumn>
        <FooterColumn title={t("common.footer.legal")}>
          <Link href="/about" locale="en" className="text-sm text-slate-600 hover:text-primary">
            About
          </Link>
          <Link href="/privacy-policy" locale="en" className="text-sm text-slate-600 hover:text-primary">
            {t("common.footer.privacy")}
          </Link>
          <Link href="/terms-of-use" locale="en" className="text-sm text-slate-600 hover:text-primary">
            {t("common.footer.terms")}
          </Link>
        </FooterColumn>
      </div>
    </footer>
  );
}

function FooterColumn({title, children}: {title: string; children: ReactNode}) {
  return (
    <div className="flex flex-col gap-2">
      <h2 className="text-sm font-semibold text-ink">{title}</h2>
      {children}
    </div>
  );
}
