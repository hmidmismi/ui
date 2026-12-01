import type { ReactNode } from 'react';
import { figures, statusBanner, statusChip } from '../../styled-system/recipes';
import type { VariantOf } from './variants';

/** How a status reads: `success` (done), `warning` (needs a look), `danger` (blocked) or `neutral` (not started). */
export type StatusTone = VariantOf<typeof statusChip, 'tone'>;

/** The chip's text size: `md`, or `sm` to sit beside small buttons. */
export type StatusChipSize = VariantOf<typeof statusChip, 'size'>;

/** Props for {@link StatusChip}. */
type StatusChipProps = {
  tone: StatusTone;
  size?: StatusChipSize;
  /** The mark before the word: `✓`, `▲`, `✕` or `○`. It is decoration; the word carries the meaning. */
  glyph: string;
  /** The word, such as `Needs review`. */
  children: ReactNode;
};

/**
 * A status as a glyph and a word, so it never rests on color alone. Recipe `statusChip`.
 *
 * @param props - the tone, the glyph and the word.
 * @returns the chip.
 */
export function StatusChip({ tone, size, glyph, children }: StatusChipProps) {
  return (
    <span className={statusChip({ tone, size })}>
      <span aria-hidden="true">{glyph}</span>
      {children}
    </span>
  );
}

/** Props for {@link StatusBanner}. */
type StatusBannerProps = { tone: StatusTone; glyph: string; children: ReactNode };

/**
 * A one-sentence banner on how things stand, announced to screen readers when it changes. Recipe `statusBanner`.
 *
 * @param props - the tone, the glyph and the sentence.
 * @returns the banner.
 */
export function StatusBanner({ tone, glyph, children }: StatusBannerProps) {
  const c = statusBanner({ tone });
  return (
    <div className={c.root} role="status">
      <span className={c.glyph} aria-hidden="true">
        {glyph}
      </span>
      <span>{children}</span>
    </div>
  );
}

/** One figure of a {@link Figures} row. */
export type FigureItem = { key: string; label: string; value: ReactNode; note?: ReactNode };

/**
 * A row of figures: a label over a number, with an optional note. Recipe `figures`.
 *
 * @param props - the figures.
 * @returns the row.
 */
export function Figures({ items }: { items: FigureItem[] }) {
  const c = figures();
  return (
    <dl className={c.root}>
      {items.map((item) => (
        <div key={item.key} className={c.figure}>
          <dt className={c.label}>{item.label}</dt>
          <dd className={c.value}>{item.value}</dd>
          {item.note ? <dd className={c.note}>{item.note}</dd> : null}
        </div>
      ))}
    </dl>
  );
}
