import type { CSSProperties, ReactNode } from 'react';
import type { Config, Data, Slot } from '@puckeditor/core';
import type {
  ButtonProps as CmsButtonProps,
  CTA1Props,
  CTA2Props,
  ClientPartnerProps,
  Contact1Props,
  FAQ1Props,
  FAQ2Props,
  Feature1Props,
  Feature2Props,
  FlexProps as CmsFlexProps,
  Footer2Props,
  FooterSimpleProps,
  GridProps as CmsGridProps,
  HeadingProps,
  HeroProps,
  ImageBlockProps,
  LogosProps,
  MapProps,
  RichTextProps,
  SpaceProps,
  Stats1Props,
  Stats2Props,
  TeamSliderProps,
  TextProps,
  VideoBlockProps,
} from '@/features/puck/cms/types';

export type CssVariablesMap = Record<string, string>;

export interface PuckSlotComponentProps {
  as?: ContainerHtmlTag | TextHtmlTag;
  id?: string;
  'aria-label'?: string;
  'aria-labelledby'?: string;
  'aria-hidden'?: boolean;
  style?: CSSProperties;
  className?: string;
  allow?: string[];
  disallow?: string[];
  minEmptyHeight?: CSSProperties['minHeight'] | number;
}

export type PuckSlotComponent = (props?: PuckSlotComponentProps) => ReactNode;

export interface ThemeStyleTokens {
  vars: CssVariablesMap;
  customCss?: string;
  classes: {
    body: string;
    skipLink: string;
    pageWrapper: string;
    launcherMain: string;
    launcherContainer: string;
    launcherHeader: string;
    launcherEyebrowWrapper: string;
    launcherEyebrowDot: string;
    launcherEyebrowText: string;
    launcherEyebrowLine: string;
    launcherHeading: string;
    launcherDescription: string;
    launcherHighlightText: string;
    launcherCodeText: string;
    launcherSection: string;
    launcherGrid: string;
    cardArticle: string;
    cardPreviewLink: string;
    cardPreviewOverlay: string;
    cardPreviewBox: string;
    cardPreviewScale: string;
    cardPreviewGradient: string;
    cardBadgePosition: string;
    cardBadge: string;
    cardBody: string;
    cardTopRow: string;
    cardIdentityGroup: string;
    cardEmblem: string;
    cardEmblemIcon: string;
    cardMetaLabel: string;
    cardTitle: string;
    cardTagBadge: string;
    cardDescription: string;
    cardHighlightsList: string;
    cardHighlightItem: string;
    cardHighlightDot: string;
    cardFooter: string;
    cardFooterNote: string;
    cardOpenButton: string;
    cardOpenButtonArrow: string;
  };
}

export type ContainerHtmlTag =
  | 'div'
  | 'section'
  | 'header'
  | 'footer'
  | 'main'
  | 'nav'
  | 'article'
  | 'aside'
  | 'dl'
  | 'dd'
  | 'dt'
  | 'ul'
  | 'ol'
  | 'li'
  | 'blockquote';

export interface ContainerProps {
  as?: ContainerHtmlTag;
  anchorId?: string;
  ariaLabel?: string;
  ariaLabelledBy?: string;
  ariaHidden?: boolean;
  className?: string;
  style?: CssVariablesMap;
  content?: Slot;
}

export type ContainerRenderProps = Omit<ContainerProps, 'content'> & {
  content?: PuckSlotComponent;
};

export type TextHtmlTag =
  'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div' | 'dt' | 'dd' | 'strong' | 'blockquote' | 'li';

export interface TextNodeProps {
  tag?: TextHtmlTag;
  text?: string;
  anchorId?: string;
  ariaHidden?: boolean;
  className?: string;
  style?: CssVariablesMap;
  content?: Slot;
}

export type TextNodeRenderProps = Omit<TextNodeProps, 'content'> & {
  content?: PuckSlotComponent;
};

export interface LinkNodeProps {
  href: string;
  text?: string;
  external?: boolean;
  ariaLabel?: string;
  arrow?: 'right' | 'up-right' | 'none';
  arrowClassName?: string;
  className?: string;
  style?: CssVariablesMap;
  content?: Slot;
}

export type LinkNodeRenderProps = Omit<LinkNodeProps, 'content'> & {
  content?: PuckSlotComponent;
};

