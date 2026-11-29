'use client';

import { useState } from 'react';
import { AppLink } from '@/components/ui/AppLink';
import type { AccordionListProps } from '@/features/puck/types/puck.types';
import { buildCssVarsStyle, cn } from '@/lib/utils';

export function AccordionListWidget({
  defaultExpandedId,
  expandLabel,
  collapseLabel,
  inlineSidePrefix = 'Lead:',
  items,
  styles,
}: AccordionListProps) {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>(
    defaultExpandedId ? { [defaultExpandedId]: true } : {}
  );
  const { classes, vars } = styles;

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <div style={buildCssVarsStyle(vars)} className={cn(classes.listWrapper)}>
      {items.map((item) => {
        const isExpanded = expandedIds[item.id] ?? false;
        const panelId = `accordion-detail-${item.id}`;

        return (
          <article key={item.id} id={item.anchorId} className={cn(classes.article)}>
            <div className={cn(classes.articleGrid)}>
              <div className={cn(classes.articleLeftCol)}>
                <div className={cn(classes.titleRow)}>
                  <span className={cn(classes.itemNumber)}>{item.number}</span>
                  <div>
                    <h3 className={cn(classes.itemTitle)}>{item.title}</h3>
                    {item.subtitle ? (
                      <p className={cn(classes.itemSubtitle)}>{item.subtitle}</p>
                    ) : null}
                  </div>
                </div>

                <div className={cn(classes.metaBox)}>
                  <p className={cn(classes.metaLabel)}>{item.metaLabel}</p>
                  <p className={cn(classes.metaText)}>{item.metaText}</p>
                </div>
              </div>

              <div className={cn(classes.articleRightCol)}>
                <p className={cn(classes.itemDescription)}>{item.description}</p>
                {item.secondaryDescription ? (
                  <p className={cn(classes.itemSecondaryDescription)}>
                    {item.secondaryDescription}
                  </p>
                ) : null}

                {isExpanded ? (
                  <div id={panelId} className={cn(classes.expandedPanel)}>
                    <div className={cn(classes.expandedGrid)}>
                      <div className={cn(classes.expandedLeftCol)}>
                        <h4 className={cn(classes.detailHeading)}>{item.detailHeading}</h4>
                        <ul className={cn(classes.bulletsList)}>
                          {item.bullets.map((bullet, idx) => (
                            <li key={idx} className={cn(classes.bulletItem)}>
                              <span aria-hidden="true" className={cn(classes.bulletMarker)}>
                                —
                              </span>
                              <span>{bullet}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className={cn(classes.expandedRightCol)}>
                        <div>
                          <p className={cn(classes.sideMetaLabel)}>{item.sideMetaLabel}</p>
                          <p className={cn(classes.sideMetaValue)}>{item.sideMetaValue}</p>
                        </div>

                        <AppLink href={item.actionHref} className={cn(classes.actionLink)}>
                          <span>{item.actionLabel}</span>
                          <span aria-hidden="true">→</span>
                        </AppLink>
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className={cn(classes.controlsRow)}>
                  <button
                    type="button"
                    onClick={() => {
                      toggleItem(item.id);
                    }}
                    aria-expanded={isExpanded}
                    aria-controls={panelId}
                    className={cn(classes.toggleButton)}
                  >
                    <span>{isExpanded ? collapseLabel : expandLabel}</span>
                    <span aria-hidden="true" className={cn(classes.toggleSymbol)}>
                      {isExpanded ? '−' : '+'}
                    </span>
                  </button>

                  <span className={cn(classes.inlineSideNote)}>
                    {inlineSidePrefix} {item.sideMetaValue}
                  </span>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
