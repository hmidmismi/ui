import { defineSlotRecipe } from '@pandacss/dev';
import { ringed, ruleAbove, ruleBelow } from '../fragments';
import type { TypeSystem } from '../type-scale';

/**
 * The rich text editor: a label, a row of formatting buttons and the writing area. It writes the formatting the site's
 * `RichText` shows: paragraphs, headings, bold, italic, underline, code, quotes, lists and links. The area grows with the text.
 */
export const richEditor = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'rich-editor',
    slots: ['root', 'label', 'frame', 'toolbar', 'group', 'tool', 'linkBar', 'linkAction', 'content'],
    base: {
      root: { display: 'grid', gap: '1.5', width: '100%' },
      label: { fontWeight: 'medium', ...t.textSize('body', 'md') },
      frame: {
        ...ringed,
        borderRadius: 'sm',
        background: 'canvas',
        overflow: 'hidden',
        '&:focus-within': {
          outlineWidth: 'edge',
          outlineStyle: 'solid',
          outlineColor: 'accent',
          outlineOffset: '0.5',
        },
      },
      toolbar: { display: 'flex', flexWrap: 'wrap', columnGap: '2', rowGap: '1', padding: '1.5', ...ruleBelow },
      group: {
        display: 'flex',
        gap: '0.5',
        '&:not(:last-child)': {
          paddingInlineEnd: '2',
          boxShadow: 'inset calc(-1 * token(borderWidths.hairline)) 0 0 0 token(colors.border)',
        },
      },
      linkBar: {
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: '2',
        padding: '1.5',
        background: 'gray.surface.bg.hover',
        ...ruleBelow,
        '& input': { flex: '1', minWidth: '0' },
      },
      linkAction: {
        height: 'control.sm',
        paddingInline: '2.5',
        borderRadius: 'sm',
        color: 'accent',
        cursor: 'pointer',
        fontWeight: 'medium',
        ...t.textSize('body', 'md'),
        _hover: { background: 'accent.3' },
        focusVisibleRing: 'inside',
      },
      tool: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 'control.sm',
        height: 'control.sm',
        paddingInline: '2',
        borderRadius: 'sm',
        color: 'fg.muted',
        cursor: 'pointer',
        fontWeight: 'semibold',
        ...t.textSize('body', 'md'),
        transitionProperty: 'background-color, color',
        transitionDuration: 'fast',
        _hover: { background: 'gray.surface.bg.hover', color: 'fg.default' },
        '&[aria-pressed="true"]': { background: 'accent.3', color: 'accent' },
        _disabled: { layerStyle: 'disabled' },
        focusVisibleRing: 'inside',
      },
      content: {
        minHeight: 'editor',
        overflowY: 'auto',
        resize: 'vertical',
        padding: '3',
        ...t.textSize('body', 'md'),
        '& .tiptap': { outline: 'none', minHeight: 'inherit', display: 'grid', gap: '3', alignContent: 'start' },
        '& .tiptap p.is-editor-empty:first-child::before': {
          content: 'attr(data-placeholder)',
          color: 'fg.subtle',
          float: 'left',
          height: '0',
          pointerEvents: 'none',
        },
        '& ul, & ol': { paddingInlineStart: '5' },
        '& ul': { listStyleType: 'disc' },
        '& ol': { listStyleType: 'decimal' },
        '& a': { color: 'accent', textDecoration: 'underline' },
        '& blockquote': { paddingInlineStart: '3', color: 'fg.muted', boxShadow: 'inset token(borderWidths.edge) 0 0 0 token(colors.border)' },
        '& h2': { fontWeight: 'semibold', ...t.textSize('body', 'lg') },
        '& h3': { fontWeight: 'semibold', ...t.textSize('body', 'md') },
        '& code': { fontFamily: 'mono', background: 'gray.surface.bg.hover', paddingInline: '1', borderRadius: 'sm' },
      },
    },
  });

/**
 * A list of options to tick, with a filter box and a count: for choosing several of many, such as a release's
 * categories. The list scrolls inside its own box so the dialog around it keeps its size.
 */
export const pickList = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'pick-list',
    slots: ['root', 'label', 'summary', 'clear', 'list', 'item', 'empty'],
    base: {
      root: { display: 'grid', gap: '2', width: '100%' },
      label: { fontWeight: 'medium', ...t.textSize('body', 'md') },
      summary: {
        display: 'flex',
        alignItems: 'baseline',
        justifyContent: 'space-between',
        gap: '3',
        color: 'fg.muted',
        ...t.textSize('body', 'md'),
      },
      clear: {
        color: 'accent',
        cursor: 'pointer',
        textDecoration: 'underline',
        _disabled: { display: 'none' },
        focusVisibleRing: 'outside',
      },
      list: {
        ...ringed,
        borderRadius: 'sm',
        maxHeight: 'pickList',
        overflowY: 'auto',
        background: 'canvas',
      },
      item: {
        display: 'flex',
        width: '100%',
        alignItems: 'center',
        gap: '3',
        minHeight: 'control.md',
        paddingInline: '3',
        cursor: 'pointer',
        ...t.textSize('body', 'md'),
        '&:not(:first-child)': { ...ruleAbove },
        transitionProperty: 'background-color',
        transitionDuration: 'fast',
        _hover: { background: 'gray.surface.bg.hover' },
        '&[data-state="checked"]': { fontWeight: 'medium' },
      },
      empty: { padding: '3', color: 'fg.muted', ...t.textSize('body', 'md') },
    },
  });

