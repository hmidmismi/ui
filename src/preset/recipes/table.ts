import { defineSlotRecipe } from '@pandacss/dev';
import { hoverAccent, hoverRow } from '../interaction';
import type { TypeSystem } from '../type-scale';

/**
 * The table. A cell's first baseline is on a grid line: the padding above and below the text is moved from one side to the
 * other, so a row keeps its height.
 *
 * @param t - the type system.
 * @returns the recipe.
 */
export const table = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'table',
    slots: ['root', 'body', 'cell', 'foot', 'head', 'header', 'row', 'caption', 'sort', 'sortMark'],
    base: {
      root: {
        borderCollapse: 'collapse',
        fontVariantNumeric: 'lining-nums tabular-nums',
        textAlign: 'start',
        verticalAlign: 'top',
        width: 'full',
      },
      cell: {
        alignItems: 'center',
        color: 'fg.muted',
        textAlign: 'start',
        textOverflow: 'ellipsis',
        textStyle: 'md',
        whiteSpace: 'nowrap',
        overflow: 'hidden',
        boxShadow: 'inset 0 -1px 0 0 var(--shadow-color)',
        shadowColor: 'border',
        _pinned: {
          bg: 'inherit',
          boxShadow: 'inset 0 -1px 0 0 var(--shadow-color)',
          overflow: 'unset',
          position: 'sticky',
          shadowColor: 'border',
          zIndex: 1,
        },
      },
      row: {
        _last: { '& td': { boxShadow: 'none' } },
      },
      header: {
        textAlign: 'left',
        verticalAlign: 'middle',
        boxShadow: 'inset 0 -1px 0 0 var(--shadow-color)',
        shadowColor: 'border',
        _pinned: {
          position: 'sticky',
          bg: 'inherit',
          zIndex: 2,
        },
      },
      head: {
        color: 'fg.muted',
        fontWeight: 'semibold',
        textAlign: 'start',
        whiteSpace: 'nowrap',
      },
      sort: {
        display: 'inline-flex',
        alignItems: 'center',
        gap: '2',
        font: 'inherit',
        color: 'inherit',
        cursor: 'pointer',
        borderRadius: 'sm',
        ...hoverAccent,
        focusVisibleRing: 'outside',
      },
      sortMark: {
        color: 'fg.subtle',
        transitionProperty: 'color, transform',
        transitionDuration: 'fast',
        '&[data-active]': { color: 'accent' },
        '&[data-descending]': { transform: 'rotate(180deg)' },
      },
      caption: {
        color: 'fg.subtle',
        fontWeight: 'medium',
      },
      foot: {
        fontWeight: 'medium',
        '& td': { boxShadow: 'inset 0 1px 0 0 var(--shadow-color)!', shadowColor: 'border' },
      },
    },
    defaultVariants: {
      size: 'md',
      variant: 'plain',
    },
    variants: {
      variant: {
        surface: {
          header: { bg: 'gray.surface.bg.hover' },
          row: { bg: 'gray.surface.bg' },
        },
        plain: {},
      },
      striped: {
        true: {
          row: { '&:nth-of-type(odd) td': { bg: 'gray.surface.bg.hover' } },
        },
      },
      interactive: {
        true: {
          body: {
            '& tr': {
              cursor: 'pointer',
              ...hoverRow,
              '&:hover td': { color: 'secondary' },
              '& a': { color: 'inherit' },
            },
          },
        },
      },
      fixed: {
        true: {
          root: { tableLayout: 'fixed' },
          // Every column has a fixed width, so the same kind of column is the same width on every table: the first is
          // the record's name, the others are `short` (numbers), the default (ids, dates) or `long` (names), set with
          // `data-width`. A last column with `data-width="fill"` takes whatever room is left.
          header: {
            width: 'tableColumn',
            '&:first-of-type': { width: 'tableColumnName' },
            '&[data-width="short"]': { width: 'tableColumnShort' },
            '&[data-width="long"]': { width: 'tableColumnLong' },
            '&[data-width="fill"]': { width: 'auto' },
          },
          cell: {
            width: 'tableColumn',
            '&:first-of-type': { width: 'tableColumnName' },
            '&[data-width="short"]': { width: 'tableColumnShort' },
            '&[data-width="long"]': { width: 'tableColumnLong' },
            '&[data-width="fill"]': { width: 'auto' },
          },
        },
      },
      columnBorder: {
        true: {
          header: { '&:not(:last-of-type)': { borderInlineEndWidth: '1px' } },
          cell: { '&:not(:last-of-type)': { borderInlineEndWidth: '1px' } },
        },
      },
      stickyHeader: {
        true: {
          head: {
            '& :where(tr)': {
              top: 'var(--table-sticky-offset, 0)',
              position: 'sticky',
              zIndex: 2,
            },
          },
        },
      },
      size: {
        md: {
          root: { textStyle: 'md' },
          header: { px: '3', ...t.linePadded('body', 'md', { block: 'token(spacing.3)' }) },
          cell: { px: '3', ...t.linePadded('body', 'md', { block: 'token(spacing.3)' }) },
        },
      },
    },
  });
