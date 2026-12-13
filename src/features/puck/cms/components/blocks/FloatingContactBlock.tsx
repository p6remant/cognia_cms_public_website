'use client';

import { type ReactNode, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import type { PuckContext } from '@puckeditor/core';
import type {
  FloatingContactItem,
  FloatingContactPlatform,
  FloatingContactProps,
} from '@/features/puck/cms/types';
import {
  FLOATING_CONTACT_BRAND,
  isExternalFloatingHref,
  isViberFloatingHref,
  resolveFloatingContactHref,
  resolveFloatingContactPlacementStyle,
  resolveFloatingContactProps,
} from '@/features/puck/cms/utils/floating-contact-utils';
import { cn } from '@/lib/utils';

type FloatingContactComponentProps = FloatingContactProps & {
  id: string;
  puck: PuckContext;
};

function WhatsAppIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.435 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function MessengerIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M12 0C5.373 0 0 4.975 0 11.111c0 3.498 1.744 6.616 4.472 8.652V24l4.086-2.242c1.09.301 2.246.464 3.442.464 6.627 0 12-4.975 12-11.111C24 4.975 18.627 0 12 0zm1.193 14.963l-3.056-3.259-5.963 3.259L10.732 8.1l3.131 3.259L19.752 8.1l-6.559 6.863z" />
    </svg>
  );
}

function ViberIcon(): ReactNode {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className="h-5 w-5 fill-current">
      <path d="M11.4 0C9.473.028 5.333.344 3.02 2.467 1.302 4.187.696 6.7.633 9.817.57 12.933.488 18.782 6.12 20.37h.01l-.006 2.426s-.038.983.61 1.183c.783.243 1.246-.5 1.995-1.304.41-.441.976-1.088 1.404-1.584 3.868.325 6.84-.419 7.177-.527.78-.252 5.197-.819 5.913-6.678.74-6.038-.36-9.855-2.345-11.573l-.003-.003C19.86 1.298 16.342.028 11.4 0zm.322 1.883c4.178.027 7.152 1.073 7.99 1.908 1.67 1.43 2.536 4.777 1.915 9.82-.587 4.78-4.07 5.084-4.735 5.297-.28.09-2.893.74-6.18.52 0 0-2.45 2.952-3.213 3.72-.252.253-.547.345-.739.297-.273-.068-.349-.39-.346-.86l.014-2.826c-4.745-1.317-4.467-6.27-4.415-8.902.052-2.633.548-4.788 2.008-6.245 1.954-1.766 5.51-2.703 7.701-2.729zm.29 2.457a.466.466 0 0 0-.013.932c2.99.043 5.512 2.444 5.586 5.654a.466.466 0 1 0 .931-.022c-.083-3.65-2.976-6.517-6.504-6.564zm.516 1.805a.466.466 0 0 0-.023.932c2.012.063 3.438 1.565 3.53 3.635a.466.466 0 1 0 .93-.042c-.11-2.502-1.912-4.45-4.437-4.525zm.43 1.796a.466.466 0 0 0-.051.93c.882.064 1.416.652 1.466 1.552a.466.466 0 1 0 .93-.052c-.075-1.361-.983-2.326-2.345-2.43zM8.316 5.47c-.305 0-.606.103-.884.33-.502.412-1.264 1.182-1.525 1.964-.26.782.025 1.787.482 2.662.775 1.482 1.662 2.707 2.86 3.904 1.196 1.198 2.42 2.084 3.903 2.86.875.456 1.88.74 2.662.481.782-.26 1.552-1.023 1.964-1.525.454-.554.442-1.158-.038-1.588-.479-.43-1.488-1.161-2.16-1.576-.672-.415-1.337-.156-1.613.218-.275.374-.623.733-.623.733s-.456.373-1.242-.14c-.786-.513-1.745-1.448-2.257-2.234-.513-.786-.14-1.242-.14-1.242s.359-.348.733-.623c.374-.276.633-.941.218-1.613-.415-.672-1.146-1.681-1.576-2.16-.215-.24-.495-.357-.76-.357z" />
    </svg>
  );
}

