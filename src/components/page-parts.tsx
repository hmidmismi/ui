import { Fragment, type KeyboardEvent, type ReactNode } from 'react';
import {
  checkList,
  countChip,
  filterBar,
  listSection,
  pageTabs,
  sidePanel,
  splitPage,
  titleRow,
  toolbar,
} from '../../styled-system/recipes';
import { Button } from './button';
import type { LinkRender } from './chrome';
import { Title } from './typography';
import { fill, useUiText } from './ui-text';

/**
 * A small count after a label. Recipe `countChip`.
 *
 * @param props - the number.
 * @returns the count.
 */
export function CountChip({ children }: { children: ReactNode }) {
  return <span className={countChip()}>{children}</span>;
}

/** Props for {@link TitleRow}. */
type TitleRowProps = {
  /** The title and what describes it. */
  children: ReactNode;
  /** The actions at the end: a status, buttons. */
  actions?: ReactNode;
};

/**
 * The head of a page: the title and its description beside the actions. Slot recipe `titleRow`.
 *
 * @param props - the text and the actions.
 * @returns the row.
 */
export function TitleRow({ children, actions }: TitleRowProps) {
  const c = titleRow();
  return (
    <div className={c.root}>
      <div className={c.text}>{children}</div>
      {actions ? <div className={c.actions}>{actions}</div> : null}
    </div>
  );
}

/** One tab of {@link PageTabs}. */
export type PageTab = {
  key: string;
  label: ReactNode;
  /** Makes the link; it should set `aria-current="page"` on the current page. */
  link: LinkRender;
  count?: ReactNode;
};

/**
 * The tabs of a page, each a link. Slot recipe `pageTabs`.
 *
 * @param props - the accessible name and the tabs.
 * @returns the tab bar.
 */
export function PageTabs({ label, tabs }: { label: string; tabs: PageTab[] }) {
  const c = pageTabs();
  return (
    <nav className={c.root} aria-label={label}>
      {tabs.map((tab) => (
        <Fragment key={tab.key}>
          {tab.link(
            c.link,
            <>
              {tab.label}
              {tab.count === undefined ? null : <CountChip>{tab.count}</CountChip>}
            </>
          )}
        </Fragment>
      ))}
    </nav>
  );
}

/**
 * A row of controls above a list. Slot recipe `toolbar`.
 *
 * @param props - the controls at the start, and those at the end.
 * @returns the row.
 */
export function Toolbar({ children, end }: { children: ReactNode; end?: ReactNode }) {
  const c = toolbar();
  return (
    <div className={c.root}>
      {children}
      {end ? <div className={c.end}>{end}</div> : null}
    </div>
  );
}

/**
 * A labelled row of filter fields above a list, side by side. Slot recipe `filterBar`.
 *
 * @param props - the label and the fields.
 * @returns the row.
 */
export function FilterBar({ label, children }: { label: string; children: ReactNode }) {
  const c = filterBar();
  return (
    <div className={c.root} role="group" aria-label={label}>
      <span className={c.label}>{label}</span>
      <div className={c.fields}>{children}</div>
    </div>
  );
}

/** Props for {@link Pager}. */
type PagerProps = {
  /** The rows on screen and how many there are: `{ first: 1, last: 25, total: 594 }`. */
  range?: { first: number; last: number; total: number };
  /** The page, and how many there are when that is known; shown when it is not the only page. */
  page?: { page: number; pages?: number };
  /** Go to the previous page; leave out when there is none, and the button is not shown. */
  onPrevious?: () => void;
  /** Go to the next page; leave out when there is none, and the button is not shown. */
  onNext?: () => void;
};

/**
 * Where you are in a paged list, with Previous and Next, at the end of its row: above the list and again below it. A button
 * shows only when there is a page to go to. Recipe `toolbar`.
 *
 * @param props - the range, the page and the two ways to move.
 * @returns the pager.
 */
export function Pager({ range, page, onPrevious, onNext }: PagerProps) {
  const t = useUiText();
  const summary = [
    range ? fill(t.rangeOf, range) : null,
    page && page.pages !== undefined && page.pages > 1 ? fill(t.pageOf, { page: page.page, pages: page.pages }) : null,
    page && page.pages === undefined ? fill(t.pageNumber, { page: page.page }) : null,
  ]
    .filter(Boolean)
    .join(' · ');
  if (!summary && !onPrevious && !onNext) return null;
  return (
    <Toolbar
      end={
        <>
          {summary ? <span>{summary}</span> : null}
          {onPrevious ? (
            <Button variant="outline" size="sm" onClick={onPrevious}>
              {t.pagePrevious}
            </Button>
          ) : null}
          {onNext ? (
            <Button variant="outline" size="sm" onClick={onNext}>
              {t.pageNext}
            </Button>
          ) : null}
        </>
      }
    >
      {null}
    </Toolbar>
  );
}