/**
 * A section of a form: a heading, then its rows, each in a hairline box of its own with a gap between, like the panels
 * beside a record.
 */
export const formSection = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'form-section',
    slots: ['root', 'title', 'box', 'row'],
    base: {
      root: { display: 'grid', gap: '3', width: '100%' },
      title: { fontWeight: 'semibold', ...t.textSize('body', 'lg') },
      box: { display: 'grid', gap: '3' },
      row: {
        ...ringed,
        display: 'grid',
        gap: '3',
        padding: '4',
        borderRadius: 'sm',
        background: 'canvas',
      },
    },
  });

/**
 * A value edited in place: the label over the value, which looks like the field it becomes; the value shows a hairline
 * when pointed at, and clicking it opens the editor with its Save and Cancel beside it.
 */
export const inlineEdit = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'inline-edit',
    slots: ['root', 'label', 'value', 'editor', 'actions', 'confirm', 'dismiss', 'heading', 'error'],
    base: {
      root: { display: 'grid', gap: '1.5', width: '100%' },
      label: {
        display: 'flex',
        alignItems: 'baseline',
        gap: '2',
        fontWeight: 'medium',
        ...t.textSize('body', 'md'),
      },
      value: {
        display: 'block',
        width: '100%',
        minHeight: 'control.md',
        paddingInline: '3',
        paddingBlock: '1.5',
        borderRadius: 'sm',
        textAlign: 'start',
        cursor: 'text',
        ...t.textSize('body', 'md'),
        transitionProperty: 'box-shadow, background-color',
        transitionDuration: 'fast',
        _hover: { ...ringed, background: 'gray.surface.bg.hover' },
        _disabled: { cursor: 'default', _hover: { boxShadow: 'none', background: 'transparent' } },
        focusVisibleRing: 'outside',
      },
      // The field, then its check and cross right beside it; a field that fills the width pushes them to the next line.
      editor: {
        display: 'flex',
        flexWrap: 'wrap',
        columnGap: '2',
        rowGap: '1.5',
        alignItems: 'flex-start',
        width: '100%',
        minWidth: '0',
        // The field takes the room left beside the check and cross (an input stops at its own maximum width, and is never
        // narrower than `sizes.editField`: in a cell too tight for both, the check and cross go under it).
        '& > :first-child': { flex: '1 1 token(sizes.editField)', minWidth: '0' },
        // The row already names the field, so the editor's own label is for screen readers only.
        '& :is([class*="rich-editor__label"], [class*="pick-list__label"], [data-scope="combobox"][data-part="label"], [data-scope="radio-group"][data-part="label"])':
          {
            position: 'absolute',
            width: '1px',
            height: '1px',
            overflow: 'hidden',
            clip: 'rect(0 0 0 0)',
            whiteSpace: 'nowrap',
          },
      },
      actions: { display: 'flex', alignItems: 'center', gap: '1', flexShrink: 0 },
      confirm: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 'control.md',
        height: 'control.md',
        borderRadius: 'sm',
        cursor: 'pointer',
        fontWeight: 'semibold',
        color: 'success.11',
        ...t.textSize('body', 'lg'),
        transitionProperty: 'background-color',
        transitionDuration: 'fast',
        _hover: { background: 'success.3' },
        _disabled: { layerStyle: 'disabled' },
        focusVisibleRing: 'inside',
      },
      dismiss: {
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        minWidth: 'control.md',
        height: 'control.md',
        borderRadius: 'sm',
        cursor: 'pointer',
        fontWeight: 'semibold',
        color: 'error',
        ...t.textSize('body', 'lg'),
        transitionProperty: 'background-color',
        transitionDuration: 'fast',
        _hover: { background: 'gray.surface.bg.hover' },
        _disabled: { layerStyle: 'disabled' },
        focusVisibleRing: 'inside',
      },
      heading: { margin: '0' },
      error: { flexBasis: '100%', color: 'error', ...t.textSize('body', 'md') },
    },
    variants: {
      row: {
        true: {
          root: {
            gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'token(sizes.term) minmax(0, 1fr)' },
            columnGap: '4',
            rowGap: '0',
            alignItems: 'baseline',
          },
          label: { color: 'fg.muted', fontWeight: 'normal', paddingBlock: '1' },
          value: { minHeight: 'control.sm', paddingBlock: '1', paddingInline: '2', marginInline: '-2', width: 'auto' },
        },
      },
      heading: {
        true: {
          value: {
            font: 'inherit',
            color: 'inherit',
            minHeight: 'auto',
            paddingBlock: '0',
            paddingInline: '2',
            marginInline: '-2',
            width: 'auto',
          },
        },
      },
    },
  });

/**
 * A titled group of fields: a heading, then one hairline box whose rows are divided by hairlines. A row holds one field,
 * or a few short ones side by side.
 */
export const formGroup = (t: TypeSystem) =>
  defineSlotRecipe({
    className: 'form-group',
    slots: ['root', 'title', 'box', 'row'],
    base: {
      root: { display: 'grid', gap: '3', width: '100%' },
      title: { fontWeight: 'semibold', ...t.textSize('body', 'lg') },
      box: { ...ringed, borderRadius: 'sm', background: 'canvas' },
      row: {
        display: 'grid',
        gridTemplateColumns: { base: 'minmax(0, 1fr)', md: 'repeat(auto-fit, minmax(token(sizes.pair), 1fr))' },
        columnGap: '6',
        rowGap: '2',
        paddingBlock: '2',
        paddingInline: '4',
        '&:not(:first-child)': { ...ruleAbove },
      },
    },
  });
