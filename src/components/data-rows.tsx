import { ArrowDown, ArrowUp, ChevronsUpDown } from 'lucide-react';
import { type HTMLAttributes, type ReactNode, useId } from 'react';
import { dataRows } from '../../styled-system/recipes';
import { visuallyHidden } from '../../styled-system/patterns';

/**
 * The icon after a sortable heading: up and down chevrons while the column is not the sorted one, an arrow for the
 * direction while it is, so the heading keeps its width either way.
 *
 * @param props - the order the list is in by this column.
 * @returns the icon.
 */
function SortMark({ order }: { order: 'ascending' | 'descending' | 'none' }) {
  const Icon = order === 'ascending' ? ArrowUp : order === 'descending' ? ArrowDown : ChevronsUpDown;
  return <Icon aria-hidden size="1em" strokeWidth={1.75} data-order={order} />;
}

/** One column of a {@link DataRows} list. */
export type DataRowsColumn = {
  /** Names the column; a row's `cells` are keyed by it. */
  key: string;
  /** The heading. */
  label: ReactNode;
  /** The column's share of the row: `lead` is the record's name, `text` columns share what is left, `short` is a narrow fixed column `action` holds a row's drawer button (or, in a row with no drawer, the row's own cell) and `actions` is a wider fixed column for a few buttons. The default is `text`. */
  width?: 'lead' | 'text' | 'short' | 'action' | 'actions';
  /** Hides the column, in the heading and in every row, until the list is this wide (its own width, not the screen's): `sm` is 33em, `md` 43em, `lg` 53em and `xl` 63em. A wider step is dropped first. */
  from?: 'sm' | 'md' | 'lg' | 'xl';
  /** Aligns the column's text to the end, for numbers. */
  end?: boolean;
  /** Centers the column's text, in the heading and in every row; for a short value such as a year. */
  center?: boolean;
  /** Shows the heading to screen readers only, for a column with no visible heading. */
  hiddenLabel?: boolean;
  /** Makes the heading a button that sorts by the column: which way the list is sorted by it now, or `none`. Needs `onSort`. */
  sort?: 'ascending' | 'descending' | 'none';
  /** Called when the sort button is pressed. */
  onSort?: () => void;
  /** A control after the heading, such as a filter menu for the column. */
  control?: ReactNode;
};

/** One row of a {@link DataRows} list. */
export type DataRowsRow = {
  /** The row's key. */
  key: string | number;
  /** The row's cells by column key. A column with no cell is empty; an `action` column holds the drawer button. */
  cells: Record<string, ReactNode>;
  /** What opens under the row. A row with neither this nor `subrows` has no drawer button. */
  drawer?: ReactNode;
  /** Rows that open under the row in the same columns, such as a release's tracks, with their cells by column key. Shown above the `drawer`, when there is one; a row with `subrows` has the drawer button too. */
  subrows?: {
    key: string | number;
    cells: Record<string, ReactNode>;
    /** Marks the row that heads the others, such as a summary with a link; it has more room and does not count in the striping. */
    lead?: boolean;
  }[];
  /** Whether the drawer is open. */
  open?: boolean;
  /** Called when the drawer button is pressed. */
  onToggle?: () => void;
  /** The accessible name of the drawer button, such as `Show tracks of Quartets`. */
  toggleLabel?: string;
  /** Marks the row as the current one, such as the track being played. */
  current?: boolean;
  /** Attributes for the row's element, such as the drag attributes of `useReorderList`. */
  rowProps?: HTMLAttributes<HTMLDivElement> & { [data: `data-${string}`]: unknown };
};

/** Props for {@link DataRows}. */
type DataRowsProps = {
  /** The accessible name of the list. */
  label: string;
  columns: DataRowsColumn[];
  rows: DataRowsRow[];
  /** Keeps the heading in the list instead of sticking it under the site header, for a list that scrolls in a container of its own. */
  still?: boolean;
};

