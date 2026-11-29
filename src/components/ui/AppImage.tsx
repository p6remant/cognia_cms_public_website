import Image from 'next/image';
import { cn } from '@/lib/utils';

export interface AppImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  priority?: boolean;
  sizes?: string;
  className?: string;
}

export function AppImage({
  src,
  alt,
  fill = true,
  width,
  height,
  priority = false,
  sizes = '100vw',
  className,
}: AppImageProps) {
  if (fill) {
    return (
      <Image src={src} alt={alt} fill priority={priority} sizes={sizes} className={cn(className)} />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      width={width ?? 800}
      height={height ?? 600}
      priority={priority}
      sizes={sizes}
      className={cn(className)}
    />
  );
}
