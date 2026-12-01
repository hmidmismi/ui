import type { ReactNode } from 'react';
import { rowDrawer, row } from '../../styled-system/recipes';
import { useUiText } from './ui-text';

/** What every {@link Row} has. */
type RowBase = {
  /** The columns: `plain` (title and aside), `plated` or `numbered` (a lead at the start and a chevron), `thumb` (a lead at the start, no chevron), `card` (a large picture at the start, the title over each line of the meta on its own line, a stronger hover), `stacked` (the same turned upright, the picture over the text, larger), `dated` (a lead on the text's baseline). Defaults to `plain`. */
  layout?: 'plain' | 'plated' | 'numbered' | 'dated' | 'thumb' | 'card' | 'stacked';
  /** What leads the row: a picture, a number or a date. */
  lead?: ReactNode;
  /** The title. */
  title: ReactNode;
  /** The line under the title; a list is one line for each item. */
  meta?: ReactNode | ReactNode[];
  /** The text at the end. Phones hide it, except in a `dated` row. */
  aside?: ReactNode;
};

/** What makes a row a link (`link`), or a button that opens something (`onToggle`, with `open` and `controls`), or neither. */
type RowAction = {
  /** Builds the row's link from the slot class and the row content. */
  link?: (className: string, content: ReactNode) => ReactNode;
  /** Whether what the row opens is open. */
  open?: boolean;
  /** The id of what the row opens. */
  controls?: string;
  /** Called when the row is pressed. Makes the row a button. */
  onToggle?: () => void;
};

/** Props for {@link Row}. */
export type RowProps = RowBase & RowAction;

/**
 * A row of a list: a lead, the title over its meta line, an aside and, for a button, a chevron that turns when it is
 * open. With `link` the whole row is the link; with `onToggle` it is a button. Put each row in an `li` of an `ItemList`
 * (`gap="0"`, `closed`), which draws the rule under the last. Slot recipe `row`.
 *
 * @param props - the layout, the parts and the link or the toggle.
 * @returns the row.
 */
export function Row(props: RowProps) {
  const { layout = 'plain', lead, title, meta, aside } = props;
  const button = props.onToggle !== undefined;
  const classes = row({ layout, interactive: props.link !== undefined || button });
  // A lead layout keeps its aside column, so the chevron stays in its own.
  const asideColumn = aside !== undefined || layout === 'plated' || layout === 'numbered';
  const content = (
    <>
      {typeof lead === 'string' || typeof lead === 'number' ? <span className={classes.lead}>{lead}</span> : lead}
      <span className={classes.text}>
        <span className={classes.title} data-part="title">
          {title}
        </span>
        {Array.isArray(meta)
          ? meta.filter(Boolean).map((line, index) => (
              // biome-ignore lint/suspicious/noArrayIndexKey: the lines are a fixed list that never reorders
              <span key={index} className={classes.meta}>
                {line}
              </span>
            ))
          : meta && <span className={classes.meta}>{meta}</span>}
      </span>
      {asideColumn && <span className={classes.aside}>{aside}</span>}
      {button && <span className={classes.chevron} aria-hidden />}
    </>
  );
  if (props.link) return <>{props.link(classes.root, content)}</>;
  if (button) {
    return (
      <button
        type="button"
        className={classes.root}
        aria-expanded={props.open}
        aria-controls={props.controls}
        onClick={props.onToggle}
      >
        {content}
      </button>
    );
  }
  return <div className={classes.root}>{content}</div>;
}

/** Props for {@link RowDrawer}. */
type RowDrawerProps = {
  /** The id the row's `aria-controls` points at. */
  id: string;
  /** The line at the start, such as `12 items · 54 min`. */
  summary: ReactNode;
  /** The link to the row's page, built from the slot class. */
  link: (className: string) => ReactNode;
  /** The accessible name of the scrolling list, such as `Tracks, scrollable`. */
  listLabel: string;
  /** The items, as {@link DrawerItem} rows. */
  children: ReactNode;
  /** `rows` when the drawer sits under a {@link DataRows} row, so its edges meet that row's; the default suits expandable plated rows. */
  fit?: 'plated' | 'rows';
  /** Whether the drawer has the length column. Leave it out (`false`) when no item has a length, so the column is not a row of dashes. Defaults to `true`. */
  withTime?: boolean;
};

