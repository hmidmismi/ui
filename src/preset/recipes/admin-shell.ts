import { defineSlotRecipe } from '@pandacss/dev';
import { ruleAbove, ruleBelow } from '../fragments';
import { currentFill, hoverRow } from '../interaction';
import type { TypeSystem } from '../type-scale';

/**
 * The admin shell: a sidebar of grouped navigation beside a top bar and the page. The sidebar is `sizes.adminSide`
 * wide and stays in view; the top bar is `sizes.adminTop` high and stays at the top of the page's column. The current
 * link is the one with `aria-current="page"`.
 */
export const adminShell = (t: TypeSystem) => {
  const { textSize, textLine } = t;
  return defineSlotRecipe({
    className: 'admin-shell',
    slots: ['root', 'side', 'brand', 'nav', 'navGroup', 'group', 'link', 'count', 'foot', 'column', 'top', 'main'],
    base: {
      root: {
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'token(sizes.adminSide) minmax(0, 1fr)' },
        minHeight: '100dvh',
        background: 'canvas',
        color: 'fg.default',
      },
      side: {
        alignSelf: { base: 'start', md: 'stretch' },
        position: { base: 'static', md: 'sticky' },
        top: '0',
        height: { base: 'auto', md: '100dvh' },
        display: 'flex',
        flexDirection: 'column',
        overflow: 'auto',
        // The rule at the end edge is an inset shadow, so it takes no width (see `../grid`).
        boxShadow: {
          base: 'inset 0 calc(-1 * token(borderWidths.hairline)) 0 token(colors.border)',
          md: 'inset calc(-1 * token(borderWidths.hairline)) 0 0 token(colors.border)',
        },
      },
      brand: {
        display: 'flex',
        alignItems: 'center',
        height: 'adminTop',
        paddingInline: '5',
        fontWeight: 'semibold',
        ...textSize('body', 'lg'),
        ...ruleBelow,
      },
      nav: {
        display: { base: 'flex', md: 'grid' },
        flexWrap: 'wrap',
        columnGap: '4',
        gap: '0.5',
        padding: '3',
      },
      navGroup: {
        display: { base: 'flex', md: 'grid' },
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '0.5',
        '&:not(:first-child)': { paddingBlockStart: { base: '0', md: '3.5' } },
      },
      group: {
        paddingInline: '2',
        paddingBlockEnd: '1.5',
        color: 'fg.subtle',
        fontWeight: 'medium',
        textTransform: 'uppercase',
        letterSpacing: 'wider',
        ...textSize('body', 'sm'),
      },
      link: {
        display: 'flex',
        alignItems: 'center',
        gap: '2',
        height: 'control.sm',
        paddingInline: '2',
        borderRadius: 'sm',
        color: 'fg.muted',
        ...textLine('body', 'md'),
        ...hoverRow,
        '&[aria-current="page"]': {
          ...currentFill,
          color: 'accent',
          fontWeight: 'medium',
        },
      },
      count: {
        marginInlineStart: 'auto',
        paddingInline: '1.5',
        borderRadius: 'full',
        background: 'gray.surface.bg.hover',
        color: 'fg.muted',
        ...textSize('body', 'xs'),
      },
      foot: {
        marginBlockStart: 'auto',
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        justifyContent: 'space-between',
        gap: '2.5',
        padding: '4',
        color: 'fg.subtle',
        ...ruleAbove,
        ...textSize('body', 'sm'),
      },
      column: { minWidth: '0' },
      top: {
        position: 'sticky',
        top: '0',
        zIndex: 'docked',
        display: 'flex',
        alignItems: 'center',
        gap: '4',
        height: 'adminTop',
        paddingInline: { base: '4', md: '8' },
        background: 'canvas',
        // The last control sits at the end edge; anything before it, such as a search, stays at the start.
        '& > :last-child': { marginInlineStart: 'auto' },
        ...ruleBelow,
      },
      main: { paddingInline: { base: '4', md: '8' }, paddingBlockStart: '6', paddingBlockEnd: '16', minWidth: '0' },
    },
  });
};
