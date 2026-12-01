import { defineSlotRecipe } from '@pandacss/dev';
import { ruleAbove, ruleBelow } from '../fragments';
import { currentFill, hoverRow } from '../interaction';
import type { TypeSystem } from '../type-scale';

/**
 * An app layout: a sidebar of grouped navigation beside a top bar and the page. The sidebar is `sizes.shellSide` wide and
 * stays in view; the top bar is `sizes.shellTop` high and stays at the top of the page's column. Below `md` the sidebar
 * stacks above the page. The current link is the one with `aria-current="page"`.
 */
export const appShell = (t: TypeSystem) => {
  const { textSize, textLine } = t;
  return defineSlotRecipe({
    className: 'app-shell',
    slots: ['root', 'side', 'brand', 'nav', 'navGroup', 'group', 'link', 'count', 'foot', 'column', 'top', 'main'],
    base: {
      root: {
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'token(sizes.shellSide) minmax(0, 1fr)' },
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
        height: 'shellTop',
        paddingInline: '4',
        fontWeight: 'semibold',
        ...textSize('body', 'lg'),
        ...ruleBelow,
      },
      nav: {
        display: { base: 'flex', md: 'grid' },
        flexWrap: 'wrap',
        columnGap: '4',
        gap: '1',
        padding: '2',
      },
      navGroup: {
        display: { base: 'flex', md: 'grid' },
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '1',
        '&:not(:first-child)': { paddingBlockStart: { base: '0', md: '3' } },
      },
      group: {
        paddingInline: '2',
        paddingBlockEnd: '1',
        color: 'fg.subtle',
        fontWeight: 'medium',
        textTransform: 'uppercase',
        letterSpacing: 'wordmark',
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
        '&[aria-current="page"]': { ...currentFill, color: 'accent', fontWeight: 'medium' },
      },
      count: {
        marginInlineStart: 'auto',
        paddingInline: '1',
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
        gap: '2',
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
        height: 'shellTop',
        paddingInline: { base: '4', md: '8' },
        background: 'canvas',
        // The last control sits at the end edge; anything before it, such as a search, stays at the start.
        '& > :last-child': { marginInlineStart: 'auto' },
        ...ruleBelow,
      },
      main: { paddingInline: { base: '4', md: '8' }, paddingBlockStart: '6', paddingBlockEnd: '12', minWidth: '0' },
    },
  });
};
