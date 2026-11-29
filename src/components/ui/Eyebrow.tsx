import { cn } from '@/lib/utils';

export interface EyebrowProps {
  text: string;
  withIndicators?: boolean;
  wrapperClassName?: string;
  dotClassName?: string;
  textClassName?: string;
  lineClassName?: string;
}

export function Eyebrow({
  text,
  withIndicators = false,
  wrapperClassName,
  dotClassName,
  textClassName,
  lineClassName,
}: EyebrowProps) {
  if (withIndicators) {
    return (
      <div className={cn(wrapperClassName)}>
        <span aria-hidden="true" className={cn(dotClassName)} />
        <span className={cn(textClassName)}>{text}</span>
        <span aria-hidden="true" className={cn(lineClassName)} />
      </div>
    );
  }

  return <p className={cn(textClassName)}>{text}</p>;
}
