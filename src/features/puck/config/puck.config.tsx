import { type ComponentType, type CSSProperties } from 'react';
const createMediaUploadField = (_opts?: unknown): { type: 'text' } => ({ type: 'text' });
// Auto-synced from cms/src/features/editor/config/puck-config.tsx (render-only public instance)
// Editor-only field helpers are stubbed since Puck <Render> does not use fields.
import { FieldTab, type PuckContext } from '@puckeditor/core';
import { BlockLayout } from '@/features/puck/cms/components/BlockLayout';
import { BlockWidthWrapper } from '@/features/puck/cms/components/BlockWidthWrapper';
import {
  blockComponents,
  sectionComponentConfig,
} from '@/features/puck/cms/config/block-components';
import { widgetComponents } from '@/features/puck/cms/config/widget-components';
import {
  ClientPartnerBlock,
  FloatingContactBlock,
  HeroSliderBlock,
  ImageBlock,
  // PdfBlock,
  SectionBlock,
  VideoBlock,
} from '@/features/puck/cms/components/blocks';
import { FieldTabs } from '@/features/puck/cms/components/FieldTabs';
import { StyleGroup } from '@/features/puck/cms/components/StyleGroup';
import {
  fontFamilyField,
  fontSizePxField,
  fontWeightField,
  letterSpacingField,
  lineHeightField,
  textColorField,
  surfaceStyleFields,
} from '@/features/puck/cms/config/style-fields';
import { resolveTypographyStyle } from '@/features/puck/cms/utils/style-utils';
import { RowBlock } from '@/features/puck/editor-kit/blocks/row/RowBlock';
import { EDITOR_CELL_MIN_PX } from '@/features/puck/editor-kit/blocks/column/box-defaults';
import { InlineTextBlock } from '@/features/puck/cms/components/InlineTextBlock';
import { PuckSlot } from '@/features/puck/cms/components/PuckSlot';
import { MapBlock } from '@/features/puck/cms/components/MapBlock';
import {
  isAspectRatioLocked,
  withoutMinHeight,
} from '@/features/puck/cms/utils/resize-aspect-utils';
import {
  DEFAULT_PAGE_CONTENT_WIDTH,
  PAGE_CONTENT_WIDTH_OPTIONS,
  resolvePageContentStyle,
} from '@/features/puck/cms/utils/page-layout';
import {
  ALIGN_OPTIONS,
  BOOLEAN_RADIO_OPTIONS,
  CLIENT_COLUMNS_OPTIONS,
  DEFAULT_LAYOUT,
  DEFAULT_MEDIA_BLOCK_LAYOUT,
  MAP_THEME_OPTIONS,
  getGridColumnsClass,
  getTextAlignClass,
  IMAGE_ASPECT_RATIO_OPTIONS,
  IMAGE_COLUMNS_OPTIONS,
  IMAGE_OBJECT_FIT_OPTIONS,
  fitContentLayoutField,
  layoutField,
  MAP_ASPECT_RATIO_OPTIONS,
  MAP_LOCATION_MODE_OPTIONS,
  // PDF_DISPLAY_MODE_OPTIONS,
  // PDF_PREVIEW_HEIGHT_OPTIONS,
  SPACING_OPTIONS,
  VIDEO_ASPECT_RATIO_OPTIONS,
  VIDEO_AUTOPLAY_OPTIONS,
} from '@/features/puck/cms/config/field-options';
import {
  type CmsEditorComponentProps,
  type LayoutFieldProps,
  type PuckConfig,
  type ResponsiveProps,
} from '@/features/puck/cms/types';
import { FOOTER_SIMPLE_PRESET } from '@/features/puck/editor-kit/blocks/footer/footer-simple-preset';
import { FOOTER_2_PRESET } from '@/features/puck/editor-kit/blocks/footer/footer2-preset';
import { STATS1_PRESET } from '@/features/puck/editor-kit/blocks/stats/stats1-preset';
import { STATS2_PRESET } from '@/features/puck/editor-kit/blocks/stats/stats2-preset';
import { FEATURE1_DEFAULT_PROPS } from '@/features/puck/editor-kit/blocks/feature/feature1-preset';
import { FEATURE2_DEFAULT_PROPS } from '@/features/puck/editor-kit/blocks/feature/feature2-preset';
import { FAQ1_DEFAULT_PROPS } from '@/features/puck/editor-kit/blocks/faq/faq1-preset';
import { FAQ2_DEFAULT_PROPS } from '@/features/puck/editor-kit/blocks/faq/faq2-preset';
import { TEAM_DEFAULT_PROPS } from '@/features/puck/editor-kit/blocks/team/team1-preset';
import { CTA1_DEFAULT_PROPS } from '@/features/puck/editor-kit/blocks/cta/cta1-preset';
import { CTA2_DEFAULT_PROPS } from '@/features/puck/editor-kit/blocks/cta/cta2-preset';
import { CONTACT1_PRESET } from '@/features/puck/editor-kit/blocks/contact/contact1-preset';
import { FLOATING_CONTACT_PRESET } from '@/features/puck/editor-kit/blocks/contact/floating-contact-preset';
import { HERO_PRESET } from '@/features/puck/editor-kit/blocks/hero/hero-preset';
import { HERO_SLIDER_PRESET } from '@/features/puck/editor-kit/blocks/hero/hero-slider-preset';
import { LOGOS_PRESET } from '@/features/puck/editor-kit/blocks/logo/logos-preset';
import { NAVBAR_DEFAULT_PROPS } from '@/features/puck/editor-kit/blocks/navbar/navbar-preset';
import { FLOATING_CONTACT_PLATFORM_OPTIONS } from '@/features/puck/cms/utils/floating-contact-utils';
import {
  MAX_BLOCK_WIDTH_PERCENT,
  clampWidthPercent,
  isTemplateHeroSliderProps,
} from '@/features/puck/cms/utils/layout-utils';
import { resolveBoxResponsiveProps } from '@/features/puck/cms/utils/responsive-utils';

