import { ButtonLink, Eyebrow, ScalesEmblem, buildCssVarsStyle } from '@/components/ui';
import { getDefaultTemplate } from '@/lib/template-service';
import { cn } from '@/lib/utils';

export default function NotFound() {
  const { classes, vars } = getDefaultTemplate().themeStyles;

  return (
    <main
      id="main-content"
      style={buildCssVarsStyle(vars)}
      className={cn(classes.launcherMain, 'flex items-center justify-center')}
    >
      <div className={cn(classes.launcherContainer, 'max-w-2xl text-center')}>
        <div className="mb-6 flex justify-center">
          <ScalesEmblem
            wrapperClassName={classes.cardEmblem}
            iconClassName={classes.cardEmblemIcon}
          />
        </div>

        <div className="flex justify-center">
          <Eyebrow
            text="Error 404 · Page Not Found"
            withIndicators
            wrapperClassName={classes.launcherEyebrowWrapper}
            dotClassName={classes.launcherEyebrowDot}
            textClassName={classes.launcherEyebrowText}
            lineClassName={classes.launcherEyebrowLine}
          />
        </div>

        <h1 className={cn(classes.launcherHeading, 'mt-3')}>
          Requested Page or Template Could Not Be Found
        </h1>

        <p className={cn(classes.launcherDescription, 'mx-auto mt-4')}>
          The URL or template identifier you requested does not exist or is no longer available.
          Please return to the template directory to select an active website template.
        </p>

        <div className="mt-8 flex justify-center">
          <ButtonLink
            href="/"
            arrow="right"
            arrowClassName={classes.cardOpenButtonArrow}
            className={cn(classes.cardOpenButton)}
          >
            Back to Template Selector
          </ButtonLink>
        </div>
      </div>
    </main>
  );
}
