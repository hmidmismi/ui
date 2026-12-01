import { defineRecipe } from '@pandacss/dev';

/** A native range input in the accent color. It fills its space; set its width with the container. */
export const slider = defineRecipe({
  className: 'slider',
  base: {
    width: '100%',
    minWidth: '0',
    accentColor: 'accent',
    cursor: 'pointer',
    focusVisibleRing: 'outside',
  },
  variants: {
    size: { fill: {}, short: { width: 'slider' } },
  },
  defaultVariants: { size: 'fill' },
  staticCss: ['*'],
});
