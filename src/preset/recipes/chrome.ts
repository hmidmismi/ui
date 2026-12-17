import { defineSlotRecipe } from '@pandacss/dev';
import {
  boxed,
  ringed,
  ruleAbove,
  ruleBelow,
  scrollRow,
  siteInset,
  stickBelowHeader,
} from '../fragments';
import { currentMark, hoverAccent } from '../interaction';
import type { TypeSystem } from '../type-scale';
import { responsive } from '../type-scale';

/**
 * The sticky bar of jump pills under the header (Rev 19 §5.5): 14/20 pills with a hairline border, muted; the current
 * section's pill is inverted. It sticks at `--bh`, the height of the header bar, and scrolls sideways on phones.
 */
export const jumpNav = (t: TypeSystem) => {
  const { textSize, lineCentered, textLine } = t;
  return defineSlotRecipe({
    className: 'jump-nav',
    slots: ['root', 'bar', 'link', 'compact', 'compactTitle', 'compactMeta'],
    base: {
      root: {
        ...stickBelowHeader,
        zIndex: 'docked',
        display: 'flex',
        flexDirection: 'column',
        marginBlockStart: '2',
        background: 'canvas',
        ...ruleBelow,
      },
      bar: {
        ...scrollRow,
        gap: '2',
        paddingBlock: '3',
      },
      compact: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'baseline',
        columnGap: 'rhythm.item',
        paddingBlockStart: '3',
      },
      compactTitle: {
        fontFamily: 'display',
        color: 'fg.default',
        ...textLine('display', 'xl'),
      },
      compactMeta: { color: 'fg.muted', ...textLine('body', 'md') },
      link: {
        ...boxed,
        display: 'inline-flex',
        alignItems: 'center',
        flexShrink: 0,
        height: 'control.md',
        paddingInline: '4',
        borderRadius: 'full',
        color: 'fg.muted',
        ...textSize('body', 'md'),
        ...lineCentered('body', 'md', {
          height: 'token(sizes.control.md)',
          top: 'token(borderWidths.hairline)',
          bottom: 'token(borderWidths.hairline)',
        }),
        whiteSpace: 'nowrap',
        transitionProperty: 'background-color, border-color, color',
        transitionDuration: 'fast',
        _hover: { borderColor: 'fg.default', color: 'fg.default' },
        '&[aria-current="true"]': {
          background: 'fg.default',
          borderColor: 'fg.default',
          color: 'canvas',
        },
      },
    },
  });
};

/** The breadcrumb trail. */
export const breadcrumbs = (t: TypeSystem) => {
  const { textSize, textLine, lineMargins } = t;
  return defineSlotRecipe({
    className: 'breadcrumbs',
    slots: ['root', 'list', 'item', 'link', 'plain', 'current'],
    base: {
      root: {
        marginBlockEnd: { base: '6', md: '12' },
        ...textSize('body', 'md'),
        color: 'fg.muted',
      },
      list: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2' },
      item: {
        display: 'flex',
        alignItems: 'center',
        gap: '2',
        minWidth: '0',
        '&:not(:first-child)::before': {
          content: '"/"',
          color: 'fg.subtle',
          ...lineMargins('body', 'md'),
        },
      },
      link: { color: 'fg.muted', _hover: { color: 'fg.default' }, ...textLine('body', 'md') },
      plain: { color: 'fg.muted', ...textLine('body', 'md') },
      current: {
        ...lineMargins('body', 'md'),
        color: 'fg.default',
        fontWeight: 'medium',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        maxWidth: 'crumb',
      },
    },
  });
};

/**
 * The site header: one grid for the utility links, the wordmark, the browse tabs, the signed-in institution block and
 * the theme button, so each is a single element that moves between placements by grid area.
 *
 * - From 640px: row 1 is the utility row (links at the end); row 2 is the bar (wordmark, tabs, institution block, theme
 *   button).
 * - Below 640px: row 1 holds the institution block at the start and the links; row 2 the wordmark and the theme button;
 *   row 3 the tabs under a hairline, scrolling sideways. There is no menu button.
 *
 * The whole header is sticky with a negative `top` equal to the utility row's height, so the utility row scrolls away
 * and the bar stays. The hairline under the utility row is drawn by the header's background at that height. Variant
 * `signedIn` says whether the institution block is present, so the phone grid gives it a column only when it is.
 */