/** Pairs each subrow with whether it is a tinted one: the rows that are not `lead` alternate, counted in one pass. */
function stripes<T extends { lead?: boolean }>(subrows: T[]): { subrow: T; zebra: boolean }[] {
  let plain = 0;
  return subrows.map((subrow) => {
    if (subrow.lead) return { subrow, zebra: false };
    plain += 1;
    return { subrow, zebra: plain % 2 === 0 };
  });
}

/**
 * Records as rows with the same columns across under one heading row. Narrow screens drop the columns marked `from`. A
 * row may have a drawer under it, opened by a button in the `action` column. It is a table to assistive technology
 * (`role="table"`), laid out with flex so a long name wraps and the other columns stay level. Slot recipe `dataRows`.
 *
 * @param props - the list's name, its columns and its rows.
 * @returns the list.
 */
export function DataRows({ label, columns, rows, still }: DataRowsProps) {
  const classes = dataRows({ still });
  const id = useId();
  const attributes = (column: DataRowsColumn) => ({
    'data-width': column.width ?? 'text',
    'data-from': column.from,
    'data-end': column.end ? 'true' : undefined,
    'data-center': column.center ? 'true' : undefined,
  });

  return (
    <div role="table" aria-label={label} className={classes.root}>
      {/* The heading row is a direct child of the table, not wrapped in a row group, so that it sticks for the whole list. */}
      <div role="row" className={classes.head}>
        {columns.map((column) => (
          <div
            key={column.key}
            role="columnheader"
            className={classes.headCell}
            aria-sort={column.sort && column.sort !== 'none' ? column.sort : undefined}
            {...attributes(column)}
          >
            {column.hiddenLabel ? (
              <span className={visuallyHidden()}>{column.label}</span>
            ) : column.sort ? (
              <button type="button" className={classes.sort} onClick={column.onSort}>
                {column.label}
                <SortMark order={column.sort} />
              </button>
            ) : (
              column.label
            )}
            {column.control}
          </div>
        ))}
      </div>
      <div role="rowgroup" className={classes.body}>
        {rows.map((row, index) => {
          const drawerId = `${id}-${row.key}`;
          return (
            <div key={row.key} role="presentation">
              <div
                role="row"
                {...row.rowProps}
                className={classes.row}
                aria-current={row.current ? 'true' : undefined}
                data-open={row.open ? 'true' : undefined}
                data-zebra={index % 2 === 1 ? 'true' : undefined}
              >
                {columns.map((column) => (
                  <div key={column.key} role="cell" className={classes.cell} {...attributes(column)}>
                    {column.width === 'action' && (row.drawer !== undefined || row.subrows !== undefined) ? (
                      (
                        <button
                          type="button"
                          className={classes.toggle}
                          aria-expanded={row.open ? 'true' : 'false'}
                          aria-controls={drawerId}
                          aria-label={row.toggleLabel}
                          onClick={row.onToggle}
                        >
                          {row.open ? '−' : '+'}
                        </button>
                      )
                    ) : (
                      row.cells[column.key]
                    )}
                  </div>
                ))}
              </div>
              {row.open && (row.drawer !== undefined || row.subrows !== undefined) && (
                <div id={drawerId} role="presentation" className={classes.drawer}>
                  {stripes(row.subrows ?? []).map(({ subrow, zebra }) => (
                    <div
                      key={subrow.key}
                      role="row"
                      className={classes.subrow}
                      data-lead={subrow.lead ? 'true' : undefined}
                      data-zebra={zebra ? 'true' : undefined}
                    >
                      {columns.map((column) => (
                        <div key={column.key} role="cell" className={classes.cell} {...attributes(column)}>
                          {subrow.cells[column.key]}
                        </div>
                      ))}
                    </div>
                  ))}
                  {row.drawer !== undefined && (
                    <div role="row">
                      <div role="cell">{row.drawer}</div>
                    </div>
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
