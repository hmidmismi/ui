import { defineSlotRecipe } from '@pandacss/dev';
import { column, ruleAbove } from '../fragments';
import { currentFill, hoverSurface } from '../interaction';
import type { TypeSystem } from '../type-scale';

/** The queue's columns; every row and the heading use them. */
const queueGrid = {
  display: 'grid',
  alignItems: 'center',
  columnGap: '3',
  gridTemplateColumns: {
    base: 'auto minmax(0, 1fr) auto auto auto auto',
    md: 'auto minmax(0, 3fr) minmax(0, 2fr) minmax(0, 2fr) token(sizes.tableColumnShort) token(sizes.tableColumnShort) token(sizes.tableColumnShort) auto auto auto',
  },
} as const;

/** The audio player: a fixed bar with transport, seek and volume, and a queue panel that opens above it. */
export const player = (t: TypeSystem) => {
  const textSize = t.textSize;
  return defineSlotRecipe({
    className: 'player',
    slots: [
      'panel',
      'panelHead',
      'queue',
      'queueHead',
      'row',
      'grip',
      'rowTitle',
      'rowCol',
      'rowMeta',
      'permalink',
      'bar',
      'now',
      'nowTitle',
      'nowArtist',
      'nowError',
      'controls',
      'seek',
      'time',
      'options',
      'volume',
    ],
    base: {
      panel: {
        ...column,
        position: 'fixed',
        insetInline: '0',
        bottom: { base: 'token(sizes.playerCompact)', md: 'token(sizes.player)' },
        maxHeight: 'panel',
        background: 'gray.2',
        color: 'fg.default',
        ...ruleAbove,
        zIndex: 'sticky',
      },
      panelHead: {
        display: 'flex',
        alignItems: 'center',
        gap: '4',
        paddingBlock: '2',
        paddingInline: '4',
      },
      queue: { ...column, overflowY: 'auto', paddingInline: '4', paddingBlockEnd: '2' },
      // One grid for the heading and every row, so the columns line up: grip, title, composer, release, disc, track, run
      // time, then the three buttons. Phones keep the title and run time.
      queueHead: {
        ...queueGrid,
        paddingInline: '4',
        color: 'fg.muted',
        fontWeight: 'semibold',
      },
      row: {
        ...queueGrid,
        paddingBlock: '1',
        borderBlockStartWidth: 'rail',
        borderColor: 'transparent',
        contentVisibility: 'auto',
        containIntrinsicSize: '0 token(sizes.8)',
        cursor: 'grab',
        ...hoverSurface,
        '&[data-current="true"]': currentFill,
        '&[data-over="true"]': { borderColor: 'accent' },
      },
      grip: { color: 'fg.subtle' },
      rowTitle: {
        minWidth: '0',
        textAlign: 'start',
        cursor: 'pointer',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      },
      rowCol: {
        display: { base: 'none', md: 'block' },
        minWidth: '0',
        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      },
      rowMeta: { color: 'fg.muted' },
      permalink: { flex: '1' },
      bar: {
        position: 'fixed',
        insetInline: '0',
        bottom: '0',
        height: { base: 'playerCompact', md: 'player' },
        // Two rows on phones, in document order: the queue button and the title, then transport and seek. One flex row from
        // 768px.
        display: { base: 'grid', md: 'flex' },
        gridTemplateColumns: 'auto minmax(0, 1fr)',
        alignContent: 'center',
        alignItems: 'center',
        columnGap: { base: '4', md: '6' },
        rowGap: '2',
        paddingInline: '4',
        background: 'gray.1',
        ...ruleAbove,
        zIndex: 'banner',
      },
      now: { maxWidth: { md: 'now' }, minWidth: '0' },
      nowTitle: { ...textSize('body', 'md'), color: 'fg.default' },
      nowArtist: { ...textSize('body', 'md'), color: 'fg.muted' },
      nowError: { ...textSize('body', 'md'), color: 'error' },
      controls: { display: 'flex', alignItems: 'center', gap: '4' },
      seek: { flex: '1', display: 'flex', alignItems: 'center', gap: '2', minWidth: '0' },
      time: { ...textSize('body', 'md'), color: 'fg.muted' },
      // Quality and volume leave the bar below 768px: a phone has its own volume, and the bar has no room.
      options: {
        display: { base: 'none', md: 'flex' },
        alignItems: 'center',
        gap: '2',
        '& select': { font: 'inherit' },
      },
      volume: { width: 'slider' },
    },
  });
};
