import { defineSlotRecipe } from '@pandacss/dev';
import { column, ruleAbove } from '../fragments';

/**
 * A bar fixed to the bottom edge of the screen with a panel that opens above it. The panel scrolls past `sizes.panel`; the
 * bar is at least `sizes.dock` high and wraps its children onto more rows on narrow screens.
 */
export const dock = defineSlotRecipe({
  className: 'dock',
  slots: ['root', 'panel', 'bar'],
  base: {
    root: { position: 'fixed', insetInline: '0', bottom: '0', zIndex: 'banner' },
    panel: {
      ...column,
      maxHeight: 'panel',
      overflowY: 'auto',
      background: 'gray.2',
      color: 'fg.default',
      ...ruleAbove,
    },
    bar: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'center',
      columnGap: { base: '4', md: '6' },
      rowGap: '2',
      minHeight: 'dock',
      paddingInline: '4',
      paddingBlock: '2',
      background: 'gray.1',
      ...ruleAbove,
    },
  },
});