export const siteNav = (t: TypeSystem) => {
  const { textSize, textLine } = t;
  return defineSlotRecipe({
    className: 'site-nav',
    staticCss: ['*'],
    slots: [
      'root',
      'utility',
      'wordmark',
      'tabs',
      'tab',
      'institution',
      'institutionIcon',
      'signedIn',
      'name',
      'themeButton',
    ],
    base: {
      root: {
        position: 'sticky',
        top: 'calc(-1 * token(sizes.utility) + token(borderWidths.hairline) + var(--ut, 0px))',
        transitionProperty: 'top',
        transitionDuration: 'slower',
        transitionTimingFunction: 'ease-in-out',
        zIndex: 'sticky',
        display: 'grid',
        alignItems: 'center',
        gridTemplateRows: {
          base: 'token(sizes.utility) minmax(token(sizes.barCompact), auto) auto',
          sm: 'token(sizes.utility) minmax(token(sizes.bar), auto)',
        },
        background: 'canvas',
        backgroundImage:
          'linear-gradient(to bottom, transparent calc(token(sizes.utility) - token(borderWidths.hairline)), token(colors.border) calc(token(sizes.utility) - token(borderWidths.hairline)), token(colors.border) token(sizes.utility), transparent token(sizes.utility))',
        ...siteInset,
        ...ruleBelow,
      },
      // The utility row holds whatever the app puts in it (a status, a language select, a button), in a line.
      utility: {
        gridArea: 'links',
        alignSelf: 'stretch',
        minWidth: '0',
        display: 'flex',
        alignItems: 'center',
        justifyContent: { base: 'flex-start', sm: 'flex-end' },
        gap: '4',
        color: 'fg.muted',
        ...textSize('body', 'md'),
        whiteSpace: 'nowrap',
        // On a phone the row is one line that swipes sideways, with no scrollbar, instead of wrapping onto a second line.
        overflowX: 'auto',
        scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
        // Plain links in sentence case (Rev 19 §4.1); the current page is marked.
        '& a:not(.button)': { paddingBlock: '1', color: 'fg.muted', ...hoverAccent, '&[aria-current=page]': currentMark },
      },
      wordmark: {
        gridArea: 'mark',
        marginInlineEnd: { sm: '6', md: '12' },
        color: 'fg.default',
        fontFamily: 'display',
        ...textLine('display', '2xl'),
        fontWeight: 'semibold',
        letterSpacing: 'wordmark',
        textTransform: 'uppercase',
      },
      tabs: {
        ...scrollRow,
        gridArea: 'tabs',
        alignSelf: 'stretch',
        alignItems: 'stretch',
        gap: { base: '6', sm: '8' },
        minWidth: '0',
        marginInline: { base: 'calc(-1 * var(--inset))', sm: '0' },
        paddingInline: { base: 'var(--inset)', sm: '0' },
        boxShadow: { base: ruleAbove.boxShadow as string, sm: 'none' },
      },
      tab: {
        // The label is centered in the tab (the bar's height from 640px, its padding on phones); it is not held to the
        // baseline grid here.
        display: 'flex',
        alignItems: 'center',
        flexShrink: 0,
        paddingBlock: '2',
        color: 'fg.muted',
        fontFamily: 'body',
        ...responsive(textSize('body', 'md'), textSize('body', 'lg'), 'sm'),
        '& > *': { marginInlineStart: '2' },
        whiteSpace: 'nowrap',
        position: 'relative',
        transitionProperty: 'color',
        transitionDuration: 'fast',
        _hover: { color: 'fg.default' },
        '&::after': {
          content: '""',
          position: 'absolute',
          insetInline: '0',
          insetBlockEnd: '0',
          height: 'token(borderWidths.rail)',
          background: 'accent',
          transform: 'scaleX(0)',
          transformOrigin: 'center',
          transitionProperty: 'transform',
          transitionDuration: 'normal',
          transitionTimingFunction: 'ease-out',
        },
        '&[aria-current="page"]': { color: 'fg.default' },
        '&[aria-current="page"]::after': { transform: 'scaleX(1)' },
      },
      institution: {
        gridArea: 'inst',
        display: 'flex',
        gap: '2',
        minWidth: '0',
        marginInlineEnd: { sm: '4' },
        // A fixed height with the contents centered; the text is not held to the baseline grid here.
        alignItems: 'center',
        height: { base: 'control.xs', sm: 'control.xl' },
        paddingInlineStart: '2',
        paddingInlineEnd: { base: '2', sm: '4' },
        ...ringed,
        color: 'fg.default',
        cursor: 'pointer',
        transitionProperty: 'box-shadow, background-color',
        transitionDuration: 'fast',
        '& > span': { minWidth: '0' },
        _hover: {
          boxShadow: 'inset 0 0 0 token(borderWidths.hairline) token(colors.fg.default)',
          background: 'gray.plain.bg.hover',
        },
        _active: { background: 'gray.plain.bg.active' },
      },
      institutionIcon: {
        flexShrink: 0,
        alignSelf: 'center',
        color: 'accent',
        width: { base: 'glyphSm', sm: 'glyph' },
        height: { base: 'glyphSm', sm: 'glyph' },
      },
      signedIn: {
        display: { base: 'none', sm: 'block' },
        color: 'fg.muted',
        ...textLine('body', 'sm'),
      },
      name: {
        display: 'block',
        maxWidth: { base: 'none', sm: '16ch', md: 'none' },
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
        fontWeight: 'medium',
        color: 'fg.default',
        ...responsive(textLine('body', 'sm'), textLine('body', 'md'), 'sm'),
      },
      themeButton: {
        gridArea: 'theme',
        justifySelf: 'end',
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        flexShrink: 0,
        width: 'squareControl',
        height: 'squareControl',
        borderWidth: 'hairline',
        borderStyle: 'solid',
        borderColor: 'border',
        background: 'transparent',
        color: 'fg.default',
        cursor: 'pointer',
        transitionProperty: 'border-color, color, background-color',
        transitionDuration: 'fast',
        _hover: { borderColor: 'fg.default', color: 'accent', background: 'gray.plain.bg.hover' },
        _active: { background: 'gray.plain.bg.active' },
      },
    },
    variants: {
      // Out of the page flow, for a page that opens with a cover: the header is not drawn until the cover has scrolled away.
      floating: {
        true: { root: { position: 'fixed', insetInline: '0', transitionProperty: 'top, transform, visibility' } },
      },
      away: {
        true: { root: { visibility: 'hidden', transform: 'translateY(-100%)' } },
      },
      // The whole header slides away as the reader scrolls down and back as they scroll up (`data-header` on `<html>`).
      headroom: {
        true: {
          root: {
            transitionProperty: 'top, transform, visibility',
            // Slid up until its bottom edge is at the top of the screen, which is where the sticky bars under it settle
            // (`--bh` is 0 then), so the header and those bars move together through the transition.
            '[data-header="hidden"] &': {
              transform: 'translateY(calc(-100% + token(sizes.utility) - token(borderWidths.hairline)))',
              visibility: 'hidden',
            },
          },
        },
      },
      signedIn: {
        true: {
          root: {
            gridTemplateAreas: {
              base: '"inst links" "mark theme" "tabs tabs"',
              sm: '"links links links links" "mark tabs inst theme"',
            },
            gridTemplateColumns: {
              base: 'minmax(0, auto) minmax(0, 1fr)',
              sm: 'auto minmax(0, 1fr) auto auto',
            },
            columnGap: { base: '4', sm: '0' },
          },
        },
        false: {
          root: {
            gridTemplateAreas: {
              base: '"links links" "mark theme" "tabs tabs"',
              sm: '"links links links links" "mark tabs inst theme"',
            },
            gridTemplateColumns: {
              base: 'minmax(0, 1fr) auto',
              sm: 'auto minmax(0, 1fr) auto auto',
            },
          },
        },
      },
    },
    defaultVariants: { signedIn: false },
  });
};

