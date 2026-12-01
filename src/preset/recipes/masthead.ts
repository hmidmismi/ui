import { defineSlotRecipe } from '@pandacss/dev';
import { siteInset } from '../fragments';
import type { TypeSystem } from '../type-scale';
import { responsive } from '../type-scale';

/**
 * The masthead over the first screen of the home page: light text on the media behind it. It gives way in three states as
 * the room runs out. From `xl` the full wordmark is centered at the top with the utility links at its start and the
 * controls at its end, on the wordmark's midline, and the tabs are centered under it. From `lg` (56rem of the masthead's own width) the full name would run
 * into the utility links, so the short mark takes its place and the rest stays. Below `lg` it is a menu button at the
 * start, the short mark in the middle and the controls at the end; the menu opens a panel with the tabs and the utility
 * links.
 */
export const siteMasthead = (t: TypeSystem) => {
  const { textSize } = t;
  /** A row as tall as the wordmark's line at a step, its text centered on that midline and resting on a grid line. */
  const centeredOn = (step: 'xl' | '2xl' | '7xl') => ({
    height: `token(lineHeights.${step})`,
    ...t.lineCentered('body', 'md', { height: `token(lineHeights.${step})`, items: true }),
  });
  return defineSlotRecipe({
    className: 'site-masthead',
    staticCss: ['*'],
    slots: ['root', 'bar', 'start', 'end', 'wordmark', 'full', 'short', 'nav', 'tab', 'menu', 'summary', 'panel', 'language'],
    base: {
      // The masthead is a container: it collapses by its own width in `rem` (the page's root size, so it follows the fluid
      // root), not by the window's, which a media query would read against the browser's default size.
      root: {
        position: 'absolute',
        insetInline: '0',
        insetBlockStart: '0',
        zIndex: 'docked',
        containerType: 'inline-size',
        color: 'white',
      },
      bar: {
        display: 'grid',
        gridTemplateColumns: { base: 'auto minmax(0, 1fr) auto', _mastLg: '1fr auto 1fr' },
        gridTemplateAreas: {
          base: '"menu wordmark end"',
          _mastLg: '"start wordmark end" "nav nav nav"',
        },
        alignItems: 'center',
        columnGap: { base: '2', _mastLg: '6' },
        paddingBlockStart: '2',
        paddingBlockEnd: { base: '2', _mastLg: '10' },
        ...siteInset,
      },
      start: {
        gridArea: 'start',
        display: { base: 'none', _mastLg: 'flex' },
        alignItems: 'center',
        gap: '6',
        ...textSize('body', 'md'),
        // As tall as the wordmark's line, so its links are centered on the wordmark's midline with their text on a grid line.
        ...centeredOn('7xl'),
      },
      end: {
        gridArea: 'end',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'flex-end',
        gap: '3',
        ...textSize('body', 'md'),
        ...responsive(centeredOn('2xl'), centeredOn('7xl'), '_mastLg'),
        '& button': { color: 'inherit' },
        // With a control of its own for the narrow layout, these give way to it there instead of sharing its place.
        '&[data-replaced="true"]': { display: { base: 'none', _mastLg: 'flex' } },
      },
      wordmark: {
        gridArea: 'wordmark',
        justifySelf: 'center',
        color: 'inherit',
        whiteSpace: 'nowrap',
        fontFamily: 'display',
        ...responsive(textSize('display', '2xl'), textSize('display', '7xl'), '_mastLg'),
      },
      // Hidden from sight, not from the page, below `xl`: it is the home link's name while the short mark shows.
      full: { srOnly: { base: true, _mastXl: false } },
      short: { display: { base: 'inline', _mastXl: 'none' } },
      nav: {
        gridArea: 'nav',
        display: { base: 'none', _mastLg: 'flex' },
        justifyContent: 'center',
        gap: '8',
      },
      tab: {
        display: 'inline-flex',
        alignItems: 'center',
        height: 'control.md',
        color: 'inherit',
        whiteSpace: 'nowrap',
        ...textSize('body', 'lg'),
        ...t.lineCentered('body', 'lg', { height: 'token(sizes.control.md)', items: true }),
        _hover: { textDecoration: 'underline' },
      },
      menu: { gridArea: 'menu', justifySelf: 'start', display: { base: 'block', _mastLg: 'none' } },
      summary: {
        display: 'inline-flex',
        alignItems: 'center',
        minHeight: 'control.md',
        cursor: 'pointer',
        listStyle: 'none',
        ...textSize('body', 'md'),
        '&::-webkit-details-marker': { display: 'none' },
      },
      panel: {
        position: 'absolute',
        insetInline: '0',
        insetBlockStart: '100%',
        display: 'grid',
        gap: '4',
        padding: '4',
        background: 'canvas',
        color: 'fg.default',
        ...siteInset,
      },
      language: { gridArea: 'end', justifySelf: 'end', display: { base: 'inline-flex', _mastLg: 'none' } },
    },
  });
};
