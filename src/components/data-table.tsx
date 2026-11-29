import type { ReactNode } from 'react';
import { visuallyHidden } from '../../styled-system/patterns';
import { currentRow, scrollX, tableCell } from '../../styled-system/recipes';
import * as Table from './table';

/**
 * Lets a wide table scroll sideways on narrow screens instead of overflowing the page.
 *
 * @param props - the table.
 * @returns the scroll wrapper.
 */
export function ScrollX({ children }: { children: ReactNode }) {
  return <div className={scrollX()}>{children}</div>;
}

/**
 * A table head that is hidden visually but still read by screen readers. Uses Panda's `visuallyHidden` pattern.
 *
 * @param props - the head rows.
 * @returns the head.
 */
export function HiddenHead({ children }: { children: ReactNode }) {
  return <Table.Head className={visuallyHidden()}>{children}</Table.Head>;
}

/**
 * A cell whose text may wrap onto several lines.
 *
 * @param props - the cell content.
 * @returns the cell.
 */
export function WrapCell({ children }: { children: ReactNode }) {
  return <Table.Cell className={tableCell({ kind: 'wrap' })}>{children}</Table.Cell>;
}

/**
 * A narrow, right-aligned cell for numbers and icon buttons.
 *
 * @param props - the cell content.
 * @returns the cell.
 */
export function NumberCell({ children }: { children: ReactNode }) {
  return <Table.Cell className={tableCell({ kind: 'number' })}>{children}</Table.Cell>;
}

/**
 * A monospace cell for codes and records. Mono is for coded data only.
 *
 * @param props - the cell content.
 * @returns the cell.
 */
export function MonoCell({ children }: { children: ReactNode }) {
  return <Table.Cell className={tableCell({ kind: 'mono' })}>{children}</Table.Cell>;
}

/** Props for {@link CurrentRow}. */
type CurrentRowProps = {
  /** Whether this is the current row, such as the track being played. */
  current: boolean;
  /** The cells. */
  children: ReactNode;
};

/**
 * A table row that is highlighted, with a bar on its left, while it is the current one.
 *
 * @param props - whether it is the current one, and the cells.
 * @returns the row.
 */
export function CurrentRow({ current, children }: CurrentRowProps) {
  return <Table.Row className={currentRow({ current })}>{children}</Table.Row>;
}