/**
 * A titled list: the title with its pager at the end, then the filters, then the list. Slot recipe `listSection`.
 *
 * @param props - the title, the pager, the filters and the list.
 * @returns the section.
 */
export function ListSection({
  title,
  pager,
  filters,
  children,
}: {
  title: string;
  pager?: ReactNode;
  filters?: ReactNode;
  children: ReactNode;
}) {
  const c = listSection();
  return (
    <section className={c.root} aria-label={title}>
      <div className={c.head}>
        <Title level="h3" as="h2">{title}</Title>
        {pager}
      </div>
      {filters}
      {children}
    </section>
  );
}

/**
 * A main column with a panel beside it. Slot recipe `splitPage`.
 *
 * @param props - the column and the panel.
 * @returns the layout.
 */
export function SplitPage({ children, panel }: { children: ReactNode; panel: ReactNode }) {
  const c = splitPage();
  return (
    <div className={c.root}>
      <div className={c.main}>{children}</div>
      <div className={c.panel}>{panel}</div>
    </div>
  );
}

/** One fact of a {@link SidePanel}. */
export type PanelFact = { key: string; term: ReactNode; detail: ReactNode };

/** One item of a {@link SidePanel}'s jump list. */
export type PanelJump = { key: string; label: ReactNode; onSelect: () => void };

/** Props for {@link SidePanel}. */
type SidePanelProps = {
  title: string;
  /** The panel's first line: a status. */
  status?: ReactNode;
  /** Items that take the reader to what is open. */
  jumps?: PanelJump[];
  /** The panel's action and the words that explain it. */
  children?: ReactNode;
  facts?: PanelFact[];
};

/**
 * A boxed panel beside a page. Slot recipe `sidePanel`.
 *
 * @param props - the title, the status, the jumps, the action and the facts.
 * @returns the panel.
 */
export function SidePanel({ title, status, jumps, children, facts }: SidePanelProps) {
  const c = sidePanel();
  return (
    <aside className={c.root} aria-label={title}>
      <h2 className={c.title}>{title}</h2>
      <div className={c.body}>
        {status}
        {jumps && jumps.length > 0 ? (
          <div className={c.jumps}>
            {jumps.map((jump) => (
              <button key={jump.key} type="button" className={c.jump} onClick={jump.onSelect}>
                {jump.label}
              </button>
            ))}
          </div>
        ) : null}
        {children}
        {facts && facts.length > 0 ? (
          <dl className={c.facts}>
            {facts.map((fact) => (
              <FactPair key={fact.key} term={fact.term} detail={fact.detail} />
            ))}
          </dl>
        ) : null}
      </div>
    </aside>
  );
}

/** A term and its detail, as two cells of the facts grid. */
function FactPair({ term, detail }: Pick<PanelFact, 'term' | 'detail'>) {
  const c = sidePanel();
  return (
    <>
      <dt className={c.term}>{term}</dt>
      <dd className={c.detail}>{detail}</dd>
    </>
  );
}

/**
 * A list of checks. Slot recipe `checkList`.
 *
 * @param props - the rows.
 * @returns the list.
 */
export function CheckList({ children }: { children: ReactNode }) {
  const c = checkList();
  return <div className={c.root}>{children}</div>;
}

/** Props for {@link CheckRow}. */
type CheckRowProps = {
  id?: string;
  status: ReactNode;
  name: ReactNode;
  /** The line under the name: what was found, then where it belongs and how much it matters. */
  detail: ReactNode;
  /** The button that fixes the check, if it has one. */
  action?: ReactNode;
  expanded: boolean;
  onToggle: () => void;
  /** What shows under the row when it is open: a form, a link. */
  children?: ReactNode;
};

/**
 * A check: its status, name and what was found. It opens to show more, by click or by Enter and Space.
 *
 * @param props - the cells, whether the row is open and what it shows then.
 * @returns the row.
 */
export function CheckRow({
  id,
  status,
  name,
  detail,
  action,
  expanded,
  onToggle,
  children,
}: CheckRowProps) {
  const c = checkList();
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.target !== event.currentTarget) return;
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onToggle();
    }
  };
  return (
    <>
      {/* biome-ignore lint/a11y/useSemanticElements: the row holds a button of its own, so it cannot be a button */}
      <div
        id={id}
        className={c.row}
        role="button"
        tabIndex={0}
        aria-expanded={expanded}
        onClick={onToggle}
        onKeyDown={onKeyDown}
      >
        <span className={c.status}>{status}</span>
        <span className={c.text}>
          <span className={c.name}>{name}</span>
          <span className={c.detail}>{detail}</span>
        </span>
        {/* The action is a button of its own: clicking it must not open the row. */}
        <span className={c.action} onClick={(event) => event.stopPropagation()}>
          {action}
        </span>
      </div>
      {expanded && children ? <div className={c.more}>{children}</div> : null}
    </>
  );
}