/**
 * The compact bar of a page that opens with a masthead: one row on the canvas with a soft drop shadow, the wordmark
 * centered, links at the start and controls at the end. It is out of the page flow and not drawn (`away`) until the
 * masthead has scrolled off, and then slides in as the reader scrolls up and out as they scroll down (`data-header` on
 * `<html>`, the same signal the sticky bars under it follow through `--bh`).
 */
export const siteBar = (t: TypeSystem) => {
  const { textSize, textLine } = t;
  return defineSlotRecipe({
    className: 'site-bar',
    staticCss: ['*'],
    slots: ['root', 'start', 'wordmark', 'end'],
    base: {
      root: {
        position: 'fixed',
        top: '0',
        insetInline: '0',
        zIndex: 'sticky',
        display: 'grid',
        gridTemplateColumns: 'minmax(0, 1fr) auto minmax(0, 1fr)',
        alignItems: 'center',
        columnGap: '4',
        height: { base: 'barCompact', sm: 'bar' },
        background: 'canvas',
        boxShadow: 'sm',
        transitionProperty: 'transform, visibility',
        transitionDuration: 'slower',
        transitionTimingFunction: 'ease-in-out',
        ...siteInset,
        '[data-header="hidden"] &': { transform: 'translateY(-100%)', visibility: 'hidden' },
      },
      start: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-start',
        gap: '4',
        minWidth: '0',
        color: 'fg.muted',
        ...textSize('body', 'md'),
        whiteSpace: 'nowrap',
        // On a phone there is room for the first item only; the rest is in the masthead's menu.
        '& > :not(:first-child)': { display: { base: 'none', sm: 'revert' } },
      },
      end: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '2',
        minWidth: '0',
        color: 'fg.muted',
        ...textSize('body', 'md'),
        whiteSpace: 'nowrap',
      },
      wordmark: {
        color: 'fg.default',
        fontFamily: 'display',
        ...textLine('display', '2xl'),
        fontWeight: 'semibold',
        letterSpacing: 'wordmark',
        textTransform: 'uppercase',
      },
    },
    variants: {
      away: { true: { root: { visibility: 'hidden', transform: 'translateY(-100%)' } } },
    },
  });
};

