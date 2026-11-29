import { defineSlotRecipe } from '@pandacss/dev';
import { belowHeader, bleedHeading, bleedRow, column, ringed, ruleBelowOf, stickBelowHeader } from '../fragments';

/** The toggle's ring in the accent color, drawn as a shadow so it adds nothing to the box. */
const accentRing = 'inset 0 0 0 token(borderWidths.hairline) token(colors.accent)';
import { currentFill } from '../interaction';
import type { TypeSystem } from '../type-scale';

/**
 * A list of records as rows with the same columns across, under one heading row. Every row is a flex row and each cell's
 * share of it is set by its width role, so the cells of every row line up with the heading without a table: `lead` (the
 * record's name) takes the most room, `text` columns share the rest, `short` is a fixed narrow column for a number and
 * `action` is the square button column. A column marked `from` is hidden below that breakpoint, in the heading and in every
 * row alike, so the others widen to fill. Alternate rows are tinted instead of ruled, and a row's fill is as wide as the
 * heading's rule (see `bleedRow`). The record's name is the heaviest text in the row.
 * The heading row is sticky. Rows that have a drawer show a button at the start; the drawer opens under its row. All text is body size.
 */
export const dataRows = (t: TypeSystem) => {
  const { textSize } = t;

  /** What every cell shares: its share of the row, and the breakpoint below which it is hidden. */
  const cell = {
    minWidth: '0',
    '&[data-width="lead"]': { flex: '4 1 0' },
    '&[data-width="text"]': { flex: '2 1 0' },
    '&[data-width="short"]': { flex: '0 0 token(sizes.tableColumnShort)' },
    '&[data-width="action"]': { flex: '0 0 token(sizes.squareControl)' },
    '&[data-width="actions"]': { flex: '0 0 token(sizes.actionsColumn)' },
    '&[data-end="true"]': { textAlign: 'end' },
    '&[data-from="sm"]': { display: { base: 'none', sm: 'block' } },
    '&[data-from="md"]': { display: { base: 'none', md: 'block' } },
    '&[data-from="lg"]': { display: { base: 'none', lg: 'block' } },
  } as const;

  return defineSlotRecipe({
    className: 'data-rows',
    slots: ['root', 'head', 'headCell', 'sort', 'body', 'row', 'cell', 'toggle', 'drawer'],
    base: {
      root: { ...column, minWidth: '0' },
      // The heading stays in view under the site header and, from the small breakpoint, under the letter strip (`--lh`,
      // published by the strip), so every column is named however far the list is scrolled.
      head: {
        display: 'flex',
        alignItems: 'baseline',
        columnGap: '4',
        paddingBlock: '2',
        marginBlockEnd: '1',
        color: 'fg.muted',
        fontWeight: 'medium',
        background: 'canvas',
        zIndex: 'docked',
        ...stickBelowHeader,
        top: { base: belowHeader, sm: `calc(${belowHeader} + var(--lh, 0px))` },
        ...bleedHeading,
        ...ruleBelowOf('fg.default'),
      },
      // A heading holds its text, a sort arrow and perhaps a filter control in a line; the columns that appear from a
      // breakpoint do so as flex boxes, like the rest.
      headCell: {
        ...cell,
        ...textSize('body', 'md'),
        display: 'flex',
        alignItems: 'center',
        columnGap: '1',
        '&[data-end="true"]': { textAlign: 'end', justifyContent: 'flex-end' },
        '&[data-from="sm"]': { display: { base: 'none', sm: 'flex' } },
        '&[data-from="md"]': { display: { base: 'none', md: 'flex' } },
        '&[data-from="lg"]': { display: { base: 'none', lg: 'flex' } },
        '&[aria-sort]': { color: 'fg.default' },
      },
      // The heading as a sort button: the text with an arrow while it is the sorted column; it turns accent on hover.
      sort: {
        display: 'inline-flex',
        alignItems: 'center',
        columnGap: '1',
        font: 'inherit',
        color: 'inherit',
        cursor: 'pointer',
        transitionProperty: 'color',
        transitionDuration: 'fast',
        _hover: { color: 'accent' },
        focusVisibleRing: 'outside',
        // The two triangles: a faint pair while the column is not the sorted one, and the current order's dark.
        '& svg': { width: 'chevron', height: 'auto', flexShrink: 0 },
        '& svg [data-part]': { opacity: '0.25', transitionProperty: 'opacity', transitionDuration: 'fast' },
        '&:hover svg [data-part]': { opacity: '0.5' },
        '& svg[data-order="ascending"] [data-part="up"], & svg[data-order="descending"] [data-part="down"]': {
          opacity: '1',
        },
      },
      body: { ...column },
      row: {
        display: 'flex',
        alignItems: 'center',
        columnGap: '4',
        paddingBlock: '1',
        ...bleedRow,
        // Alternate rows are tinted so the eye keeps its row across the page, which takes the place of a rule under each
        // row; hover and open then override the tint, so they come after it.
        '&::after': { display: 'none' },
        '&[data-zebra="true"]': { background: 'gray.surface.bg.hover' },
        transitionProperty: 'background-color',
        transitionDuration: 'normal',
        transitionTimingFunction: 'in-out',
        _hover: { background: 'accent.3' },
        '&[data-open="true"]': { background: 'accent.3' },
        '&[aria-current="true"]': currentFill,
        '&[data-over="true"]': { background: 'accent.3' },
      },
      cell: {
        ...cell,
        ...textSize('body', 'md'),
        color: 'fg.muted',
        // Text wraps rather than being cut with an ellipsis, so a long name is never hidden.
        overflowWrap: 'anywhere',
        '&[data-width="lead"]': { flex: '4 1 0', color: 'fg.default', fontWeight: 'medium' },
        '&[data-width="short"], &[data-width="action"]': { fontVariantNumeric: 'tabular-nums' },
        // A button that is the cell's content (not the drawer's toggle) reads as the cell's text and wraps like it.
        '& > button:not([aria-controls])': {
          height: 'auto',
          minWidth: '0',
          paddingInline: '0',
          justifyContent: 'flex-start',
          textAlign: 'start',
          whiteSpace: 'normal',
        },
        // A link in a cell reads as the cell's text and turns gold on hover, like the rows of the other lists.
        '& a': { color: 'inherit', transitionProperty: 'color', transitionDuration: 'fast', _hover: { color: 'secondary' } },
      },
      // A bordered square, so it reads as a button; it turns accent on hover and while its drawer is open.
      toggle: {
        display: 'grid',
        placeItems: 'center',
        width: 'squareControl',
        height: 'squareControl',
        color: 'fg.muted',
        ...ringed,
        borderRadius: 'sm',
        cursor: 'pointer',
        transitionProperty: 'color, box-shadow',
        transitionDuration: 'fast',
        _hover: { color: 'accent', boxShadow: accentRing },
        '&[aria-expanded="true"]': { color: 'accent', boxShadow: accentRing },
        focusVisibleRing: 'outside',
      },
      drawer: { paddingBlockEnd: '3' },
    },
    variants: {
      // A list inside a scrolling container of its own keeps its heading in the container, not under the site header.
      still: { true: { head: { position: 'static' } } },
    },
  });
};
