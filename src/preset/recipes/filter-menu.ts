import { defineSlotRecipe } from '@pandacss/dev';
import { currentFill, hoverRow } from '../interaction';
import type { TypeSystem } from '../type-scale';

/**
 * The list a filter or sort menu opens: an optional find box, then one row per choice with its name and the number of
 * results it would give. The chosen row is filled. The list scrolls past `sizes.pickList`.
 */
export const filterMenu = (t: TypeSystem) => {
  const { textLine } = t;
  return defineSlotRecipe({
    className: 'filter-menu',
    slots: ['body', 'list', 'option', 'name', 'count', 'mark'],
    base: {
      body: { display: 'flex', flexDirection: 'column', gap: '2', minWidth: 'combo' },
      list: { display: 'flex', flexDirection: 'column', maxHeight: 'pickList', overflowY: 'auto' },
      option: {
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: '4',
        paddingBlock: '1',
        paddingInline: '2',
        borderRadius: 'sm',
        textAlign: 'start',
        color: 'fg.default',
        cursor: 'pointer',
        ...textLine('body', 'md'),
        ...hoverRow,
        '&[aria-pressed="true"]': { ...currentFill, fontWeight: 'medium' },
        focusVisibleRing: 'outside',
      },
      // The name takes the room the count leaves, so the count is at the end however the button lays out its content.
      name: { flex: '1 1 auto', minWidth: '0', overflowWrap: 'anywhere', textAlign: 'start' },
      // The funnel in a column heading: faint like the sort icon until a value is chosen, then full and filled.
      mark: {
        opacity: '0.4',
        transitionProperty: 'opacity',
        transitionDuration: 'fast',
        'button:hover > &': { opacity: '0.7' },
        '&[data-chosen]': { opacity: '1', fill: 'currentColor' },
      },
      count: { flexShrink: 0, color: 'fg.muted', fontVariantNumeric: 'tabular-nums' },
    },
  });
};