export interface ImageNodeProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  wrapperClassName?: string;
  wrapperStyle?: CssVariablesMap;
  imageClassName?: string;
  overlayClassName?: string;
  overlayStyle?: CssVariablesMap;
}

export interface NavHeaderLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface NavHeaderStyles {
  vars?: CssVariablesMap;
  classes: {
    header: string;
    container: string;
    bar: string;
    brandLink: string;
    emblem: string;
    emblemIcon: string;
    brandTextCol: string;
    brandTitle: string;
    brandSubtitle: string;
    brandSecondarySubtitle: string;
    desktopNav: string;
    navLinkBase: string;
    navLinkActive: string;
    navLinkInactive: string;
    desktopActionWrapper: string;
    desktopCtaButton: string;
    mobileToggleBtn: string;
    mobileDrawer: string;
    mobileNavList: string;
    mobileNavLink: string;
    mobileNavIndex: string;
    mobileDrawerFooter: string;
    mobileAddressBox: string;
    mobileAddressSecondary: string;
    mobileCtaButton: string;
  };
}

export interface NavHeaderProps {
  brandTitle: string;
  brandSubtitle: string;
  brandSecondarySubtitle?: string;
  brandHref: string;
  brandAriaLabel: string;
  links: NavHeaderLinkItem[];
  trackedSectionIds: string[];
  ctaLabel: string;
  ctaHref: string;
  mobileCtaLabel: string;
  mobileFooterLine1: string;
  mobileFooterLine2: string;
  styles: NavHeaderStyles;
}

export interface OrbitalCardItem {
  id: string;
  number: string;
  label: string;
  href: string;
}

export interface OrbitalSlotConfig {
  positionClass: string;
  floatDelay: string;
  floatDuration: string;
}

export interface OrbitalShowcaseStyles {
  vars?: CssVariablesMap;
  classes: {
    wrapper: string;
    orbitalContainer: string;
    outerRing: string;
    innerRing: string;
    haloRing: string;
    centerHub: string;
    centerHubTopLabel: string;
    centerHubMainLabel: string;
    orbitalSlotBase: string;
    orbitalFloatWrapper: string;
    orbitalCard: string;
    orbitalCardNumber: string;
    orbitalCardTitle: string;
    mobileContainer: string;
    mobileHeaderBar: string;
    mobileHeaderTopLabel: string;
    mobileHeaderTitle: string;
    mobileHeaderLink: string;
    mobileCardsGrid: string;
    mobileCard: string;
    mobileCardNumber: string;
    mobileCardTitle: string;
  };
}

export interface OrbitalShowcaseProps {
  centerTopLabel: string;
  centerMainLabel: string;
  centerHref: string;
  mobileViewAllLabel: string;
  initialStartIndex: number;
  rotateIntervalMs: number;
  slots: OrbitalSlotConfig[];
  items: OrbitalCardItem[];
  styles: OrbitalShowcaseStyles;
}

export interface AccordionListItem {
  id: string;
  anchorId: string;
  number: string;
  title: string;
  subtitle?: string;
  metaLabel: string;
  metaText: string;
  description: string;
  secondaryDescription?: string;
  detailHeading: string;
  bullets: string[];
  sideMetaLabel: string;
  sideMetaValue: string;
  actionLabel: string;
  actionHref: string;
}

export interface AccordionListStyles {
  vars?: CssVariablesMap;
  classes: {
    listWrapper: string;
    article: string;
    articleGrid: string;
    articleLeftCol: string;
    titleRow: string;
    itemNumber: string;
    itemTitle: string;
    itemSubtitle: string;
    metaBox: string;
    metaLabel: string;
    metaText: string;
    articleRightCol: string;
    itemDescription: string;
    itemSecondaryDescription: string;
    expandedPanel: string;
    expandedGrid: string;
    expandedLeftCol: string;
    detailHeading: string;
    bulletsList: string;
    bulletItem: string;
    bulletMarker: string;
    expandedRightCol: string;
    sideMetaLabel: string;
    sideMetaValue: string;
    actionLink: string;
    controlsRow: string;
    toggleButton: string;
    toggleSymbol: string;
    inlineSideNote: string;
  };
}

export interface AccordionListProps {
  defaultExpandedId?: string;
  expandLabel: string;
  collapseLabel: string;
  inlineSidePrefix?: string;
  items: AccordionListItem[];
  styles: AccordionListStyles;
}

