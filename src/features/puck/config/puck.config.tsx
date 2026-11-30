import type { ReactNode } from 'react';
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
import type {
  AccordionListProps,
  ContainerRenderProps,
  HeroSliderProps,
  ImageNodeProps,
  LinkNodeRenderProps,
  NavHeaderProps,
  OrbitalShowcaseProps,
  TabbedAccordionProps,
  TemplatePuckConfig,
  TextNodeRenderProps,
  WebsiteHeaderProps,
} from '@/features/puck/types/puck.types';
import { cn } from '@/lib/utils';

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
  },
};
