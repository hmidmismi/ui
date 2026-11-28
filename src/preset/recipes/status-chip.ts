import { defineRecipe, defineSlotRecipe } from '@pandacss/dev';
import { ringed, toneRing } from '../fragments';
import type { TypeSystem } from '../type-scale';

/** The text color of each tone: done, needs a look, blocked, and not started. */
const TONE_COLOR = {
  success: 'success.11',
  warning: 'warning.11',
  danger: 'red.11',
  neutral: 'fg.muted',
} as const;

/**
 * A status as a glyph and a word, never color alone: `✓ Done`, `▲ Needs review`, `✕ Blocker`, `○ Not started`. The
 * tone sets the color of both.
 *
 * @param t - the type system.
 * @returns the recipe.
 */
export const statusChip = (t: TypeSystem) =>
  defineRecipe({
    className: 'status-chip',
    staticCss: ['*'],
    base: {
      display: 'inline-flex',
      alignItems: 'baseline',
      gap: '1.5',
      whiteSpace: 'nowrap',
      fontWeight: 'medium',
      ...t.textSize('body', 'md'),
    },
    defaultVariants: { tone: 'neutral', size: 'md' },
    variants: {
      tone: {
        success: { color: TONE_COLOR.success },
        warning: { color: TONE_COLOR.warning },
        danger: { color: TONE_COLOR.danger },
        neutral: { color: TONE_COLOR.neutral },
      },
      /** `sm` matches the text of a small button, for a chip that sits among buttons. */
      size: { md: {}, sm: { ...t.textSize('body', 'sm') } },
    },
  });

/**
 * A banner that says in one sentence how things stand: a hairline box with a bar in the tone's color at its start edge,
 * a glyph and the sentence.
 */
export const statusBanner = defineSlotRecipe({
  className: 'status-banner',
  staticCss: ['*'],
  slots: ['root', 'glyph'],
  base: {
    root: {
      ...toneRing(60, 'left'),
      display: 'flex',
      alignItems: 'baseline',
      gap: '2.5',
      paddingBlock: '2.5',
      paddingInline: '3.5',
      borderRadius: 'sm',
      background: 'canvas',
    },
    glyph: { fontWeight: 'semibold' },
  },
  defaultVariants: { tone: 'neutral' },
  variants: {
    tone: {
      success: { root: { '--tone': 'colors.success.9' }, glyph: { color: TONE_COLOR.success } },
      warning: { root: { '--tone': 'colors.warning.9' }, glyph: { color: TONE_COLOR.warning } },
      danger: { root: { '--tone': 'colors.red.9' }, glyph: { color: TONE_COLOR.danger } },
      neutral: { root: { '--tone': 'colors.border' }, glyph: {} },
    },
  },
});

/**
 * A row of figures: each a small uppercase label over a large number, with an optional note, in cells divided by
 * hairlines.
 *
 * @param t - the type system.
 * @returns the recipe.
 */
export const figures = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'figures',
    slots: ['root', 'figure', 'label', 'value', 'note'],
    base: {
      root: {
        ...ringed,
        display: 'grid',
        gridTemplateColumns: { base: 'repeat(2, minmax(0, 1fr))', md: 'repeat(auto-fit, minmax(0, 1fr))' },
        gridAutoFlow: { md: 'column' },
        borderRadius: 'sm',
        background: 'canvas',
        overflow: 'hidden',
      },
      figure: {
        paddingBlock: '3.5',
        paddingInline: '4.5',
        display: 'grid',
        gap: '0.5',
        boxShadow:
          'inset calc(-1 * token(borderWidths.hairline)) 0 0 token(colors.border), inset 0 calc(-1 * token(borderWidths.hairline)) 0 token(colors.border)',
      },
      label: {
        color: 'fg.subtle',
        fontWeight: 'medium',
        textTransform: 'uppercase',
        letterSpacing: 'wider',
        ...t.textSize('body', 'xs'),
      },
      value: { fontWeight: 'medium', fontVariantNumeric: 'tabular-nums', ...t.textSize('body', '2xl') },
      note: { color: 'fg.muted', ...t.textSize('body', 'sm') },
    },
  });
