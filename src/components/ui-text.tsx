import { createContext, type ReactNode, useContext } from 'react';

/**
 * The fixed wording the components show: accessible names, placeholders, empty states and the few visible words
 * (`Saved`, `Clear`). A project overrides any of them in its config; the rest stay as below. `{name}`-style holes are
 * filled by {@link fill}.
 */
export const defaultText = {
  close: 'Close',
  clear: 'Clear',
  search: 'Search',
  saved: 'Saved',
  save: 'Save',
  pagePrevious: 'Previous',
  pageNext: 'Next',
  pageNav: 'Pages',
  rangeOf: '{first}-{last} of {total}',
  pageOf: 'Page {page} of {pages}',
  pageNumber: 'Page {page}',
  cancel: 'Cancel',
  editField: 'Edit {label}',
  emptyValue: '-',
  noMatches: 'No matches',
  addPlaceholder: 'Add…',
  nonePlaceholder: '— none —',
  remove: 'Remove {name}',
  filterBy: 'Filter by {label}',
  facetShowAll: 'Show all {count}',
  facetShowFewer: 'Show fewer',
  checkmark: 'Checkmark',
  home: 'Home',
  switchToLight: 'Switch to light theme',
  switchToDark: 'Switch to dark theme',
  utilityNav: 'Utility',
  browseNav: 'Browse',
  footerNav: 'Footer',
  breadcrumbNav: 'Breadcrumb',
  jumpNav: 'On this page',
  sectionNav: 'In this section',
  sectionNavLead: 'In this section:',
  queue: 'Queue ({count})',
  drawerGroup: 'Disc',
  drawerNumber: 'Track',
  drawerTitle: 'Title',
  drawerDetail: 'Composer',
  drawerTime: 'Run time',
  permalink: 'Permalink',
  permalinkError: 'Could not create a permalink',
  moveUp: 'Move up',
  moveDown: 'Move down',
  removeFromQueue: 'Remove from queue',
  previous: 'Previous track',
  next: 'Next track',
  play: 'Play',
  pause: 'Pause',
  player: 'Audio player',
  seek: 'Seek',
  seekValue: '{position} of {duration}',
  volume: 'Volume',
  playbackFailed: 'Playback failed: {error}',
  bold: 'Bold',
  italic: 'Italic',
  bulletList: 'Bulleted list',
  numberList: 'Numbered list',
  addLink: 'Add link',
  removeLink: 'Remove link',
  boldShort: 'B',
  italicShort: 'I',
  bulletListShort: '• List',
  numberListShort: '1. List',
  linkShort: 'Link',
  linkAddress: 'Link address',
  linkApply: 'Apply',
  linkRemove: 'Remove link',
  linkCancel: 'Cancel',
  heading2: 'Heading',
  heading3: 'Subheading',
  heading2Short: 'H2',
  heading3Short: 'H3',
  underline: 'Underline',
  underlineShort: 'U',
  code: 'Code',
  codeShort: '</>',
  quote: 'Quote',
  quoteShort: '❝',
  undo: 'Undo',
  undoShort: '↶',
  redo: 'Redo',
  redoShort: '↷',
  clearFormat: 'Clear formatting',
  clearFormatShort: 'Tx',
  formatting: '{label} formatting',
  filterOptions: 'Filter {noun}',
  chosenCount: '{count} of {total} {noun} chosen',
  clearAll: 'Clear all',
  noneMatch: 'No {noun} match.',
} as const;

/** The wording a project may set: any of the keys of {@link defaultText}. */
export type UiText = { [Key in keyof typeof defaultText]: string };

const UiTextContext = createContext<UiText>(defaultText);

/**
 * Sets the wording for everything under it. Pass only the entries to change; the rest keep their defaults.
 *
 * @param props - the overrides and the children.
 * @returns the provider.
 */
export function UiTextProvider({
  text,
  children,
}: {
  text?: Partial<UiText>;
  children: ReactNode;
}) {
  return <UiTextContext value={{ ...defaultText, ...text }}>{children}</UiTextContext>;
}

/**
 * The current wording.
 *
 * @returns every text entry.
 */
export const useUiText = (): UiText => useContext(UiTextContext);

/**
 * Fills the `{holes}` of a text entry.
 *
 * @param template - the entry, such as `Remove {name}`.
 * @param values - what goes in each hole.
 * @returns the text.
 */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (hole, key: string) => String(values[key] ?? hole));
}
