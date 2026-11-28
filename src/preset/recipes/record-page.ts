import { defineRecipe, defineSlotRecipe } from '@pandacss/dev';
import { ringed, ruleAbove, ruleBelow } from '../fragments';
import type { TypeSystem } from '../type-scale';

/** The small uppercase label above a value, shared by the list header, the side panel and the figures. */
const caption = (t: TypeSystem) => ({
  color: 'fg.subtle',
  fontWeight: 'medium',
  textTransform: 'uppercase',
  letterSpacing: 'wider',
  ...t.textSize('body', 'sm'),
});

/** A small count after a label: the open checks on a tab, the records in a filter. */
export const count = (t: TypeSystem) =>
  defineRecipe({
    className: 'count',
    base: {
      display: 'inline-block',
      paddingInline: '1.5',
      borderRadius: 'full',
      background: 'gray.surface.bg.hover',
      color: 'secondary',
      fontVariantNumeric: 'tabular-nums',
      ...t.textSize('body', 'xs'),
    },
  });

/** The head of a record page: the title and what describes it on one side, the actions on the other. */
export const titleRow = defineSlotRecipe({
  className: 'title-row',
  slots: ['root', 'text', 'actions'],
  base: {
    root: {
      display: 'flex',
      flexWrap: 'wrap',
      alignItems: 'flex-start',
      justifyContent: 'space-between',
      gap: '6',
    },
    text: { display: 'grid', gap: '3', minWidth: '0' },
    actions: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2' },
  },
});

/** The tabs of a record page. They are links, so each is a page of its own; the current one has `aria-current`. */
export const pageTabs = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'page-tabs',
    slots: ['root', 'link'],
    base: {
      root: { display: 'flex', flexWrap: 'wrap', gap: '0.5', ...ruleBelow },
      link: {
        display: 'flex',
        alignItems: 'center',
        gap: '2',
        height: 'control.md',
        paddingInline: '3.5',
        color: 'fg.muted',
        ...t.textLine('body', 'md'),
        transitionProperty: 'color, box-shadow',
        transitionDuration: 'fast',
        _hover: { color: 'fg.default' },
        '&[aria-current="page"]': {
          color: 'fg.default',
          fontWeight: 'medium',
          boxShadow: 'inset 0 calc(-1 * token(borderWidths.edge)) 0 token(colors.accent)',
        },
      },
    },
  });

/** A row of controls above a list: filters on the start side, actions on the end side. */
export const toolbar = defineSlotRecipe({
  className: 'toolbar',
  slots: ['root', 'end'],
  base: {
    root: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '2' },
    end: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '3', marginInlineStart: 'auto' },
  },
});

/** A labelled row of filter fields above a list: the label, then the fields side by side (wrapping on phones). */
export const filterBar = defineSlotRecipe({
  className: 'filter-bar',
  slots: ['root', 'label', 'fields'],
  base: {
    root: { display: 'grid', gap: '2' },
    label: { fontWeight: 'medium', color: 'fg.muted' },
    fields: { display: 'flex', flexWrap: { base: 'wrap', md: 'nowrap' }, gap: '3' },
  },
});

/** A titled list: the title with its pager at the end, then the filters, then the list. */
export const listSection = defineSlotRecipe({
  className: 'list-section',
  slots: ['root', 'head'],
  base: {
    root: { display: 'grid', gap: '4', minWidth: '0' },
    head: { display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '3' },
  },
});

/** A main column with panels beside it that stay in view together. On phones the panel follows the column. */
export const splitPage = defineSlotRecipe({
  className: 'split-page',
  slots: ['root', 'main', 'panel'],
  base: {
    root: {
      display: 'grid',
      gridTemplateColumns: { base: 'minmax(0, 1fr)', lg: 'minmax(0, 1fr) token(sizes.sidePanel)' },
      gap: '8',
      alignItems: 'start',
    },
    main: { display: 'grid', gap: '3', minWidth: '0' },
    panel: {
      display: 'grid',
      gap: '4',
      position: { lg: 'sticky' },
      top: 'calc(token(sizes.adminTop) + token(spacing.4))',
    },
  },
});

/** A boxed panel with a small title, for what belongs beside a page: the publish state, the facts. */
export const sidePanel = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'side-panel',
    slots: ['root', 'title', 'body', 'jumps', 'jump', 'facts', 'term', 'detail'],
    base: {
      root: {
        ...ringed,
        borderRadius: 'sm',
        background: 'canvas',
      },
      title: { paddingBlockStart: '3', paddingInline: '4', ...caption(t) },
      body: { display: 'grid', gap: '3', paddingBlockStart: '2.5', paddingBlockEnd: '4', paddingInline: '4' },
      jumps: { display: 'grid', ...ruleAbove },
      jump: {
        display: 'flex',
        gap: '2',
        paddingBlock: '1.5',
        textAlign: 'start',
        cursor: 'pointer',
        ...ruleBelow,
        transitionProperty: 'color',
        transitionDuration: 'fast',
        _hover: { color: 'accent' },
        focusVisibleRing: 'outside',
      },
      facts: { display: 'grid', gridTemplateColumns: 'auto minmax(0, 1fr)', columnGap: '3.5', rowGap: '1.5' },
      term: { color: 'fg.subtle' },
      detail: { overflowWrap: 'anywhere' },
    },
  });

/**
 * A list of checks in DRAM's list style: no box and no columns, one hairline between rows. A row is a status marker,
 * a name with a line of text under it, and the action at the end; it opens to show more.
 */
export const checkList = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'check-list',
    slots: ['root', 'row', 'status', 'text', 'name', 'detail', 'action', 'more'],
    base: {
      root: { ...ruleAbove },
      row: {
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr) auto', md: 'token(sizes.checkStatus) minmax(0, 1fr) auto' },
        columnGap: '3.5',
        rowGap: '1',
        alignItems: 'center',
        paddingBlock: '2.5',
        paddingInline: '2',
        marginInline: '-2',
        cursor: 'pointer',
        ...ruleBelow,
        transitionProperty: 'background-color',
        transitionDuration: 'fast',
        _hover: { background: 'gray.surface.bg.hover' },
        focusVisibleRing: 'inside',
      },
      status: { gridColumn: { base: '1 / -1', md: 'auto' } },
      text: { display: 'grid', gap: '0.5', minWidth: '0' },
      name: { fontWeight: 'medium', overflowWrap: 'anywhere' },
      detail: { color: 'fg.muted', overflowWrap: 'anywhere', ...t.textSize('body', 'sm') },
      action: { display: 'flex', justifyContent: 'flex-end' },
      more: {
        display: 'grid',
        gap: '3',
        paddingBlock: '3',
        paddingInlineStart: { base: '2', md: 'calc(token(sizes.checkStatus) + token(spacing.2) + token(spacing.3.5))' },
        paddingInlineEnd: '2',
        marginInline: '-2',
        background: 'gray.surface.bg.hover',
        ...ruleBelow,
      },
    },
  });
