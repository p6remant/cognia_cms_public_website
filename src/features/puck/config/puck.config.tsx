import type { ComponentType, ReactNode } from 'react';
import {
  AccordionListWidget,
  AppImage,
  AppLink,
  ButtonLink,
  HeroSliderWidget,
  NavHeaderWidget,
  OrbitalShowcaseWidget,
  TabbedAccordionWidget,
  WebsiteHeaderWidget,
  buildCssVarsStyle,
} from '@/components/ui';
import { BlockLayout } from '@/features/puck/cms/components/BlockLayout';
import { BlockWidthWrapper } from '@/features/puck/cms/components/BlockWidthWrapper';
import { MapBlock } from '@/features/puck/cms/components/MapBlock';
import {
  ClientPartnerBlock,
  ImageBlock,
  TeamSliderBlock,
  VideoBlock,
} from '@/features/puck/cms/components/blocks';
import { Contact1 } from '@/features/puck/cms/components/contact';
import { CTA1, CTA2 } from '@/features/puck/cms/components/cta';
import { FAQ1, FAQ2 } from '@/features/puck/cms/components/faq';
import { Feature1, Feature2 } from '@/features/puck/cms/components/feature';
import { Footer2, FooterSimple } from '@/features/puck/cms/components/footer';
import { Stats1, Stats2 } from '@/features/puck/cms/components/stats';
import {
  getGridColumnsClass,
  getTextAlignClass,
  layoutField,
} from '@/features/puck/cms/config/field-options';
import type { LayoutFieldProps } from '@/features/puck/cms/types';
import type {
  AccordionListProps,
  ContainerRenderProps,
  HeroSliderProps,
  ImageNodeProps,
  LinkNodeRenderProps,
  NavHeaderProps,
  OrbitalShowcaseProps,
  PuckSlotComponent,
  TabbedAccordionProps,
  TemplatePuckConfig,
  TextNodeRenderProps,
  WebsiteHeaderProps,
} from '@/features/puck/types/puck.types';
import { cn } from '@/lib/utils';

type LayoutWrappedProps = {
  layout?: Partial<LayoutFieldProps>;
};

function withBlockWidth<TProps extends LayoutWrappedProps>(Component: ComponentType<TProps>) {
  return function WrappedBlock(props: TProps) {
    return (
      <BlockWidthWrapper layout={props.layout}>
        <Component {...props} />
      </BlockWidthWrapper>
    );
  };
}

