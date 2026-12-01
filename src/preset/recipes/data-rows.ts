import { defineSlotRecipe } from '@pandacss/dev';
import { belowHeader, bleedHeading, bleedRow, column, ruleBelowOf, squareToggle, stickBelowHeader } from '../fragments';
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

  /**
   * The width of the list, in em, from which a column marked `from` shows. It is the list's own width, not the screen's, so
   * a list beside a side panel drops its columns sooner. Each step is room for one more column of about nine em, with
   * its gap, over the title, label and year that always show.
   */
  const FROM = { sm: '33em', md: '43em', lg: '53em', xl: '63em' } as const;
  /** Hides a column marked `from` until the list is wide enough, showing it as `display`. */
  const fromRules = (display: 'block' | 'flex') =>
    Object.fromEntries(
      Object.entries(FROM).map(([name, width]) => [
        `&[data-from="${name}"]`,
        { display: 'none', [`@container (min-width: ${width})`]: { display } },
      ])
    );

  /** What every cell shares: its share of the row, and the breakpoint below which it is hidden. */
  const cell = {
    // A column is never narrower than its longest word, so a word is not split; the columns that drop out keep the rest wide.
    minWidth: 'min-content',
    '&[data-width="lead"]': { flex: '4 1 0' },
    '&[data-width="text"]': { flex: '2 1 0' },
    '&[data-width="short"]': { flex: '0 0 token(sizes.tableColumnShort)' },
    '&[data-width="action"]': { flex: '0 0 token(sizes.squareControl)' },
    '&[data-width="actions"]': { flex: '0 0 token(sizes.actionsColumn)' },
    '&[data-end="true"]': { textAlign: 'end' },
    ...fromRules('block'),
  } as const;

  return defineSlotRecipe({
    className: 'data-rows',
    slots: ['root', 'head', 'headCell', 'sort', 'body', 'row', 'subrow', 'cell', 'toggle', 'drawer'],
    base: {
      root: { ...column, minWidth: '0', containerType: 'inline-size' },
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
        ...fromRules('flex'),
        '&[aria-sort]': { color: 'fg.default' },
      },
      // The heading as a sort button: the text with a sort icon; it turns accent on hover.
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
        // The sort icon: faint while the column is not the sorted one, full for the current order.
        '& svg': { flexShrink: 0, opacity: '0.4', transitionProperty: 'opacity', transitionDuration: 'fast' },
        '&:hover svg': { opacity: '0.7' },
        '& svg:not([data-order="none"])': { opacity: '1' },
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
        // Text wraps between words rather than being cut with an ellipsis; a word is only split when it is wider than its
        // column, which the columns that drop out (`from`) keep rare.
        overflowWrap: 'break-word',
        hyphens: 'none',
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
      toggle: squareToggle,
      // A row under an open row that has the same cells in the same columns, such as a release's tracks: no tint of its own,
      // and the record's name at the body weight, so it reads as part of the open row.
      subrow: {
        display: 'flex',
        alignItems: 'center',
        columnGap: '4',
        paddingBlock: '1',
        ...bleedRow,
        '&::after': { display: 'none' },
        '& [data-width="lead"]': { fontWeight: 'normal' },
        // The track number sits under the open row's button, centered on it.
        '& [data-width="action"]': { display: 'grid', placeItems: 'center' },
      },
      drawer: { paddingBlockEnd: '3' },
    },
    variants: {
      // A list inside a scrolling container of its own keeps its heading in the container, not under the site header.
      still: { true: { head: { position: 'static' } } },
    },
  });
};