type ResizableRenderProps = {
  id: string;
  layout?: Partial<LayoutFieldProps>;
  /** Section and Navbar expose their own horizontal sizing mode. */
  widthMode?: unknown;
  /** Button and Submit button can stretch to their parent width. */
  fullWidth?: unknown;
  /** Section / Navbar / FloatingContact positioning. */
  position?: unknown;
  insetTop?: unknown;
  insetRight?: unknown;
  insetBottom?: unknown;
  insetLeft?: unknown;
  zIndex?: unknown;
  responsive?: ResponsiveProps;
  puck?: Partial<PuckContext>;
};

function isLayoutFieldValue(value: unknown): value is Partial<LayoutFieldProps> {
  return typeof value === 'object' && value !== null;
}

/**
 * Returns true when a component's layout field exposes the percentage width control.
 * Layouts without it are fit-to-content and are never width-resizable.
 */
function layoutSupportsWidthPercent(fields?: Record<string, unknown> | null): boolean {
  const layoutField = fields?.layout;
  if (!layoutField || typeof layoutField !== 'object') {
    return false;
  }

  const objectFields = (layoutField as { objectFields?: Record<string, unknown> }).objectFields;
  return Boolean(objectFields && 'widthPercent' in objectFields);
}

function insetPx(value: unknown): string | undefined {
  if (typeof value !== 'number' || !Number.isFinite(value)) return undefined;
  return `${String(Math.round(value))}px`;
}

/**
 * Sticky and fixed placement must live on the outermost block root
 * (`BlockWidthWrapper`). Sticky only sticks within its parent; fixed must leave
 * normal flow so the page does not keep an empty footprint for floating chrome.
 */
function hoistedPlacementStyle(props: ResizableRenderProps): CSSProperties | undefined {
  const boxResponsiveStyle =
    props.responsive?.tablet?.widthPercent !== undefined ||
    props.responsive?.mobile?.widthPercent !== undefined
      ? resolveBoxResponsiveProps(props.responsive).style
      : undefined;

  if (props.position === 'sticky') {
    const top = typeof props.insetTop === 'number' ? props.insetTop : 0;
    const zIndex = typeof props.zIndex === 'number' ? props.zIndex : undefined;
    return {
      ...boxResponsiveStyle,
      position: 'sticky',
      top: `${String(Math.round(top))}px`,
      zIndex,
    };
  }

  if (props.position !== 'fixed') {
    return boxResponsiveStyle && Object.keys(boxResponsiveStyle).length > 0
      ? boxResponsiveStyle
      : undefined;
  }

  // Clear flow margins from width/align resolution — auto margins on a fixed
  // box can fall back toward the element's static (in-flow) position, which
  // parks floating chrome at the bottom of the page instead of the viewport.
  const top = insetPx(props.insetTop) ?? 'auto';
  const right = insetPx(props.insetRight) ?? 'auto';
  const bottom = insetPx(props.insetBottom) ?? 'auto';
  const left = insetPx(props.insetLeft) ?? 'auto';
  const zIndex =
    typeof props.zIndex === 'number' && Number.isFinite(props.zIndex)
      ? Math.round(props.zIndex)
      : undefined;

  // Custom properties are valid on the style object; cast once for CSSProperties.
  return {
    position: 'fixed',
    top,
    right,
    bottom,
    left,
    marginTop: 0,
    marginRight: 0,
    marginBottom: 0,
    marginLeft: 0,
    // Variables consumed by `.cms-floating-contact-root` (!important rules).
    '--cms-fc-top': top,
    '--cms-fc-right': right === 'auto' ? '1.5rem' : right,
    '--cms-fc-bottom': bottom === 'auto' ? '1.5rem' : bottom,
    '--cms-fc-left': left,
    ...(zIndex !== undefined ? { zIndex, '--cms-fc-z': String(zIndex) } : {}),
  } as CSSProperties;
}

