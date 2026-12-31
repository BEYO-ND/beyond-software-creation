import { technologyLayers, type TechnologyLayerSlug } from "@/lib/data/structure";
import type { TechnologyLayerCopy } from "@/lib/i18n/types";
import { RichText } from "@/components/rich-text";

/**
 * Full semantic technology matrix — visible in SSR HTML on both the homepage and
 * /technologies so no-JS users, search engines and screen readers get every layer.
 */
export function TechnologyMatrix({
  layersCopy,
  caption,
  layerHeader,
  technologiesHeader,
  roleHeader,
  showRole = false,
}: {
  layersCopy: Record<TechnologyLayerSlug, TechnologyLayerCopy>;
  caption: string;
  layerHeader: string;
  technologiesHeader: string;
  roleHeader: string;
  showRole?: boolean;
}) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-hairline-strong">
            <th scope="col" className="sticky left-0 z-10 bg-[var(--surface-canvas)] py-4 pr-6 font-semibold text-ink">
              {layerHeader}
            </th>
            {showRole ? (
              <th scope="col" className="py-4 pr-6 font-semibold text-ink">
                {roleHeader}
              </th>
            ) : null}
            <th scope="col" className="py-4 font-semibold text-ink">
              {technologiesHeader}
            </th>
          </tr>
        </thead>
        <tbody>
          {technologyLayers.map((layer) => {
            const copy = layersCopy[layer.slug];
            return (
              <tr key={layer.slug} className="border-b border-hairline align-top transition-colors hover:bg-raised/40">
                <th scope="row" className="sticky left-0 z-10 bg-[var(--surface-canvas)] py-5 pr-6 font-semibold text-ink">
                  {copy.name}
                </th>
                {showRole ? (
                  <td className="py-5 pr-6 leading-relaxed text-ink-muted">
                    <RichText text={copy.role} />
                  </td>
                ) : null}
                <td className="py-5 text-ink-muted">
                  <ul className="flex flex-wrap gap-x-3 gap-y-1.5">
                    {layer.technologies.map((tech) => (
                      <li
                        key={tech}
                        lang="en"
                        dir="ltr"
                        className="font-mono text-[0.82rem] text-accent"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
