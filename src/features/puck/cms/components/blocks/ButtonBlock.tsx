import { useCallback, useRef, useState } from 'react';
import { type PuckContext } from '@puckeditor/core';
import { BlockLayout } from '@/features/puck/cms/components/BlockLayout';
import { ButtonBlockToolbar } from '@/features/puck/cms/components/blocks/ButtonBlockToolbar';
import { ButtonLabelEditor } from '@/features/puck/cms/components/blocks/ButtonLabelEditor';
import { ButtonContent, ButtonSurface } from '@/features/puck/cms/components/blocks/ButtonSurface';
import { FloatingBlockToolbar } from '@/features/puck/cms/components/FloatingBlockToolbar';
import {
  getButtonAlignClass,
  resolveButtonClasses,
  resolveButtonStyle,
} from '@/features/puck/cms/config/button-styles';
import { useBlockClickSelection } from '@/features/puck/cms/hooks/useBlockClickSelection';
import { useBlockDoubleClick } from '@/features/puck/cms/hooks/useBlockDoubleClick';
import { useBlockPropsUpdater } from '@/features/puck/cms/hooks/useBlockPropsUpdater';
import { useBlockToolbarActions } from '@/features/puck/cms/hooks/useBlockToolbarActions';
import { useSelectedBlockToolbar } from '@/features/puck/cms/hooks/useSelectedBlockToolbar';
import type { ButtonProps } from '@/features/puck/cms/types';
import { resolveButtonDestination } from '@/features/puck/cms/utils/button-utils';
import { cn } from '@/lib/utils';

type ButtonBlockComponentProps = ButtonProps & {
  id: string;
  puck: PuckContext;
};

function ButtonBlockEditor({
  id,
  label,
  icon,
  iconPosition,
  variant,
  color,
  size,
  borderRadius,
  align,
  action,
  href,
  target,
  anchorId,
  fontSizePx,
  fontWeight,
  letterSpacingPx,
  textColor,
  backgroundColor,
  fullWidth = false,
  layout,
}: Omit<ButtonBlockComponentProps, 'puck'>) {
  const rootRef = useRef<HTMLDivElement>(null);
  const updateProps = useBlockPropsUpdater(id);
  const { isToolbarOpen, closeToolbar, openToolbar, selectBlock } = useSelectedBlockToolbar(id);
  const { canDuplicate, canDelete, duplicateBlock, deleteBlock } = useBlockToolbarActions(id);
  const [isEditingLabel, setIsEditingLabel] = useState(false);

  const destination = resolveButtonDestination({ action, href, anchorId });

  const activate = useCallback(() => {
    selectBlock();
    openToolbar();
  }, [openToolbar, selectBlock]);

  useBlockClickSelection({ rootRef, onActivate: activate, activateOnInteractive: true });
  useBlockDoubleClick(rootRef, () => {
    activate();
    setIsEditingLabel(true);
  });

  const commitLabel = (nextLabel: string) => {
    updateProps({ label: nextLabel || 'Button' });
    setIsEditingLabel(false);
  };

  return (
    <BlockLayout layout={layout}>
      <div ref={rootRef} className={cn('flex w-full', getButtonAlignClass(align))}>
        {isEditingLabel ? (
          <div
            className={cn(
              resolveButtonClasses({ variant, size, borderRadius }),
              fullWidth && 'w-full',
              'cursor-text'
            )}
            style={resolveButtonStyle({
              label,
              icon,
              iconPosition,
              variant,
              color,
              size,
              borderRadius,
              align,
              fontSizePx,
              fontWeight,
              letterSpacingPx,
              textColor,
              backgroundColor,
            })}
          >
            <ButtonContent
              label={label}
              icon={icon}
              iconPosition={iconPosition}
              size={size}
              content={
                <ButtonLabelEditor
                  value={label}
                  fallback="Button"
                  onCommit={commitLabel}
                  onCancel={() => {
                    setIsEditingLabel(false);
                  }}
                />
              }
            />
          </div>
        ) : (
          <ButtonSurface
            as={destination.as}
            href={destination.href || undefined}
            target={target}
            label={label}
            icon={icon}
            iconPosition={iconPosition}
            variant={variant}
            color={color}
            size={size}
            borderRadius={borderRadius}
            align={align}
            fullWidth={fullWidth}
          />
        )}

        <FloatingBlockToolbar
          anchorRef={rootRef}
          open={isToolbarOpen}
          onClose={closeToolbar}
          ariaLabel="Button settings"
          label="Button"
          componentId={id}
          onDuplicate={canDuplicate ? duplicateBlock : undefined}
          onDelete={canDelete ? deleteBlock : undefined}
        >
          <ButtonBlockToolbar
            variant={variant}
            color={color}
            size={size}
            borderRadius={borderRadius}
            fullWidth={fullWidth}
            showLinkControls
            action={action}
            href={href}
            target={target}
            anchorId={anchorId}
            onChange={(patch) => {
              updateProps(patch);
            }}
          />
        </FloatingBlockToolbar>
      </div>
    </BlockLayout>
  );
}

/**
 * Basic Button block: navigates by link or anchor (or does nothing), styles
 * itself from the shared button tokens, and edits its label inline.
 */
export function ButtonBlock({ puck, ...props }: ButtonBlockComponentProps) {
  const destination = resolveButtonDestination(props);

  if (!puck.isEditing) {
    return (
      <BlockLayout layout={props.layout}>
        <div className={cn('flex w-full', getButtonAlignClass(props.align))}>
          <ButtonSurface
            as={destination.as}
            href={destination.href || undefined}
            target={props.target}
            label={props.label}
            icon={props.icon}
            iconPosition={props.iconPosition}
            variant={props.variant}
            color={props.color}
            size={props.size}
            borderRadius={props.borderRadius}
            align={props.align}
            fontSizePx={props.fontSizePx}
            fontWeight={props.fontWeight}
            letterSpacingPx={props.letterSpacingPx}
            textColor={props.textColor}
            backgroundColor={props.backgroundColor}
            fullWidth={props.fullWidth}
          />
        </div>
      </BlockLayout>
    );
  }

  return <ButtonBlockEditor {...props} />;
}