function wrapPuckComponents(components: PuckConfig['components']): PuckConfig['components'] {
  const entries = (Object.keys(components) as (keyof CmsEditorComponentProps)[]).map((key) => {
    const config = components[key];
    if (!config || !config.fields || !('layout' in config.fields)) {
      return [key, config] as const;
    }

    const supportsWidthPercent = layoutSupportsWidthPercent(config.fields);
    // Blocks that expose their own `widthMode` (Section, Navbar) own their
    // horizontal size: `fill` stays edge to edge, `fit` hugs its content.
    // Forcing fit-to-content on `fill` shrank sections to their children, which
    // stopped the page width/alignment controls nested inside them from moving.
    const ownsWidth = 'widthMode' in config.fields;
    const supportsFullWidth = 'fullWidth' in config.fields;
    const OriginalRender = config.render as unknown as ComponentType<ResizableRenderProps>;
    return [
      key,
      {
        ...config,
        inline: true,
        render: (props: ResizableRenderProps) => {
          if (key === 'HeroSlider' && isTemplateHeroSliderProps(props)) {
            return <OriginalRender {...props} />;
          }

          const layout = isLayoutFieldValue(props.layout) ? props.layout : undefined;
          // A section that was switched to "hug content" keeps its fitted frame;
          // everything else fills its parent so page-level widths can act. A
          // section the user has narrowed keeps its percentage, so dragging a
          // width while in fit mode still changes something.
          const narrowed = clampWidthPercent(layout?.widthPercent) < MAX_BLOCK_WIDTH_PERCENT;
          const fullWidth = supportsFullWidth && props.fullWidth === true;
          // A full-width button ignores its fit-content defaults and fills the
          // wrapper. Everything else keeps the existing sizing rules.
          const effectiveLayout = fullWidth
            ? { ...layout, fitContent: false, widthPercent: MAX_BLOCK_WIDTH_PERCENT }
            : layout;
          const fitContent = fullWidth
            ? false
            : ownsWidth
              ? props.widthMode === 'fit' && !narrowed
              : !supportsWidthPercent;
          // A locked aspect ratio owns the frame height, so a stale dragged
          // height must not add empty space below the media frame.
          const ratioLocked = isAspectRatioLocked(key, props);
          // A Box cell is a slot child that needs a comfortable floor while
          // editing: its corner controls need room, and a tiny drag rect makes
          // reordering jumpy.
          const cellFloorPx =
            key === 'ColumnBlock' && props.puck?.isEditing === true
              ? EDITOR_CELL_MIN_PX
              : undefined;
          const boxResponsive =
            (key === 'ColumnBlock' || key === 'SectionBlock') && props.responsive
              ? resolveBoxResponsiveProps(props.responsive)
              : undefined;
          const wrapperClassName =
            [
              key === 'FloatingContact' && props.position === 'fixed'
                ? 'cms-floating-contact-root'
                : undefined,
              boxResponsive?.className || undefined,
            ]
              .filter(Boolean)
              .join(' ') || undefined;

          return (
            <BlockWidthWrapper
              layout={ratioLocked ? withoutMinHeight(effectiveLayout) : effectiveLayout}
              fitContent={fitContent}
              alignMode={key === 'ColumnBlock' || key === 'FloatingContact' ? 'none' : 'margins'}
              // The wrapper is the block root Puck drags and marks. A Box keeps
              // its grip affordance, but the ref must not move to that nested
              // button: the drag rect would collapse to 24px and Puck would stop
              // finding the cell as a direct child of its slot.
              dragRef={props.puck?.dragRef}
              minWidthPx={cellFloorPx}
              minHeightPx={cellFloorPx}
              style={hoistedPlacementStyle(props)}
              className={wrapperClassName}
            >
              <OriginalRender {...props} />
            </BlockWidthWrapper>
          );
        },
      },
    ] as const;
  });

  return Object.fromEntries(entries) as PuckConfig['components'];
}

const puckCategories: PuckConfig['categories'] = {
  header: {
    title: 'Header',
    components: ['Header'],
  },
  hero: {
    title: 'Hero',
    components: ['HeroSlider', 'Hero'],
  },
  sections: {
    title: 'Sections',
    components: ['Feature1', 'Feature2', 'FAQ1', 'FAQ2', 'TeamSection', 'CTA1', 'CTA2'],
  },
  socialProof: {
    title: 'Social Proof',
    components: ['ClientPartnerSection', 'Logos', 'Stats1', 'Stats2'],
  },
  mediaContact: {
    title: 'Contact',
    components: ['Contact1', 'FloatingContact'],
  },
  primitiveBlocks: {
    visible: false,
    components: [
      'ImageUpload',
      'VideoUpload',
      'Map',
      'Grid',
      'Flex',
      'Space',
      'Heading',
      'Text',
      'RichText',
    ],
  },
  footer: {
    title: 'Footer',
    components: ['FooterSimple', 'Footer2'],
  },
  other: {
    visible: false,
  },
};