/**
 * The site footer (Rev 19 §4.3): a hairline above and two columns on one grid (`minmax(0, 1fr) auto`), stacked on
 * phones. The left holds the footer links and the copyright line; the right holds the status link with its green dot and
 * the made-in line, right-aligned (start-aligned on phones). There are no rules between the rows.
 */
export const siteFooter = (t: TypeSystem) => {
  const { textSize, textLine } = t;
  return defineSlotRecipe({
    className: 'site-footer',
    slots: ['root', 'start', 'end', 'links', 'link', 'note', 'status', 'statusText', 'dot'],    base: {
      root: {
        flex: 'none',
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', sm: 'minmax(0, 1fr) auto' },
        alignItems: 'start',
        columnGap: '12',
        rowGap: '2',
        marginBlockStart: '8',
        paddingBlock: '8',
        ...siteInset,
        ...ruleAbove,
      },
      start: { display: 'grid', gap: '2' },
      end: {
        display: 'grid',
        gap: '2',
        justifyItems: { base: 'start', sm: 'end' },
      },
      links: { display: 'flex', flexWrap: 'wrap', columnGap: '8', rowGap: '2' },
      link: {
        color: 'fg.default',
        ...textLine('body', 'md'),
        transitionProperty: 'color',
        transitionDuration: 'fast',
        _hover: { color: 'accent' },
      },
      note: { color: 'fg.muted', ...textLine('body', 'md') },
      statusText: { ...textLine('body', 'md') },
      status: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '2',
        color: 'fg.muted',
        ...textSize('body', 'md'),
        transitionProperty: 'color',
        transitionDuration: 'fast',
        _hover: { color: 'fg.default' },
      },
      dot: {
        width: 'dot',
        height: 'dot',
        borderRadius: 'full',
        background: 'success',
        boxShadow:
          '0 0 0 token(sizes.halo) color-mix(in srgb, token(colors.success) 25%, transparent)',
      },
    },
  });
};
