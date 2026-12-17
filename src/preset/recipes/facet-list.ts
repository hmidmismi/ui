import { defineSlotRecipe } from '@pandacss/dev';
import { accentRing, ruleBelow, squareToggle } from '../fragments';
import { hoverRow } from '../interaction';
import type { TypeSystem } from '../type-scale';

/**
 * One facet of a list: a column of checkbox rows, each the value's name and the number of results it gives, then a
 * "Show all" button. A find box (the list filter) comes first in a long one.
 */
export const facetList = (t: TypeSystem) => {
  const { textSize, viewportHeight } = t;
  /** Where the side panel sticks, under the site header and the list's bar. */
  const stuckAt = 'var(--bh, token(sizes.bar)) + var(--ut, 0px) + var(--lh, 0px) + token(spacing.6)';
  return defineSlotRecipe({
    className: 'facet-list',
    slots: ['root', 'list', 'option', 'box', 'name', 'count', 'more', 'panel', 'head', 'bar', 'mark', 'barLabel', 'barCount', 'body', 'side', 'main'],
    base: {
      root: { display: 'flex', flexDirection: 'column', gap: '2', alignItems: 'stretch' },
      list: { display: 'flex', flexDirection: 'column', listStyle: 'none', margin: '0', padding: '0' },
      option: {
        display: 'flex',
        alignItems: 'baseline',
        gap: '2',
        paddingBlock: '1',
        paddingInline: '2',
        marginInlineStart: '-2',
        borderRadius: 'sm',
        cursor: 'pointer',
        color: 'fg.default',
        ...textSize('body', 'md'),
        ...hoverRow,
      },
      box: { flexShrink: 0, width: 'glyph', height: 'glyph', accentColor: 'accent', cursor: 'pointer', alignSelf: 'center' },
      name: { flex: '1 1 auto', minWidth: '0', overflowWrap: 'anywhere' },
      count: { flexShrink: 0, color: 'secondary', fontVariantNumeric: 'tabular-nums' },
      more: {
        alignSelf: 'flex-start',
        color: 'fg.muted',
        cursor: 'pointer',
        ...textSize('body', 'sm'),
        transitionProperty: 'color',
        transitionDuration: 'fast',
        _hover: { color: 'accent' },
        focusVisibleRing: 'outside',
      },
      // The panel the facets sit in: a bar that opens and closes them, and under it the facets beside the content.
      // `--facets-beside` tells the component whether the facets fit beside the content, at this stylesheet's own
      // breakpoint, which a project can change.
      panel: { display: 'flex', flexDirection: 'column', gap: '4', '--facets-beside': { base: '0', md: '1' } },
      // The bar and whatever trails it on one row, such as the pages of the list, over one rule.
      head: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        columnGap: '4',
        paddingBlock: '2',
        ...ruleBelow,
        '& > button': { alignSelf: 'center' },
      },
      bar: {
        alignSelf: 'flex-start',
        display: 'inline-flex',
        alignItems: 'center',
        columnGap: '3',
        cursor: 'pointer',
        color: 'fg.default',
        ...textSize('body', 'md'),
        fontWeight: 'medium',
        focusVisibleRing: 'outside',
        '&:hover [data-open], &:hover > span:first-of-type': { color: 'accent', boxShadow: accentRing },
      },
      mark: squareToggle,
      barLabel: {},
      barCount: { color: 'secondary', fontVariantNumeric: 'tabular-nums' },
      body: {
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr)',
        columnGap: '8',
        rowGap: '6',
        alignItems: 'start',
        '&[data-open="true"]': {
          gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'token(sizes.sidebar) minmax(0, 1fr)' },
        },
      },
      side: {
        display: 'flex',
        flexDirection: 'column',
        gap: '6',
        position: { base: 'static', md: 'sticky' },
        top: `calc(${stuckAt})`,
        // Taller than the screen, it scrolls in place (and only while the pointer is over it) instead of being cut off.
        maxHeight: { base: 'none', md: `calc(${viewportHeight('100')} - ${stuckAt})` },
        overflowY: { base: 'visible', md: 'auto' },
        overflowX: { base: 'visible', md: 'hidden' },
        // Room at the end for a scroll bar of any width, so it never covers a count; and one inset at the start for the rows' hover fill.
        paddingInlineStart: { base: '0', md: '2' },
        paddingInlineEnd: { base: '0', md: '5' },
        marginInlineStart: { base: '0', md: '-2' },
        overscrollBehavior: 'contain',
        scrollbarWidth: 'thin',
      },
      main: { minWidth: '0' },
    },
  });
};