const puckComponents: PuckConfig['components'] = {
  Header: {
    ...sectionComponentConfig,
    label: 'Header',
    defaultProps: NAVBAR_DEFAULT_PROPS,
    render: (props) => <SectionBlock {...props} toolbarLabel="Header" />,
  },

  HeroSlider: {
    ...sectionComponentConfig,
    label: 'Hero Slider',
    defaultProps: HERO_SLIDER_PRESET,
    resolveFields: (data, params) => {
      if (isTemplateHeroSliderProps(data.props)) {
        return {
          slides: {
            type: 'array',
            label: 'Slides',
            getItemSummary: (item: { title?: string }) => item.title || 'Slide',
            defaultItemProps: {
              id: 'new-slide',
              title: 'Strategic Legal Advisory',
              subtitle:
                'Premier corporate, commercial, and litigation counsel with proven courtroom excellence.',
              buttonText: 'CONTACT NOW',
              buttonHref: '#contact',
              image: '',
            },
            arrayFields: {
              title: { type: 'text', label: 'Title', contentEditable: true },
              subtitle: { type: 'textarea', label: 'Subtitle', contentEditable: true },
              buttonText: { type: 'text', label: 'Button Label', contentEditable: true },
              buttonHref: { type: 'text', label: 'Button Link' },
              image: createMediaUploadField({
                label: 'Background Image',
                mediaType: 'image',
                placeholder: 'https://...',
              }),
            },
          },
          autoplayDurationMs: {
            type: 'number',
            label: 'Autoplay Duration (ms)',
            min: 0,
            max: 30000,
          },
          anchorId: { type: 'text', label: 'Anchor ID' },
        } as unknown as typeof params.fields;
      }
      return sectionComponentConfig.resolveFields
        ? sectionComponentConfig.resolveFields(data, params)
        : params.fields;
    },
    renderFields: (params) => {
      const dynamicFields = params.fields as Record<string, React.ReactNode>;
      if ('autoplayDurationMs' in dynamicFields) {
        return (
          <>
            {dynamicFields.slides}
            {dynamicFields.autoplayDurationMs}
            {dynamicFields.anchorId}
          </>
        );
      }
      return sectionComponentConfig.renderFields ? (
        sectionComponentConfig.renderFields(params)
      ) : (
        <>{params.fields.layout}</>
      );
    },
    render: (props) =>
      isTemplateHeroSliderProps(props) ? (
        <HeroSliderBlock {...props} />
      ) : (
        <SectionBlock {...props} toolbarLabel="Hero Slider" />
      ),
  },

  TeamSection: {
    ...sectionComponentConfig,
    label: 'Team',
    defaultProps: TEAM_DEFAULT_PROPS,
    render: (props) => <SectionBlock {...props} toolbarLabel="Team" />,
  },

  ClientPartnerSection: {
    label: 'Clients & Partners',
    fields: {
      title: { type: 'text', label: 'Heading', contentEditable: true },
      items: {
        type: 'array',
        label: 'Partners',
        getItemSummary: (item) => item.name || 'Partner',
        defaultItemProps: {
          name: 'New Partner',
          imageUrl: '',
        },
        arrayFields: {
          name: { type: 'text', label: 'Name', contentEditable: true },
          imageUrl: { type: 'text', label: 'Logo URL' },
        },
      },
      columns: {
        type: 'radio',
        label: 'Columns',
        options: CLIENT_COLUMNS_OPTIONS,
      },
      theme: {
        type: 'radio',
        label: 'Theme',
        options: MAP_THEME_OPTIONS,
      },
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        content={
          <>
            {fields.title}
            {fields.items}
          </>
        }
        appearance={
          <>
            {fields.theme}
            {fields.columns}
          </>
        }
      />
    ),
    defaultProps: {
      title: 'Trusted by our customers & partners',
      columns: 4,
      items: [
        { name: 'Google', imageUrl: '' },
        { name: 'prismic', imageUrl: '' },
        { name: 'netlify', imageUrl: '' },
        { name: 'Lattice', imageUrl: '' },
        { name: 'attio', imageUrl: '' },
        { name: 'Clearbit', imageUrl: '' },
        { name: 'hotjar', imageUrl: '' },
        { name: 'draftbit', imageUrl: '' },
        { name: 'Gem', imageUrl: '' },
        { name: 'hopin', imageUrl: '' },
        { name: 'outline', imageUrl: '' },
        { name: 'Help Scout', imageUrl: '' },
      ],
      theme: 'light',
      layout: { padding: '48px' },
    },
    render: (props) => <ClientPartnerBlock {...props} />,
  },

  VideoUpload: {
    label: 'Video Box',
    fields: {
      videoUrl: createMediaUploadField({
        label: 'Video File / URL',
        mediaType: 'video',
        placeholder: 'Paste MP4, WebM, YouTube, or Vimeo URL...',
      }),
      posterUrl: createMediaUploadField({
        label: 'Poster Image',
        mediaType: 'image',
        placeholder: 'Paste poster thumbnail image URL...',
      }),
      autoplay: {
        type: 'select',
        label: 'Autoplay',
        options: VIDEO_AUTOPLAY_OPTIONS,
      },
      loop: {
        type: 'radio',
        label: 'Loop',
        options: BOOLEAN_RADIO_OPTIONS,
      },
      muted: {
        type: 'radio',
        label: 'Muted',
        options: BOOLEAN_RADIO_OPTIONS,
      },
      showControls: {
        type: 'radio',
        label: 'Show Controls',
        options: BOOLEAN_RADIO_OPTIONS,
      },
      aspectRatio: {
        type: 'select',
        label: 'Aspect Ratio',
        options: VIDEO_ASPECT_RATIO_OPTIONS,
      },
      ...surfaceStyleFields,
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        content={
          <>
            {fields.videoUrl}
            {fields.posterUrl}
          </>
        }
        appearance={
          <>
            <StyleGroup label="Media" id="video-media">
              {fields.autoplay}
              {fields.aspectRatio}
              {fields.loop}
              {fields.muted}
              {fields.showControls}
            </StyleGroup>
            <StyleGroup label="Frame" id="video-frame">
              {fields.surfaceColor}
              {fields.surfaceBorderWidth}
              {fields.surfaceBorderStyle}
              {fields.surfaceBorderColor}
              {fields.surfaceRadius}
              {fields.surfaceShadow}
            </StyleGroup>
          </>
        }
      />
    ),
    defaultProps: {
      videoUrl: '',
      posterUrl: '',
      autoplay: 'in-view',
      loop: true,
      muted: true,
      showControls: true,
      aspectRatio: '1/1',
      layout: DEFAULT_MEDIA_BLOCK_LAYOUT,
    },
    render: (props) => <VideoBlock {...props} />,
  },
  ImageUpload: {
    label: 'Image Gallery',
    fields: {
      eyebrow: { type: 'text', label: 'Eyebrow', contentEditable: true },
      title: { type: 'text', label: 'Title', contentEditable: true },
      description: { type: 'textarea', label: 'Description', contentEditable: true },
      items: {
        type: 'array',
        label: 'Images',
        getItemSummary: (item) => item.alt || 'Image Item',
        defaultItemProps: {
          imageUrl: '',
          alt: 'Law Firm Office',
          caption: 'Executive conference suite and legal research library.',
          category: 'Office',
        },
        arrayFields: {
          imageUrl: createMediaUploadField({
            label: 'Image File / URL',
            mediaType: 'image',
            placeholder: 'Paste image URL or upload file...',
          }),
          alt: { type: 'text', label: 'Title / Alt Text', contentEditable: true },
          caption: { type: 'textarea', label: 'Caption', contentEditable: true },
          category: { type: 'text', label: 'Category' },
        },
      },
      columns: {
        type: 'select',
        label: 'Columns',
        options: IMAGE_COLUMNS_OPTIONS,
      },
      aspectRatio: {
        type: 'select',
        label: 'Aspect Ratio',
        options: IMAGE_ASPECT_RATIO_OPTIONS,
      },
      objectFit: {
        type: 'radio',
        label: 'Image Fit',
        options: IMAGE_OBJECT_FIT_OPTIONS,
      },
      showCaptions: {
        type: 'radio',
        label: 'Show Captions',
        options: BOOLEAN_RADIO_OPTIONS,
      },
      enableLightbox: {
        type: 'radio',
        label: 'Lightbox on Click',
        options: BOOLEAN_RADIO_OPTIONS,
      },
      theme: {
        type: 'radio',
        label: 'Theme',
        options: MAP_THEME_OPTIONS,
      },
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        content={
          <>
            {fields.eyebrow}
            {fields.title}
            {fields.description}
            {fields.items}
          </>
        }
        appearance={
          <>
            {fields.theme}
            {fields.columns}
            {fields.aspectRatio}
            {fields.objectFit}
            {fields.showCaptions}
            {fields.enableLightbox}
          </>
        }
      />
    ),
    defaultProps: {
      eyebrow: 'VISUAL GALLERY',
      title: 'Our Offices & Legal Chambers',
      description:
        'Explore our global headquarters, arbitration chambers, and client briefing centers.',
      columns: 3,
      aspectRatio: '4/3',
      objectFit: 'cover',
      rounded: false,
      showCaptions: true,
      enableLightbox: true,
      items: [
        {
          imageUrl:
            'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1000&q=80',
          alt: 'Manhattan Executive Boardroom',
          caption: 'Primary arbitration and cross-border M&A briefing suite in New York.',
          category: 'Headquarters',
        },
        {
          imageUrl:
            'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1000&q=80',
          alt: 'Appellate Litigation Practice',
          caption: 'Dedicated trial preparation and appellate strategy team.',
          category: 'Litigation',
        },
        {
          imageUrl:
            'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1000&q=80',
          alt: 'Financial District Tower',
          caption: 'Serving institutional clients across North America, Europe, and Asia.',
          category: 'Global Presence',
        },
      ],
      theme: 'light',
      layout: { padding: '48px' },
    },
    render: (props) => <ImageBlock {...props} />,
  },

  /*
    PdfUpload: {
      label: 'PDF Document',
      fields: {
        eyebrow: { type: 'text', label: 'Eyebrow', contentEditable: true },
        title: { type: 'text', label: 'Section Title', contentEditable: true },
        description: { type: 'textarea', label: 'Description', contentEditable: true },
        pdfUrl: createMediaUploadField({
          label: 'PDF File / URL',
          mediaType: 'pdf',
          placeholder: 'Upload a .pdf file or paste document URL...',
        }),
        fileName: { type: 'text', label: 'Document File Name', contentEditable: true },
        fileSize: { type: 'text', label: 'File Size Label (e.g. 2.4 MB)' },
        pageCount: { type: 'text', label: 'Page Count Label (e.g. 18 Pages)' },
        showDownloadButton: {
          type: 'radio',
          label: 'Show Download Button',
          options: BOOLEAN_RADIO_OPTIONS,
        },
        downloadButtonLabel: { type: 'text', label: 'Download Button Label' },
        displayMode: {
          type: 'radio',
          label: 'Display Mode',
          options: PDF_DISPLAY_MODE_OPTIONS,
        },
        previewHeight: {
          type: 'select',
          label: 'Embedded Viewer Height',
          options: PDF_PREVIEW_HEIGHT_OPTIONS,
        },
        theme: {
          type: 'radio',
          label: 'Theme',
          options: MAP_THEME_OPTIONS,
        },
        layout: layoutField,
      },
      renderFields: ({ fields }) => (
        <FieldTabs layout={fields.layout}
          content={
            <>
              {fields.eyebrow}
              {fields.title}
              {fields.description}
              {fields.pdfUrl}
              {fields.fileName}
              {fields.fileSize}
              {fields.pageCount}
              {fields.downloadButtonLabel}
            </>
          }
          appearance={
            <>
              {fields.displayMode}
              {fields.previewHeight}
              {fields.showDownloadButton}
              {fields.theme}
            </>
          }
        />
      ),
      defaultProps: {
        eyebrow: 'LEGAL PUBLICATIONS & FILINGS',
        title: '2026 Corporate Governance & Regulatory Compliance Guide',
        description:
          'Review or download our comprehensive legal briefing covering SEC disclosure standards, fiduciary duties, and cross-border compliance frameworks.',
        pdfUrl: 'https://www.w3.org/WAI/ER/tests/xhtml/testfiles/resources/pdf/dummy.pdf',
        fileName: 'Corporate-Governance-Compliance-Guide-2026.pdf',
        fileSize: '1.8 MB',
        pageCount: '12 Pages',
        displayMode: 'viewer',
        previewHeight: 'md',
        showDownloadButton: true,
        downloadButtonLabel: 'Download PDF',
        theme: 'light',
        layout: { padding: '32px' },
      },
      render: (props) => <PdfBlock {...props} />,
    },
    */

  Hero: {
    ...sectionComponentConfig,
    label: 'Hero',
    defaultProps: HERO_PRESET,
    render: (props) => <SectionBlock {...props} toolbarLabel="Hero" />,
  },

  Logos: {
    ...sectionComponentConfig,
    label: 'Logo Strip',
    defaultProps: LOGOS_PRESET,
    render: (props) => <SectionBlock {...props} toolbarLabel="Logo Strip" />,
  },

  Grid: {
    label: 'Grid (legacy)',
    fields: {
      items: { type: 'slot' },
      columns: {
        type: 'select',
        label: 'Columns',
        options: [
          { label: '2 Columns', value: 2 },
          { label: '3 Columns', value: 3 },
          { label: '4 Columns', value: 4 },
        ],
      },
      gap: { type: 'number', label: 'Gap (px)', min: 0, max: 64 },
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        content={fields.items}
        appearance={
          <>
            {fields.columns}
            {fields.gap}
          </>
        }
      />
    ),
    defaultProps: {
      columns: 3,
      gap: 16,
      items: [],
      layout: DEFAULT_LAYOUT,
    },
    render: ({ columns, gap, layout, puck, items }) => {
      const className = `grid ${getGridColumnsClass(columns)}`;
      const style = { gap: `${String(gap)}px` };
      const Items = items;

      return (
        <BlockLayout layout={layout}>
          {puck.isEditing ? (
            <PuckSlot
              puck={puck}
              zone="items"
              style={style}
              className={className}
              minEmptyHeight={40}
            />
          ) : (
            <Items style={style} className={className} />
          )}
        </BlockLayout>
      );
    },
  },

  Flex: {
    label: 'Row & Stack',
    fields: {
      items: { type: 'slot' },
      direction: {
        type: 'radio',
        label: 'Direction',
        options: [
          { label: 'Row', value: 'row' },
          { label: 'Column', value: 'column' },
        ],
      },
      justify: {
        type: 'select',
        label: 'Justify',
        options: [
          { label: 'Start', value: 'start' },
          { label: 'Center', value: 'center' },
          { label: 'End', value: 'end' },
          { label: 'Space Between', value: 'between' },
        ],
      },
      alignItems: {
        type: 'select',
        label: 'Align items',
        options: [
          { label: 'Top', value: 'start' },
          { label: 'Center', value: 'center' },
          { label: 'Bottom', value: 'end' },
          { label: 'Stretch', value: 'stretch' },
        ],
      },
      gap: { type: 'number', label: 'Gap (px)', min: 0, max: 64 },
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTab label="Style">
        {fields.direction}
        {fields.justify}
        {fields.alignItems}
        {fields.gap}
      </FieldTab>
    ),
    defaultProps: {
      direction: 'row',
      justify: 'start',
      alignItems: 'stretch',
      gap: 16,
      items: [],
      layout: DEFAULT_LAYOUT,
    },
    render: (props) => <RowBlock {...props} />,
  },

  Space: {
    label: 'Space',
    fields: {
      size: {
        type: 'select',
        label: 'Size',
        options: SPACING_OPTIONS,
      },
      direction: {
        type: 'radio',
        label: 'Direction',
        options: [
          { label: 'Vertical', value: 'vertical' },
          { label: 'Horizontal', value: 'horizontal' },
        ],
      },
      sizePx: { type: 'number', label: 'Custom size (px)', min: 0, max: 400, step: 4 },
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        appearance={
          <>
            <StyleGroup label="Size" id="space-size">
              {fields.size}
              {fields.sizePx}
              {fields.direction}
            </StyleGroup>
          </>
        }
      />
    ),
    defaultProps: {
      size: '24px',
      direction: 'vertical',
      layout: DEFAULT_LAYOUT,
    },
    render: ({ size, direction, sizePx, layout }) => {
      const resolvedSize =
        typeof sizePx === 'number' && sizePx > 0
          ? `${String(Math.min(400, Math.round(sizePx)))}px`
          : size;
      return (
        <BlockLayout layout={layout}>
          <div
            style={
              direction === 'horizontal'
                ? { width: resolvedSize, height: '100%', display: 'inline-block' }
                : { height: resolvedSize, width: '100%' }
            }
          />
        </BlockLayout>
      );
    },
  },

  Heading: {
    label: 'Heading',
    fields: {
      title: { type: 'text', label: 'Title', contentEditable: true },
      level: {
        type: 'select',
        label: 'Level',
        options: [
          { label: 'H1', value: 'h1' },
          { label: 'H2', value: 'h2' },
          { label: 'H3', value: 'h3' },
        ],
      },
      align: { type: 'radio', label: 'Alignment', options: ALIGN_OPTIONS },
      color: textColorField,
      fontFamily: fontFamilyField,
      fontSizePx: fontSizePxField,
      fontWeight: fontWeightField,
      letterSpacingPx: letterSpacingField,
      lineHeight: lineHeightField,
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        content={fields.title}
        appearance={
          <>
            <StyleGroup label="Typography" id="heading-typography">
              {fields.level}
              {fields.align}
              {fields.fontFamily}
              {fields.fontSizePx}
              {fields.fontWeight}
              {fields.color}
              {fields.letterSpacingPx}
              {fields.lineHeight}
            </StyleGroup>
          </>
        }
      />
    ),
    defaultProps: {
      title: 'Section Heading',
      level: 'h2',
      align: 'left',
      layout: DEFAULT_LAYOUT,
    },
    render: ({ title, level, align, layout, ...styleProps }) => {
      const alignClass = getTextAlignClass(align);
      const style = resolveTypographyStyle(styleProps);
      return (
        <BlockLayout layout={layout}>
          {level === 'h1' && (
            <h1 className={`text-3xl font-bold text-slate-900 ${alignClass}`} style={style}>
              {title}
            </h1>
          )}
          {level === 'h2' && (
            <h2 className={`text-2xl font-bold text-slate-900 ${alignClass}`} style={style}>
              {title}
            </h2>
          )}
          {level === 'h3' && (
            <h3 className={`text-xl font-semibold text-slate-900 ${alignClass}`} style={style}>
              {title}
            </h3>
          )}
        </BlockLayout>
      );
    },
  },

  Text: {
    label: 'Text',
    fields: {
      content: { type: 'textarea', label: 'Text' },
      size: {
        type: 'select',
        label: 'Size',
        options: [
          { label: 'Small', value: 'sm' },
          { label: 'Medium', value: 'base' },
          { label: 'Large', value: 'lg' },
        ],
      },
      align: { type: 'radio', label: 'Alignment', options: ALIGN_OPTIONS },
      color: textColorField,
      fontFamily: fontFamilyField,
      fontSizePx: fontSizePxField,
      fontWeight: fontWeightField,
      letterSpacingPx: letterSpacingField,
      lineHeight: lineHeightField,
      maxWidthPx: { type: 'number', label: 'Max width (px)', min: 0 },
      textTransform: {
        type: 'select',
        label: 'Letter case',
        options: [
          { label: 'As typed', value: 'none' },
          { label: 'Uppercase', value: 'uppercase' },
        ],
      },
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        content={fields.content}
        appearance={
          <>
            <StyleGroup label="Typography" id="text-typography">
              {fields.size}
              {fields.align}
              {fields.textTransform}
              {fields.fontFamily}
              {fields.fontSizePx}
              {fields.fontWeight}
              {fields.color}
              {fields.letterSpacingPx}
              {fields.lineHeight}
              {fields.maxWidthPx}
            </StyleGroup>
          </>
        }
      />
    ),
    defaultProps: {
      content: 'Insert your text here',
      size: 'base',
      align: 'left',
      fontFamily: '',
      layout: DEFAULT_LAYOUT,
    },
    render: (props) => <InlineTextBlock {...props} />,
  },

  RichText: {
    label: 'Rich Text',
    fields: {
      richtext: { type: 'richtext', label: 'Rich text' },
      align: { type: 'radio', label: 'Alignment', options: ALIGN_OPTIONS },
      color: textColorField,
      fontFamily: fontFamilyField,
      fontSizePx: fontSizePxField,
      fontWeight: fontWeightField,
      letterSpacingPx: letterSpacingField,
      lineHeight: lineHeightField,
      layout: layoutField,
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        content={fields.richtext}
        layout={fields.layout}
        appearance={
          <StyleGroup label="Typography" id="richtext-typography">
            {fields.align}
            {fields.fontFamily}
            {fields.fontSizePx}
            {fields.fontWeight}
            {fields.color}
            {fields.letterSpacingPx}
            {fields.lineHeight}
          </StyleGroup>
        }
      />
    ),
    defaultProps: {
      richtext: '<h2>Rich Text Heading</h2><p>Add formatted body content here.</p>',
      size: 'base',
      align: 'left',
      fontSizeRem: '1rem',
      displayMode: 'block',
      layout: DEFAULT_LAYOUT,
    },
    render: (props) => (
      <InlineTextBlock
        {...props}
        content={props.richtext}
        contentPropName="richtext"
        align={props.align ?? 'left'}
        size={props.size ?? 'base'}
      />
    ),
  },

  Map: {
    label: 'Map',
    fields: {
      locationMode: {
        type: 'radio',
        label: 'Location Source',
        options: MAP_LOCATION_MODE_OPTIONS,
      },
      latitude: {
        type: 'number',
        label: 'Latitude',
        min: -90,
        max: 90,
        step: 0.0001,
      },
      longitude: {
        type: 'number',
        label: 'Longitude',
        min: -180,
        max: 180,
        step: 0.0001,
      },
      googleMapsUrl: { type: 'textarea', label: 'Google Maps Link / Embed' },
      zoom: { type: 'number', label: 'Zoom Level', min: 1, max: 20, step: 1 },
      aspectRatio: { type: 'select', label: 'Aspect Ratio', options: MAP_ASPECT_RATIO_OPTIONS },
      ...surfaceStyleFields,
      layout: layoutField,
    },
    resolveFields: (data, { fields }) => {
      const mode = data.props.locationMode === 'link' ? 'link' : 'coordinates';
      const hiddenFieldKeys = mode === 'link' ? ['latitude', 'longitude'] : ['googleMapsUrl'];
      return Object.fromEntries(
        Object.entries(fields).filter(([key]) => !hiddenFieldKeys.includes(key))
      ) as typeof fields;
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        content={
          <>
            {fields.locationMode}
            {fields.latitude}
            {fields.longitude}
            {fields.googleMapsUrl}
          </>
        }
        appearance={
          <>
            <StyleGroup label="Media" id="map-media">
              {fields.zoom}
              {fields.aspectRatio}
            </StyleGroup>
            <StyleGroup label="Frame" id="map-frame">
              {fields.surfaceColor}
              {fields.surfaceBorderWidth}
              {fields.surfaceBorderStyle}
              {fields.surfaceBorderColor}
              {fields.surfaceRadius}
              {fields.surfaceShadow}
            </StyleGroup>
          </>
        }
      />
    ),
    defaultProps: {
      locationMode: 'coordinates',
      latitude: 40.7128,
      longitude: -74.006,
      googleMapsUrl: '',
      zoom: 15,
      aspectRatio: '1/1',
      layout: DEFAULT_MEDIA_BLOCK_LAYOUT,
    },
    render: (props) => <MapBlock {...props} />,
  },

  FooterSimple: {
    ...sectionComponentConfig,
    label: 'Footer Simple',
    defaultProps: FOOTER_SIMPLE_PRESET,
    render: (props) => <SectionBlock {...props} toolbarLabel="Footer Simple" />,
  },

  Footer2: {
    ...sectionComponentConfig,
    label: 'Footer Newsletter',
    defaultProps: FOOTER_2_PRESET,
    render: (props) => <SectionBlock {...props} toolbarLabel="Footer Newsletter" />,
  },

  CTA1: {
    ...sectionComponentConfig,
    label: 'CTA Banner',
    defaultProps: CTA1_DEFAULT_PROPS,
    render: (props) => <SectionBlock {...props} toolbarLabel="CTA Banner" />,
  },

  CTA2: {
    ...sectionComponentConfig,
    label: 'CTA Split',
    defaultProps: CTA2_DEFAULT_PROPS,
    render: (props) => <SectionBlock {...props} toolbarLabel="CTA Split" />,
  },

  FAQ1: {
    ...sectionComponentConfig,
    label: 'FAQ Centered',
    defaultProps: FAQ1_DEFAULT_PROPS,
    render: (props) => <SectionBlock {...props} toolbarLabel="FAQ Centered" />,
  },

  FAQ2: {
    ...sectionComponentConfig,
    label: 'FAQ Split',
    defaultProps: FAQ2_DEFAULT_PROPS,
    render: (props) => <SectionBlock {...props} toolbarLabel="FAQ Split" />,
  },

  Stats1: {
    ...sectionComponentConfig,
    label: 'Stats Strip',
    defaultProps: STATS1_PRESET,
    render: (props) => <SectionBlock {...props} toolbarLabel="Stats Strip" />,
  },

  Stats2: {
    ...sectionComponentConfig,
    label: 'Stats Cards',
    defaultProps: STATS2_PRESET,
    render: (props) => <SectionBlock {...props} toolbarLabel="Stats Cards" />,
  },

  Feature1: {
    ...sectionComponentConfig,
    label: 'Features Grid',
    defaultProps: FEATURE1_DEFAULT_PROPS,
    render: (props) => <SectionBlock {...props} toolbarLabel="Features Grid" />,
  },

  Feature2: {
    ...sectionComponentConfig,
    label: 'Features Split',
    defaultProps: FEATURE2_DEFAULT_PROPS,
    render: (props) => <SectionBlock {...props} toolbarLabel="Features Split" />,
  },

  Contact1: {
    ...sectionComponentConfig,
    label: 'Contact Form',
    defaultProps: CONTACT1_PRESET,
    render: (props) => <SectionBlock {...props} toolbarLabel="Contact Form" />,
  },

  FloatingContact: {
    label: 'Floating Contact',
    fields: {
      items: {
        type: 'array',
        label: 'Contact buttons',
        getItemSummary: (item: { label?: string; platform?: string }) =>
          item.label || item.platform || 'Contact',
        defaultItemProps: {
          id: 'floating-new',
          platform: 'whatsapp',
          phone: '',
          href: '',
          label: 'WhatsApp',
          hiddenOnSite: false,
        },
        arrayFields: {
          platform: {
            type: 'select',
            label: 'Platform',
            options: FLOATING_CONTACT_PLATFORM_OPTIONS,
          },
          phone: { type: 'text', label: 'Phone number' },
          href: { type: 'text', label: 'URL / deep link' },
          label: { type: 'text', label: 'Label' },
          hiddenOnSite: {
            type: 'radio',
            label: 'Hide this button on site',
            options: BOOLEAN_RADIO_OPTIONS,
          },
        },
      },
      widthMode: {
        type: 'radio',
        label: 'Width',
        options: [
          { label: 'Fit to content', value: 'fit' },
          { label: 'Full width', value: 'fill' },
        ],
      },
      position: {
        type: 'select',
        label: 'Placement',
        options: [
          { label: 'Fixed to the screen', value: 'fixed' },
          { label: 'Sticks while scrolling', value: 'sticky' },
          { label: 'In normal flow', value: 'static' },
          { label: 'Offset from its spot', value: 'relative' },
          { label: 'Free position', value: 'absolute' },
        ],
      },
      insetTop: { type: 'number', label: 'Distance from top (px)' },
      insetRight: { type: 'number', label: 'Distance from right (px)' },
      insetBottom: { type: 'number', label: 'Distance from bottom (px)' },
      insetLeft: { type: 'number', label: 'Distance from left (px)' },
      zIndex: { type: 'number', label: 'Stack order' },
      layout: fitContentLayoutField,
    },
    resolveFields: (data, { fields }) => {
      if (data.props.position === 'static') {
        const next = { ...fields };
        delete next.insetTop;
        delete next.insetRight;
        delete next.insetBottom;
        delete next.insetLeft;
        delete next.zIndex;
        return next;
      }
      return fields;
    },
    renderFields: ({ fields }) => (
      <FieldTabs
        layout={fields.layout}
        content={
          <>
            {fields.items}
            {fields.widthMode}
          </>
        }
        appearance={
          <>
            {fields.position}
            {fields.insetTop}
            {fields.insetRight}
            {fields.insetBottom}
            {fields.insetLeft}
            {fields.zIndex}
          </>
        }
      />
    ),
    defaultProps: FLOATING_CONTACT_PRESET,
    render: (props) => <FloatingContactBlock {...props} />,
  },
};