/**
 * The drawer under an open expandable row: a header with the summary and the link, then the item list, which scrolls
 * and takes focus so the keyboard can scroll it. Slot recipe `rowDrawer`.
 *
 * @param props - the id, the summary, the link, the list's name and the items.
 * @returns the drawer.
 */
export function RowDrawer({ id, summary, link, listLabel, children, fit, withTime = true }: RowDrawerProps) {
  const classes = rowDrawer({ fit });
  const t = useUiText();

  return (
    <div id={id} className={classes.root} data-fit={fit ?? 'plated'} data-time={withTime ? 'true' : 'false'}>
      <div className={classes.head}>
        <span>{summary}</span>
        {link(classes.link)}
      </div>
      <div className={classes.heading} aria-hidden>
        <span className={classes.end} data-part="end" />
        <span className={classes.lead}>
          <span>{t.drawerGroup}</span>
          <span>{t.drawerNumber}</span>
          <span>{t.drawerTitle}</span>
        </span>
        <span className={classes.detail}>{t.drawerDetail}</span>
        <Spacers classes={classes} />
        <span className={classes.time} data-part="time">
          {t.drawerTime}
        </span>
      </div>
      <ol className={classes.list} tabIndex={0} aria-label={listLabel}>
        {children}
      </ol>
    </div>
  );
}

/**
 * The empty cells that stand for the columns of the row above a drawer that it has no value for: performers and ensemble
 * (from the large breakpoint) and label (from the medium). They only show in a drawer that fits a row of columns.
 *
 * @param props - the drawer's slot classes.
 * @returns the cells.
 */
function Spacers({ classes }: { classes: ReturnType<typeof rowDrawer> }) {
  return (
    <>
      <span className={classes.spacer} data-part="spacer" data-from="lg" aria-hidden />
      <span className={classes.spacer} data-part="spacer" data-from="lg" aria-hidden />
      <span className={classes.spacer} data-part="spacer" data-from="md" aria-hidden />
    </>
  );
}

/** Props for {@link DrawerItem}. */
type DrawerItemProps = {
  /** The group the item is in, such as the disc a track is on. */
  group: ReactNode;
  /** The item number within its group. */
  number: ReactNode;
  /** The title. */
  title: ReactNode;
  /** A detail line, such as the composers; hidden on narrow screens. */
  detail?: ReactNode;
  /** The formatted length. */
  time?: ReactNode;
};

/**
 * One item in a {@link RowDrawer}: the group and number, the title (accent on hover), a detail and the length.
 *
 * @param props - the group, the number, the title, the detail and the length.
 * @returns the row.
 */
export function DrawerItem({ group, number, title, detail, time }: DrawerItemProps) {
  const classes = rowDrawer();

  return (
    <li className={classes.row}>
      <span className={classes.end} data-part="end" aria-hidden />
      <span className={classes.lead}>
        <span className={classes.group}>{group}</span>
        <span className={classes.number}>{number}</span>
        <span className={classes.title} data-part="title">
          {title}
        </span>
      </span>
      <span className={classes.detail}>{detail ?? ''}</span>
      <Spacers classes={classes} />
      <span className={classes.time} data-part="time">
        {time}
      </span>
    </li>
  );
}

/** Props for {@link RowPanel}. */
type RowPanelProps = {
  /** The id the row's `aria-controls` points at. */
  id: string;
  /** Lines the panel up under the number of a `numbered` row instead of under a plate's title. */
  numbered?: boolean;
  /** What opens under the row. */
  children: ReactNode;
};

/**
 * The panel under an open expandable row for content that is not a list of items: the hover ground, a rule above, and
 * the content lined up under the title. Slot recipe `rowDrawer`.
 *
 * @param props - the id, whether the row is numbered, and the content.
 * @returns the panel.
 */
export function RowPanel({ id, numbered = false, children }: RowPanelProps) {
  const classes = rowDrawer({ indent: numbered ? 'number' : 'plate' });

  return (
    <div id={id} className={classes.root}>
      <div className={classes.head}>{children}</div>
    </div>
  );
}
