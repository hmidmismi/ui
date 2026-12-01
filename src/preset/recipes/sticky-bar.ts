import { defineRecipe } from '@pandacss/dev';
import { bleedHeading, stickBelowHeader } from '../fragments';

/**
 * A bar of controls over a list that sticks under the site header, on the page's ground so the list scrolls behind it.
 * Its controls sit in one row, centered on each other; the row wraps on a narrow screen. A list's heading sticks under it.
 */
export const stickyBar = defineRecipe({
  className: 'sticky-bar',
  base: {
    ...stickBelowHeader,
    ...bleedHeading,
    // Above a list's own sticky heading (`docked`), so the bar's suggestion list is not cut by it.
    zIndex: 'dropdown',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    columnGap: '4',
    rowGap: '2',
    paddingBlock: '2',
    background: 'canvas',
  },
});
