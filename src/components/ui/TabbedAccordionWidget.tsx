'use client';

import { useState } from 'react';
import type { TabbedAccordionProps } from '@/features/puck/types/puck.types';
import { buildCssVarsStyle, cn } from '@/lib/utils';

export function TabbedAccordionWidget({
  filterHeading,
  scopeHeading,
  noticeStrongText,
  noticeBodyText,
  categories,
  items,
  styles,
}: TabbedAccordionProps) {
  const initialCategoryId = categories[0]?.id ?? '';
  const [selectedCategoryId, setSelectedCategoryId] = useState<string>(initialCategoryId);
  const [openItemId, setOpenItemId] = useState<string | null>(
    items.find((item) => item.categoryId === initialCategoryId)?.id ?? null
  );
  const { classes, vars } = styles;

  const activeCategory = categories.find((c) => c.id === selectedCategoryId) ?? categories[0];

  const filteredItems = items.filter((item) => item.categoryId === selectedCategoryId);

  const handleCategoryChange = (categoryId: string) => {
    setSelectedCategoryId(categoryId);
    const firstInCat = items.find((item) => item.categoryId === categoryId);
    setOpenItemId(firstInCat ? firstInCat.id : null);
  };

  const toggleItem = (itemId: string) => {
    setOpenItemId((prev) => (prev === itemId ? null : itemId));
  };

  if (categories.length === 0) {
    return null;
  }

  return (
    <div style={buildCssVarsStyle(vars)} className={cn(classes.mainGrid)}>
      <div className={cn(classes.leftCol)}>
        <p className={cn(classes.filterHeading)}>{filterHeading}</p>
        <div
          role="tablist"
          aria-label="Frequently asked question topics"
          className={cn(classes.tablist)}
        >
          {categories.map((category, idx) => {
            const isSelected = category.id === selectedCategoryId;
            return (
              <button
                key={category.id}
                type="button"
                role="tab"
                id={`faq-tab-${category.id}`}
                aria-selected={isSelected}
                aria-controls={`faq-panel-${category.id}`}
                onClick={() => {
                  handleCategoryChange(category.id);
                }}
                className={cn(
                  classes.tabButtonBase,
                  isSelected ? classes.tabButtonActive : classes.tabButtonInactive
                )}
              >
                <span className={cn(classes.tabLabel)}>{category.label}</span>
                <span
                  className={cn(
                    classes.tabIndexBase,
                    isSelected ? classes.tabIndexActive : classes.tabIndexInactive
                  )}
                >
                  0{idx + 1}
                </span>
              </button>
            );
          })}
        </div>

        <div className={cn(classes.scopeBox)}>
          <p className={cn(classes.scopeHeading)}>{scopeHeading}</p>
          <p className={cn(classes.scopeDescription)}>{activeCategory.description}</p>
        </div>
      </div>

      <div
        role="tabpanel"
        id={`faq-panel-${activeCategory.id}`}
        aria-labelledby={`faq-tab-${activeCategory.id}`}
        className={cn(classes.rightCol)}
      >
        <div className={cn(classes.accordionList)}>
          {filteredItems.map((item, idx) => {
            const isOpen = openItemId === item.id;
            const answerId = `faq-answer-${item.id}`;
            const triggerId = `faq-trigger-${item.id}`;

            return (
              <div key={item.id} className={cn(classes.questionItem)}>
                <h3>
                  <button
                    type="button"
                    id={triggerId}
                    aria-expanded={isOpen}
                    aria-controls={answerId}
                    onClick={() => {
                      toggleItem(item.id);
                    }}
                    className={cn(classes.questionTrigger)}
                  >
                    <div className={cn(classes.questionTitleGroup)}>
                      <span className={cn(classes.questionNumber)}>0{idx + 1}</span>
                      <span className={cn(classes.questionText)}>{item.title}</span>
                    </div>
                    <span aria-hidden="true" className={cn(classes.questionSymbol)}>
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                </h3>

                {isOpen ? (
                  <div
                    id={answerId}
                    role="region"
                    aria-labelledby={triggerId}
                    className={cn(classes.answerPanel)}
                  >
                    <p className={cn(classes.answerText)}>{item.body}</p>
                    <div className={cn(classes.referenceRow)}>
                      <span className={cn(classes.referenceLabel)}>{item.metaLabel}</span>
                      <span className={cn(classes.referenceValue)}>{item.metaValue}</span>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>

        <div className={cn(classes.noticeCallout)}>
          <p className={cn(classes.noticeText)}>
            <strong className={cn(classes.noticeStrong)}>{noticeStrongText}</strong>{' '}
            {noticeBodyText}
          </p>
        </div>
      </div>
    </div>
  );
}
