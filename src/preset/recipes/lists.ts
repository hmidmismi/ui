import { defineRecipe, defineSlotRecipe } from '@pandacss/dev';
import { boxed, columnFrom, ruleAbove, ruleBelowOf, ruleBoth, ruleNone, shownFrom } from '../fragments';
import type { TypeSystem } from '../type-scale';

/** The text filter over a list: a boxed input, accent border on focus. */
export const listFilter = (t: TypeSystem) => {
  const textSize = t.textSize;
  return defineRecipe({
    className: 'list-filter',
    base: {
      ...boxed,
      width: 'full',
      marginBlockEnd: '2',
      height: 'control.md',
      paddingInline: '3',
      background: 'transparent',
      outline: 'none',
      color: 'fg.default',
      ...textSize('body', 'md'),
      '&::placeholder': { color: 'fg.muted' },
      transitionProperty: 'border-color',
      transitionDuration: 'fast',
      _focus: { borderColor: 'accent' },
    },
  });
};

/**
 * The drawer under an open expandable row: the hover ground, a header line with the item count and the link to the
 * row's page, and an item list at most 224px tall that scrolls. The list is indented to line up under the title.
 */
export const rowDrawer = defineSlotRecipe({
  className: 'row-drawer',
  slots: ['root', 'head', 'link', 'heading', 'list', 'row', 'lead', 'group', 'number', 'title', 'detail', 'spacer', 'time', 'end'],
  variants: {
    indent: {
      plate: {},
      number: { root: { paddingInlineStart: { base: '4', sm: '12' } } },
    },
    // How the drawer fits the row above it. `plated` rows overhang their column by one gutter. Under a `dataRows` row
    // (`rows`) the drawer overhangs by one inset and its cells take the same shares as that row's, so a track's detail sits
    // under the row's Composer column and its run time under the Year column; the empty cells stand for the columns it has
    // no value for and hide at the same widths. All the tracks show, with no scrolling box of their own.
    fit: {
      plated: {},
      rows: {
        root: {
          marginInline: 'calc(-1 * token(spacing.2))',
          paddingInlineStart: { base: '2', sm: '2' },
          paddingInlineEnd: '2',
        },
        list: { maxHeight: 'none', overflowY: 'visible' },
      },
    },
  },
  defaultVariants: { indent: 'plate', fit: 'plated' },
  base: {
    root: {
      marginInline: '-4',
      paddingBlockStart: '0',
      paddingBlockEnd: { base: '4', sm: '6' },
      paddingInlineEnd: '4',
      paddingInlineStart: { base: '4', sm: '24' },
      background: 'gray.surface.bg.hover',
      ...ruleAbove,
      // The items are separate components that cannot see the drawer's `fit`, so the empty cells are shown by the drawer's
      // own attribute.
      '&[data-fit="rows"] [data-part="spacer"]': {
        display: 'block',
        flex: '2 1 0',
        minWidth: '0',
        '&[data-from="md"]': shownFrom(columnFrom.md, 'block'),
        '&[data-from="lg"]': shownFrom(columnFrom.lg, 'block'),
      },
      // The detail sits under the Composer column, so it follows that column's width and not the screen's.
      '&[data-fit="rows"] [data-part="detail"]': shownFrom(columnFrom.md, 'block'),
      '&[data-fit="rows"] [data-part="end"]': { display: 'block', flex: '0 0 token(sizes.squareControl)' },
      // A drawer with no lengths drops the column, in the heading and in every row.
      '&[data-time="false"] [data-part="time"]': { display: 'none' },
    },
    head: {
      display: 'flex',
      justifyContent: 'space-between',
      gap: '4',
      paddingBlockStart: '4',
      paddingBlockEnd: '2',
      color: 'fg.muted',
    },
    link: {
      color: 'accent',
      ...ruleBelowOf('accent'),
    },
    list: {
      ...ruleBoth,
      maxHeight: 'scrollList',
      overflowY: 'auto',
      scrollbarWidth: 'thin',
    },
    // The heading and every row share these cells: the lead (group, number and title), the detail (from the medium
    // breakpoint), spacers for the columns of the row above, and the run time.
    heading: {
      display: 'flex',
      alignItems: 'baseline',
      columnGap: '4',
      paddingBlockEnd: '2',
      color: 'fg.muted',
      fontWeight: 'medium',
    },
    row: {
      display: 'flex',
      alignItems: 'baseline',
      columnGap: '4',
      paddingBlock: '2',
      ...ruleAbove,
      '&:first-child': { ...ruleNone },
      '&:hover [data-part="title"]': { color: 'accent' },
    },
    lead: {
      flex: '4 1 0',
      minWidth: '0',
      display: 'grid',
      gridTemplateColumns: 'token(sizes.squareControl) token(sizes.squareControl) minmax(0, 1fr)',
      columnGap: '3',
      alignItems: 'baseline',
    },
    group: { color: 'fg.muted', fontVariantNumeric: 'tabular-nums' },
    number: { color: 'fg.muted', fontVariantNumeric: 'tabular-nums' },
    title: { minWidth: '0', overflowWrap: 'anywhere', transitionProperty: 'color', transitionDuration: 'fast' },
    detail: {
      display: { base: 'none', md: 'block' },
      flex: '2 1 0',
      minWidth: '0',
      overflowWrap: 'anywhere',
      color: 'fg.muted',
    },
    spacer: { display: 'none' },
    time: {
      flex: '0 0 token(sizes.tableColumnShort)',
      color: 'fg.muted',
      fontVariantNumeric: 'tabular-nums',
      textAlign: 'end',
    },
    end: { display: 'none' },
  },
});
