import type { ReactNode } from 'react';
import { dock } from '../../styled-system/recipes';

/** Props for {@link Dock}. */
type DockProps = {
  /** The accessible name of the region. */
  label: string;
  /** What opens above the bar, or nothing for a closed dock. */
  panel?: ReactNode;
  /** The bar's content. */
  children: ReactNode;
};

/**
 * A bar fixed to the bottom of the screen, with an optional panel above it. It is left out of print. Slot recipe `dock`.
 *
 * @param props - the name, the panel and the bar's content.
 * @returns the dock.
 */
export function Dock({ label, panel, children }: DockProps) {
  const classes = dock();
  return (
    <section data-no-print aria-label={label} className={classes.root}>
      {panel ? <div className={classes.panel}>{panel}</div> : null}
      <div className={classes.bar}>{children}</div>
    </section>
  );
}
