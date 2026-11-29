import { AppLink, ScalesEmblem, TagBadge, buildCssVarsStyle } from '@/components/ui';
import { PuckPageRenderer } from '@/features/puck/components/PuckPageRenderer';
import type { TemplateDocument } from '@/features/puck/types/puck.types';
import { cn } from '@/lib/utils';

export interface TemplateCardProps {
  template: TemplateDocument;
}

export function TemplateCard({ template }: TemplateCardProps) {
  const { classes, vars } = template.themeStyles;

  return (
    <article style={buildCssVarsStyle(vars)} className={cn(classes.cardArticle)}>
      {/* Scaled Live Puck Preview */}
      <div className={cn(classes.cardPreviewLink)}>
        <AppLink
          href={`/templates/${template.id}`}
          ariaLabel={`Open ${template.name} — ${template.subtitle}`}
          className={cn(classes.cardPreviewOverlay)}
        >
          <span className="sr-only">Open {template.name}</span>
        </AppLink>

        <div aria-hidden="true" inert className={cn(classes.cardPreviewBox)}>
          <div className={cn(classes.cardPreviewScale)}>
            <PuckPageRenderer
              data={template.puckData}
              themeStyles={template.themeStyles}
              isPreview
            />
          </div>

          {/* Subtle Bottom Fade + Badge */}
          <div className={cn(classes.cardPreviewGradient)} />

          <div className={cn(classes.cardBadgePosition)}>
            <span className={cn(classes.cardBadge)}>{template.badge}</span>
          </div>
        </div>
      </div>

      {/* Card Body */}
      <div className={cn(classes.cardBody)}>
        <div>
          <div className={cn(classes.cardTopRow)}>
            <div className={cn(classes.cardIdentityGroup)}>
              <ScalesEmblem
                wrapperClassName={classes.cardEmblem}
                iconClassName={classes.cardEmblemIcon}
              />
              <div>
                <span className={cn(classes.cardMetaLabel)}>
                  {template.name} · {template.location}
                </span>
                <h2 className={cn(classes.cardTitle)}>{template.subtitle}</h2>
              </div>
            </div>

            <TagBadge className={cn(classes.cardTagBadge)}>Est. {template.established}</TagBadge>
          </div>

          <p className={cn(classes.cardDescription)}>{template.description}</p>

          <ul className={cn(classes.cardHighlightsList)}>
            {template.highlights.map((item) => (
              <li key={item} className={cn(classes.cardHighlightItem)}>
                <span aria-hidden="true" className={cn(classes.cardHighlightDot)} />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={cn(classes.cardFooter)}>
          <span className={cn(classes.cardFooterNote)}>
            Rendered with @puckeditor/core + Static Backend JSON
          </span>

          <AppLink href={`/templates/${template.id}`} className={cn(classes.cardOpenButton)}>
            <span>Open {template.name} Website</span>
            <span aria-hidden="true" className={cn(classes.cardOpenButtonArrow)}>
              →
            </span>
          </AppLink>
        </div>
      </div>
    </article>
  );
}