const PLATFORM_ICON: Record<FloatingContactPlatform, () => ReactNode> = {
  whatsapp: WhatsAppIcon,
  messenger: MessengerIcon,
  viber: ViberIcon,
};

function ContactButton({ item, href }: { item: FloatingContactItem; href: string | null }) {
  const brand = FLOATING_CONTACT_BRAND[item.platform];
  const Icon = PLATFORM_ICON[item.platform];
  const label = item.label?.trim() || brand.label;
  const className = cn(
    'inline-flex h-12 w-12 items-center justify-center rounded-full text-white shadow-md transition hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white'
  );
  const style = { backgroundColor: brand.background };

  if (!href) {
    return (
      <span className={className} style={style} title={label} aria-label={label}>
        <Icon />
      </span>
    );
  }

  const external = isExternalFloatingHref(href);
  const isViber = isViberFloatingHref(href);

  return (
    <a
      href={href}
      className={className}
      style={style}
      title={label}
      aria-label={label}
      target={external ? '_blank' : isViber ? '_top' : undefined}
      rel={external ? 'noopener noreferrer' : undefined}
    >
      <Icon />
    </a>
  );
}

function FloatingContactStack({ items }: { items: FloatingContactItem[] }) {
  const rendered = items
    .filter((item) => item.hiddenOnSite !== true)
    .map((item) => {
      const href = resolveFloatingContactHref(item);
      if (!href) return null;
      return <ContactButton key={item.id} item={item} href={href} />;
    });

  return <div className="flex flex-col-reverse items-center gap-3">{rendered}</div>;
}

/**
 * Fixed bottom-right messaging FAB stack for the published site. Portals to
 * `ownerDocument.body` so ancestor overflow/transform cannot break
 * `position: fixed`, while still docking correctly inside iframe previews.
 */
function FloatingContactPublic(props: FloatingContactProps) {
  const hostRef = useRef<HTMLSpanElement>(null);
  const [portalTarget, setPortalTarget] = useState<HTMLElement | null>(null);
  const [suppressChrome, setSuppressChrome] = useState(false);
  const resolved = resolveFloatingContactProps(props);

  // Resolve the body of the document that hosts this block. Template preview
  // portals Puck into an iframe; using the parent `document.body` would dock
  // the FAB stack on the CMS chrome instead of inside the preview frame.
  // Workspace/template *cards* also share the CMS document — never portal
  // (or show) fixed FABs from those thumbnails.
  useLayoutEffect(() => {
    const host = hostRef.current;
    if (!host) {
      return;
    }
    if (host.closest('[data-cms-card-preview]')) {
      setSuppressChrome(true);
      setPortalTarget(null);
      return;
    }
    setSuppressChrome(false);
    setPortalTarget(host.ownerDocument.body);
  }, []);

  if (resolved.hiddenOnSite) {
    return null;
  }
  if (resolved.visibleItems.length === 0) {
    return null;
  }

  const placementStyle = resolveFloatingContactPlacementStyle(resolved);
  const stack = (
    <div
      data-cms-floating-contact="true"
      className="cms-floating-contact-root"
      style={placementStyle}
    >
      <FloatingContactStack items={resolved.items} />
    </div>
  );

  // Portal to the host document body so ancestor overflow/transform cannot
  // turn `position: fixed` into page-bottom placement, while still docking
  // correctly inside iframe preview documents.
  return (
    <>
      <span ref={hostRef} hidden aria-hidden="true" data-cms-floating-contact-host="" />
      {!suppressChrome && portalTarget ? createPortal(stack, portalTarget) : null}
    </>
  );
}

/**
 * Fixed quick-contact FAB stack (WhatsApp, Messenger, Viber). Public template
 * only renders the published/preview path — editor chrome lives in the CMS.
 */
export function FloatingContactBlock(props: FloatingContactComponentProps) {
  return <FloatingContactPublic {...props} />;
}