export const puckConfig: TemplatePuckConfig = {
  root: {
    fields: {
      title: { type: 'text', label: 'Page Title' },
      description: { type: 'textarea', label: 'Page Description' },
    },
    render: ({ children }: { children?: ReactNode }) => <>{children}</>,
  },
  components: {
    Container: {
      label: 'Container / Section / Box',
      fields: {
        as: {
          type: 'select',
          label: 'HTML Tag',
          options: [
            { label: 'div', value: 'div' },
            { label: 'section', value: 'section' },
            { label: 'header', value: 'header' },
            { label: 'footer', value: 'footer' },
            { label: 'main', value: 'main' },
            { label: 'nav', value: 'nav' },
            { label: 'article', value: 'article' },
            { label: 'aside', value: 'aside' },
            { label: 'dl', value: 'dl' },
            { label: 'dt', value: 'dt' },
            { label: 'dd', value: 'dd' },
            { label: 'ul', value: 'ul' },
            { label: 'ol', value: 'ol' },
            { label: 'li', value: 'li' },
            { label: 'blockquote', value: 'blockquote' },
          ],
        },
        anchorId: { type: 'text', label: 'Element ID' },
        ariaLabel: { type: 'text', label: 'ARIA Label' },
        ariaLabelledBy: { type: 'text', label: 'ARIA Labelled By' },
        className: { type: 'textarea', label: 'CSS Classes' },
        content: { type: 'slot' },
      },
      render: ({
        as = 'div',
        anchorId,
        ariaLabel,
        ariaLabelledBy,
        ariaHidden,
        className,
        style,
        content: Content,
      }: ContainerRenderProps) => {
        if (Content) {
          return (
            <Content
              as={as}
              id={anchorId}
              aria-label={ariaLabel}
              aria-labelledby={ariaLabelledBy}
              aria-hidden={ariaHidden}
              style={buildCssVarsStyle(style)}
              className={cn(className)}
            />
          );
        }

        const Tag = as;
        return (
          <Tag
            id={anchorId}
            aria-label={ariaLabel}
            aria-labelledby={ariaLabelledBy}
            aria-hidden={ariaHidden}
            style={buildCssVarsStyle(style)}
            className={cn(className)}
          />
        );
      },
    },
    TextNode: {
      label: 'Typography / Text',
      fields: {
        tag: {
          type: 'select',
          label: 'Tag',
          options: [
            { label: 'p', value: 'p' },
            { label: 'span', value: 'span' },
            { label: 'div', value: 'div' },
            { label: 'h1', value: 'h1' },
            { label: 'h2', value: 'h2' },
            { label: 'h3', value: 'h3' },
            { label: 'h4', value: 'h4' },
            { label: 'dt', value: 'dt' },
            { label: 'dd', value: 'dd' },
            { label: 'strong', value: 'strong' },
            { label: 'blockquote', value: 'blockquote' },
            { label: 'li', value: 'li' },
          ],
        },
        text: { type: 'textarea', label: 'Text Content' },
        anchorId: { type: 'text', label: 'Element ID' },
        className: { type: 'textarea', label: 'CSS Classes' },
        content: { type: 'slot' },
      },
      render: ({
        tag = 'p',
        text,
        anchorId,
        ariaHidden,
        className,
        style,
        content: Content,
      }: TextNodeRenderProps) => {
        const Tag = tag;
        return (
          <Tag
            id={anchorId}
            aria-hidden={ariaHidden}
            style={buildCssVarsStyle(style)}
            className={cn(className)}
          >
            {Content && !text ? <Content as="span" className="contents" /> : text}
          </Tag>
        );
      },
    },
    LinkNode: {
      label: 'Link / Button',
      fields: {
        href: { type: 'text', label: 'URL / Href' },
        text: { type: 'text', label: 'Label Text' },
        arrow: {
          type: 'select',
          label: 'Arrow Icon',
          options: [
            { label: 'None', value: 'none' },
            { label: 'Right (→)', value: 'right' },
            { label: 'Up-Right (↗)', value: 'up-right' },
          ],
        },
        className: { type: 'textarea', label: 'CSS Classes' },
        content: { type: 'slot' },
      },
      render: ({
        href,
        text,
        external,
        ariaLabel,
        arrow = 'none',
        arrowClassName,
        className,
        style,
        content: Content,
      }: LinkNodeRenderProps) => {
        if (Content && !text) {
          return (
            <AppLink
              href={href}
              external={external}
              ariaLabel={ariaLabel}
              style={buildCssVarsStyle(style)}
              className={cn(className)}
            >
              <Content className="contents" />
            </AppLink>
          );
        }

        if (arrow !== 'none') {
          return (
            <ButtonLink
              href={href}
              external={external}
              ariaLabel={ariaLabel}
              arrow={arrow}
              arrowClassName={arrowClassName}
              style={buildCssVarsStyle(style)}
              className={cn(className)}
            >
              {text}
            </ButtonLink>
          );
        }

        return (
          <AppLink
            href={href}
            external={external}
            ariaLabel={ariaLabel}
            style={buildCssVarsStyle(style)}
            className={cn(className)}
          >
            {text}
          </AppLink>
        );
      },
    },
    ImageNode: {
      label: 'Image',
      fields: {
        src: { type: 'text', label: 'Image Source' },
        alt: { type: 'text', label: 'Alt Text' },
        wrapperClassName: { type: 'textarea', label: 'Wrapper Classes' },
        imageClassName: { type: 'textarea', label: 'Image Classes' },
      },
      render: ({
        src,
        alt,
        fill = true,
        width,
        height,
        priority = false,
        sizes,
        wrapperClassName,
        wrapperStyle,
        imageClassName,
        overlayClassName,
        overlayStyle,
      }: ImageNodeProps) => (
        <div
          aria-hidden={alt === '' ? true : undefined}
          style={buildCssVarsStyle(wrapperStyle)}
          className={cn(wrapperClassName)}
        >
          <AppImage
            src={src}
            alt={alt}
            fill={fill}
            width={width}
            height={height}
            priority={priority}
            sizes={sizes}
            className={cn(imageClassName)}
          />
          {overlayClassName || overlayStyle ? (
            <div style={buildCssVarsStyle(overlayStyle)} className={cn(overlayClassName)} />
          ) : null}
        </div>
      ),
    },
    Header: {
      label: 'Website Header',
      render: (props: WebsiteHeaderProps) => <WebsiteHeaderWidget {...props} />,
    },
    HeroSlider: {
      label: 'Hero Slider',
      render: (props: HeroSliderProps) => <HeroSliderWidget {...props} />,
    },
    NavHeader: {
      label: 'Navigation Header',
      render: ({
        brandTitle,
        brandSubtitle,
        brandSecondarySubtitle,
        brandHref,
        brandAriaLabel,
        links,
        trackedSectionIds,
        ctaLabel,
        ctaHref,
        mobileCtaLabel,
        mobileFooterLine1,
        mobileFooterLine2,
        styles,
      }: NavHeaderProps) => (
        <NavHeaderWidget
          brandTitle={brandTitle}
          brandSubtitle={brandSubtitle}
          brandSecondarySubtitle={brandSecondarySubtitle}
          brandHref={brandHref}
          brandAriaLabel={brandAriaLabel}
          links={links}
          trackedSectionIds={trackedSectionIds}
          ctaLabel={ctaLabel}
          ctaHref={ctaHref}
          mobileCtaLabel={mobileCtaLabel}
          mobileFooterLine1={mobileFooterLine1}
          mobileFooterLine2={mobileFooterLine2}
          styles={styles}
        />
      ),
    },
    OrbitalShowcase: {
      label: 'Orbital Cards Showcase',
      render: ({
        centerTopLabel,
        centerMainLabel,
        centerHref,
        mobileViewAllLabel,
        initialStartIndex,
        rotateIntervalMs,
        slots,
        items,
        styles,
      }: OrbitalShowcaseProps) => (
        <OrbitalShowcaseWidget
          centerTopLabel={centerTopLabel}
          centerMainLabel={centerMainLabel}
          centerHref={centerHref}
          mobileViewAllLabel={mobileViewAllLabel}
          initialStartIndex={initialStartIndex}
          rotateIntervalMs={rotateIntervalMs}
          slots={slots}
          items={items}
          styles={styles}
        />
      ),
    },
    AccordionList: {
      label: 'Expandable Accordion List',
      render: ({
        defaultExpandedId,
        expandLabel,
        collapseLabel,
        inlineSidePrefix,
        items,
        styles,
      }: AccordionListProps) => (
        <AccordionListWidget
          defaultExpandedId={defaultExpandedId}
          expandLabel={expandLabel}
          collapseLabel={collapseLabel}
          inlineSidePrefix={inlineSidePrefix}
          items={items}
          styles={styles}
        />
      ),
    },
    TabbedAccordion: {
      label: 'Tabbed Category Accordion',
      render: ({
        filterHeading,
        scopeHeading,
        noticeStrongText,
        noticeBodyText,
        categories,
        items,
        styles,
      }: TabbedAccordionProps) => (
        <TabbedAccordionWidget
          filterHeading={filterHeading}
          scopeHeading={scopeHeading}
          noticeStrongText={noticeStrongText}
          noticeBodyText={noticeBodyText}
          categories={categories}
          items={items}
          styles={styles}
        />
      ),
    },
    TeamSection: {
      label: 'Team & Lawyers',
      render: withBlockWidth(TeamSliderBlock),
    },
    ClientPartnerSection: {
      label: 'Clients & Partners',
      render: withBlockWidth(ClientPartnerBlock),
    },
    VideoUpload: {
      label: 'Video',
      render: withBlockWidth(VideoBlock),
    },
    ImageUpload: {
      label: 'Image Gallery',
      render: withBlockWidth(ImageBlock),
    },
    Hero: {
      label: 'Hero',
      render: ({ eyebrow, heading, subheading, ctaLabel, align, theme, layout }) => {
        const isDark = theme === 'dark';
        return (
          <BlockWidthWrapper layout={layout}>
            <section
              className={
                isDark
                  ? 'w-full border-b border-neutral-800 bg-neutral-950 text-white'
                  : 'w-full border-b border-slate-200 bg-slate-50 text-slate-900'
              }
            >
              <BlockLayout layout={layout} className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-12">
                <div
                  className={`mx-auto max-w-3xl space-y-4 py-16 sm:py-24 ${getTextAlignClass(align)}`}
                >
                  {eyebrow && (
                    <p
                      className={`text-xs font-semibold tracking-widest uppercase ${
                        isDark ? 'text-slate-400' : 'text-slate-500'
                      }`}
                    >
                      {eyebrow}
                    </p>
                  )}
                  <h1 className="text-3xl font-bold tracking-tight sm:text-5xl">{heading}</h1>
                  <p
                    className={`text-base leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-slate-600'
                    }`}
                  >
                    {subheading}
                  </p>
                  {ctaLabel && (
                    <div className="pt-3">
                      <span
                        className={`inline-flex items-center px-5 py-2.5 text-sm font-semibold ${
                          isDark ? 'bg-white text-slate-950' : 'bg-slate-900 text-white'
                        }`}
                      >
                        {ctaLabel}
                      </span>
                    </div>
                  )}
                </div>
              </BlockLayout>
            </section>
          </BlockWidthWrapper>
        );
      },
    },
    Logos: {
      label: 'Logo Strip',
      render: ({ heading, logos, layout }) => (
        <BlockWidthWrapper layout={layout}>
          <section className="w-full border-b border-slate-200 bg-white">
            <BlockLayout
              layout={layout}
              className="mx-auto max-w-7xl px-6 py-8 text-center sm:px-8 lg:px-12"
            >
              <p className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
                {heading}
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-8">
                {logos.map((logo, idx) => (
                  <span
                    key={`${logo.name}-${String(idx)}`}
                    className="text-sm font-bold tracking-tight text-slate-400"
                  >
                    {logo.name}
                  </span>
                ))}
              </div>
            </BlockLayout>
          </section>
        </BlockWidthWrapper>
      ),
    },
    Grid: {
      label: 'Grid',
      fields: {
        items: { type: 'slot' },
        columns: {
          type: 'select',
          options: [
            { label: '2 Columns', value: 2 },
            { label: '3 Columns', value: 3 },
            { label: '4 Columns', value: 4 },
          ],
        },
        gap: { type: 'number' },
        layout: layoutField,
      },
      render: ({ columns, gap, items, layout }) => {
        const Items = items as unknown as PuckSlotComponent | undefined;
        return (
          <BlockWidthWrapper layout={layout}>
            <BlockLayout layout={layout}>
              {Items ? (
                <Items
                  style={{ gap: `${String(gap)}px` }}
                  className={`grid ${getGridColumnsClass(columns)}`}
                />
              ) : null}
            </BlockLayout>
          </BlockWidthWrapper>
        );
      },
    },
    Flex: {
      label: 'Flex',
      fields: {
        items: { type: 'slot' },
        direction: {
          type: 'radio',
          options: [
            { label: 'Row', value: 'row' },
            { label: 'Column', value: 'column' },
          ],
        },
        justify: {
          type: 'select',
          options: [
            { label: 'Start', value: 'start' },
            { label: 'Center', value: 'center' },
            { label: 'Space Between', value: 'between' },
          ],
        },
        gap: { type: 'number' },
        layout: layoutField,
      },
      render: ({ direction, justify, gap, items, layout }) => {
        const Items = items as unknown as PuckSlotComponent | undefined;
        const justifyClass =
          justify === 'center'
            ? 'justify-center'
            : justify === 'between'
              ? 'justify-between'
              : 'justify-start';
        const directionClass = direction === 'column' ? 'flex-col' : 'flex-row flex-wrap';

        return (
          <BlockWidthWrapper layout={layout}>
            <BlockLayout layout={layout}>
              {Items ? (
                <Items
                  style={{ gap: `${String(gap)}px` }}
                  className={`flex ${directionClass} ${justifyClass}`}
                />
              ) : null}
            </BlockLayout>
          </BlockWidthWrapper>
        );
      },
    },
    Space: {
      label: 'Space',
      render: ({ size, direction }) => (
        <div
          style={
            direction === 'horizontal'
              ? { width: size, height: '100%', display: 'inline-block' }
              : { height: size, width: '100%' }
          }
        />
      ),
    },
    Heading: {
      label: 'Heading',
      render: ({ title, level, align, layout }) => {
        const alignClass = getTextAlignClass(align);
        return (
          <BlockWidthWrapper layout={layout}>
            <BlockLayout layout={layout}>
              {level === 'h1' && (
                <h1 className={`text-3xl font-bold text-slate-900 ${alignClass}`}>{title}</h1>
              )}
              {level === 'h2' && (
                <h2 className={`text-2xl font-bold text-slate-900 ${alignClass}`}>{title}</h2>
              )}
              {level === 'h3' && (
                <h3 className={`text-xl font-semibold text-slate-900 ${alignClass}`}>{title}</h3>
              )}
            </BlockLayout>
          </BlockWidthWrapper>
        );
      },
    },
    Text: {
      label: 'Text',
      render: ({ content, size, align, layout }) => {
        const sizeClass = size === 'sm' ? 'text-sm' : size === 'lg' ? 'text-lg' : 'text-base';
        return (
          <BlockWidthWrapper layout={layout}>
            <BlockLayout layout={layout}>
              <p className={`leading-7 text-slate-700 ${sizeClass} ${getTextAlignClass(align)}`}>
                {content}
              </p>
            </BlockLayout>
          </BlockWidthWrapper>
        );
      },
    },
    RichText: {
      label: 'Rich Text',
      render: ({ richtext, layout }) => (
        <BlockWidthWrapper layout={layout}>
          <BlockLayout layout={layout}>
            <div className="prose max-w-none text-slate-700">{richtext}</div>
          </BlockLayout>
        </BlockWidthWrapper>
      ),
    },
    Button: {
      label: 'Button',
      render: ({ label, href, variant, align, layout }) => {
        const variantClass =
          variant === 'secondary'
            ? 'bg-white text-slate-900 border border-slate-200'
            : variant === 'outline'
              ? 'border border-slate-400 text-slate-900 bg-transparent'
              : 'bg-slate-900 text-white';

        return (
          <BlockWidthWrapper layout={layout}>
            <BlockLayout layout={layout} className={getTextAlignClass(align)}>
              <a
                href={href}
                className={`inline-flex items-center px-4 py-2 text-xs font-semibold transition ${variantClass}`}
              >
                {label}
              </a>
            </BlockLayout>
          </BlockWidthWrapper>
        );
      },
    },
    Map: {
      label: 'Map',
      render: withBlockWidth(MapBlock),
    },
    FooterSimple: {
      label: 'Simple Footer',
      render: withBlockWidth(FooterSimple),
    },
    Footer2: {
      label: 'Footer 2',
      render: withBlockWidth(Footer2),
    },
    CTA1: {
      label: 'CTA 1',
      render: withBlockWidth(CTA1),
    },
    CTA2: {
      label: 'CTA 2',
      render: withBlockWidth(CTA2),
    },
    FAQ1: {
      label: 'FAQ 1',
      render: withBlockWidth(FAQ1),
    },
    FAQ2: {
      label: 'FAQ 2',
      render: withBlockWidth(FAQ2),
    },
    Stats1: {
      label: 'Stats 1',
      render: withBlockWidth(Stats1),
    },
    Stats2: {
      label: 'Stats 2',
      render: withBlockWidth(Stats2),
    },
    Feature1: {
      label: 'Feature 1',
      render: withBlockWidth(Feature1),
    },
    Feature2: {
      label: 'Feature 2',
      render: withBlockWidth(Feature2),
    },
    Contact1: {
      label: 'Contact 1',
      render: withBlockWidth(Contact1),
    },
  },
};
