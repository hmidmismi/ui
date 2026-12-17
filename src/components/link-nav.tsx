import type { ReactNode } from 'react';
import { linkNav } from '../../styled-system/recipes';

/**
 * A row of links that choose one of a group, such as a letter, a decade or a section; the current one is marked. Recipe
 * `linkNav`.
 *
 * @param props - the navigation's accessible name and the links, whose class names come from {@link linkNavClass}.
 * @returns the navigation.
 */
export function LinkNav({
  label,
  align,
  ruled = true,
  children,
}: {
  label: string;
  /** `end` puts the links at the end of the row. */
  align?: 'start' | 'end';
  /** Draws a rule under the row. Turn it off when the row sits inside one that has the rule. */
  ruled?: boolean;
  children: ReactNode;
}) {
  return (
    <nav aria-label={label} className={linkNav({ align, ruled }).root}>
      {children}
    </nav>
  );
}

/**
 * The class name for a link inside a {@link LinkNav}.
 *
 * @param current - whether the link is for the one being shown.
 * @returns the class name.
 */
export function linkNavClass(current: boolean) {
  return linkNav({ current }).link;
}
