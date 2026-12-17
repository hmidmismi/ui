import { tooltipAnatomy } from '@ark-ui/react/anatomy';
import { defineSlotRecipe } from '@pandacss/dev';
import { ringed } from '../fragments';

export const tooltip = defineSlotRecipe({
  className: 'tooltip',
  slots: tooltipAnatomy.keys(),
  base: {
    content: {
      // A raised surface in both modes: a light note on the paper, a dark one on the dark page.
      '--tooltip-bg': 'colors.gray.3',
      background: 'var(--tooltip-bg)',
      color: 'fg.default',
      ...ringed,
      borderRadius: 'l2',
      px: '3',
      py: '1',
      textStyle: 'sm',
      maxW: 'xs',
      zIndex: 'tooltip',
      _open: { animationStyle: 'scale-fade-in', animationDuration: 'fast' },
      _closed: { animationStyle: 'scale-fade-out', animationDuration: 'faster' },
    },
    arrow: {
      '--arrow-size': 'sizes.2',
      '--arrow-background': 'var(--tooltip-bg)',
    },
    arrowTip: {},
  },
});