export interface TabbedCategoryItem {
  id: string;
  label: string;
  description: string;
}

export interface TabbedQuestionItem {
  id: string;
  categoryId: string;
  title: string;
  body: string;
  metaLabel: string;
  metaValue: string;
}

export interface TabbedAccordionStyles {
  vars?: CssVariablesMap;
  classes: {
    mainGrid: string;
    leftCol: string;
    filterHeading: string;
    tablist: string;
    tabButtonBase: string;
    tabButtonActive: string;
    tabButtonInactive: string;
    tabLabel: string;
    tabIndexBase: string;
    tabIndexActive: string;
    tabIndexInactive: string;
    scopeBox: string;
    scopeHeading: string;
    scopeDescription: string;
    rightCol: string;
    accordionList: string;
    questionItem: string;
    questionTrigger: string;
    questionTitleGroup: string;
    questionNumber: string;
    questionText: string;
    questionSymbol: string;
    answerPanel: string;
    answerText: string;
    referenceRow: string;
    referenceLabel: string;
    referenceValue: string;
    noticeCallout: string;
    noticeText: string;
    noticeStrong: string;
  };
}

export interface TabbedAccordionProps {
  filterHeading: string;
  scopeHeading: string;
  noticeStrongText: string;
  noticeBodyText: string;
  categories: TabbedCategoryItem[];
  items: TabbedQuestionItem[];
  styles: TabbedAccordionStyles;
}

export interface WebsiteHeaderProps {
  brandName: string;
  logoUrl?: string;
  navItems: Array<{
    label: string;
    href?: string;
  }>;
  ctaLabel?: string;
  showCta?: boolean;
  sticky?: boolean;
  theme?: 'light' | 'dark';
  layout?: {
    padding?: string;
  };
}

export interface HeroSlide {
  badge?: string;
  title: string;
  description?: string;
  ctaLabel?: string;
  bgImage?: string;
}

export interface HeroSliderProps {
  slides: HeroSlide[];
  showArrows?: boolean;
  showDots?: boolean;
  autoScroll?: boolean;
  autoScrollInterval?: number;
  scrollDirection?: 'left' | 'right';
  align?: 'left' | 'center' | 'right';
  theme?: 'light' | 'dark';
  layout?: {
    padding?: string;
  };
}

export type TemplatePuckComponentProps = {
  Container: ContainerProps;
  TextNode: TextNodeProps;
  LinkNode: LinkNodeProps;
  ImageNode: ImageNodeProps;
  Header: WebsiteHeaderProps;
  HeroSlider: HeroSliderProps;
  NavHeader: NavHeaderProps;
  OrbitalShowcase: OrbitalShowcaseProps;
  AccordionList: AccordionListProps;
  TabbedAccordion: TabbedAccordionProps;
  Hero: HeroProps;
  TeamSection: TeamSliderProps;
  ClientPartnerSection: ClientPartnerProps;
  VideoUpload: VideoBlockProps;
  ImageUpload: ImageBlockProps;
  Logos: LogosProps;
  Grid: Omit<CmsGridProps, 'items'> & { items?: Slot };
  Flex: Omit<CmsFlexProps, 'items'> & { items?: Slot };
  Space: SpaceProps;
  Heading: HeadingProps;
  Text: TextProps;
  RichText: RichTextProps;
  Button: CmsButtonProps;
  Map: MapProps;
  FooterSimple: FooterSimpleProps;
  Footer2: Footer2Props;
  CTA1: CTA1Props;
  CTA2: CTA2Props;
  FAQ1: FAQ1Props;
  FAQ2: FAQ2Props;
  Stats1: Stats1Props;
  Stats2: Stats2Props;
  Feature1: Feature1Props;
  Feature2: Feature2Props;
  Contact1: Contact1Props;
};

export interface TemplateRootProps {
  title?: string;
  description?: string;
}

export type TemplatePuckConfig = Config<TemplatePuckComponentProps, TemplateRootProps>;
export type TemplatePuckData = Data<TemplatePuckComponentProps, TemplateRootProps>;

export interface TemplateDocument {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  badge: string;
  location: string;
  established: string;
  highlights: string[];
  themeStyles: ThemeStyleTokens;
  puckData: TemplatePuckData;
}
