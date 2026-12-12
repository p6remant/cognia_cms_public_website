import type { ReactNode } from 'react';
export function EditorSlotBox(props: { children?: ReactNode; [key: string]: unknown }) {
  return <>{props.children}</>;
}
