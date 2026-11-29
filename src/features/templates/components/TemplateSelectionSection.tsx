import { Eyebrow, buildCssVarsStyle } from '@/components/ui';
import type { TemplateDocument } from '@/features/puck/types/puck.types';
import { TemplateCard } from '@/features/templates/components/TemplateCard';
import { cn } from '@/lib/utils';

export interface TemplateSelectionSectionProps {
  templates: TemplateDocument[];
}

export function TemplateSelectionSection({ templates }: TemplateSelectionSectionProps) {
  if (templates.length === 0) {
    return null;
  }

  const { classes, vars } = templates[0].themeStyles;

  return (
    <main id="main-content" style={buildCssVarsStyle(vars)} className={cn(classes.launcherMain)}>
      <div className={cn(classes.launcherContainer)}>
        <header className={cn(classes.launcherHeader)}>
          <Eyebrow
            text="Cognia CMS Public Template"
            withIndicators
            wrapperClassName={classes.launcherEyebrowWrapper}
            dotClassName={classes.launcherEyebrowDot}
            textClassName={classes.launcherEyebrowText}
            lineClassName={classes.launcherEyebrowLine}
          />
          <h1 className={cn(classes.launcherHeading)}>Select a Website Template</h1>
          <p className={cn(classes.launcherDescription)}>
            Click on <strong className={cn(classes.launcherHighlightText)}>Template A</strong> below
            to launch the full Law Chambers &amp; Legal Research website rendered dynamically from
            JSON via Puck (<code className={cn(classes.launcherCodeText)}>@puckeditor/core</code>).
          </p>
        </header>

        <section aria-label="Available website templates" className={cn(classes.launcherSection)}>
          <div className={cn(classes.launcherGrid)}>
            {templates.map((template) => (
              <TemplateCard key={template.id} template={template} />
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