function toRootThemeStyle(themeVars: unknown): CSSProperties | undefined {
  if (!themeVars || typeof themeVars !== 'object' || Array.isArray(themeVars)) {
    return undefined;
  }
  const entries = Object.entries(themeVars).filter(
    (entry): entry is [string, string] => entry[0].startsWith('--') && typeof entry[1] === 'string'
  );
  if (entries.length === 0) {
    return undefined;
  }
  const style: Record<string, string> = Object.fromEntries(entries);
  return style;
}

export const puckConfig: PuckConfig = {
  categories: puckCategories,
  components: wrapPuckComponents({
    ...puckComponents,
    ...blockComponents,
    ...widgetComponents,
  }),
  root: {
    fields: {
      title: {
        type: 'text',
        label: 'Page Title',
      },
      contentWidth: {
        type: 'select',
        label: 'Content width',
        options: PAGE_CONTENT_WIDTH_OPTIONS,
      },
    },
    defaultProps: {
      title: '',
      contentWidth: DEFAULT_PAGE_CONTENT_WIDTH,
    },
    renderFields: ({ fields }) => (
      <>
        {fields.title}
        {fields.contentWidth}
        <p className="text-[11px] leading-relaxed text-neutral-500">
          Narrows the page content column and keeps it centred; full-bleed sections stay edge to
          edge. The width only shows on screens wider than this canvas — check Preview.
        </p>
      </>
    ),
    render: ({ children, themeVars, contentWidth }) => {
      const themeStyle = toRootThemeStyle(themeVars);
      const pageStyle = resolvePageContentStyle({ contentWidth });
      return (
        <div
          style={{ ...themeStyle, ...pageStyle }}
          className="has-[[data-template-node]]:bg-paper has-[[data-template-node]]:text-ink"
        >
          {children}
        </div>
      );
    },
  },
};
