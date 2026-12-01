import { type ReactNode, useRef } from 'react';
import { stickyBar } from '../../styled-system/recipes';
import { useMeasuredHeight } from '../hooks/use-measured-height';

/**
 * A bar of controls for a list, such as its search field and result count, that stays under the site header while the
 * list scrolls. It publishes its height as `--lh` and `--cb`, so a list's heading row (`DataRows`) sticks right under it
 * at every width. Recipe
 * `stickyBar`.
 *
 * @param props - the controls.
 * @returns the bar.
 */
export function StickyBar({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useMeasuredHeight(root, '--lh');
  // `--lh` is also the letter strip's, which does not stick on phones; this one is only a bar's, which does.
  useMeasuredHeight(root, '--cb');
  return (
    <div ref={root} className={stickyBar()}>
      {children}
    </div>
  );
}
