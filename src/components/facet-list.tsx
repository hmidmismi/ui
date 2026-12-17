import { type ReactNode, useEffect, useId, useRef, useState } from 'react';
import { facetList } from '../../styled-system/recipes';
import { ListFilter } from './search';
import { fill, useUiText } from './ui-text';

/** One value of a {@link FacetList}. */
export type FacetOption = {
  id: string;
  name: string;
  /** How many results choosing it would show. */
  count: number;
};

/** Text as a find box compares it: lower case, without accents and without apostrophes of any kind. */
const fold = (text: string): string =>
  text
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/['’‘ʼ`´]/g, '')
    .toLowerCase();

/** Props for {@link FacetList}. */
type FacetListProps = {
  /** The group's name, for the screen reader. */
  label: string;
  options: FacetOption[];
  /** The ids that are chosen. */
  selected: string[];
  /** Called with an id when its box is checked or unchecked. */
  onToggle: (id: string) => void;
  /** Gives the group a find box, with this as its name, when it has more than `limit` values. */
  findLabel?: string;
  /** How many values show before "Show all". Defaults to 8. */
  limit?: number;
};

/**
 * One facet of a list: its values as checkboxes with the number of results each would give, the chosen ones always
 * shown, the first few and a "Show all" for the rest, and a find box for a long one. Recipe `facetList`.
 *
 * @param props - the values, the chosen ids and the handler.
 * @returns the facet.
 */
export function FacetList({ label, options, selected, onToggle, findLabel, limit = 8 }: FacetListProps) {
  const t = useUiText();
  const classes = facetList();
  const [text, setText] = useState('');
  const [all, setAll] = useState(false);
  const words = fold(text).split(/\s+/).filter(Boolean);
  const found = options.filter((o) => words.every((word) => fold(o.name).includes(word)));
  const shown =
    words.length > 0 || all ? found : options.filter((o, index) => index < limit || selected.includes(o.id));
  if (options.length === 0) return null;

  return (
    <div className={classes.root} role="group" aria-label={label}>
      {findLabel && options.length > limit && (
        <ListFilter value={text} onChange={setText} label={findLabel} placeholder={findLabel} />
      )}
      <ul className={classes.list}>
        {shown.map((option) => (
          <li key={option.id}>
            <label className={classes.option}>
              <input
                type="checkbox"
                className={classes.box}
                checked={selected.includes(option.id)}
                onChange={() => onToggle(option.id)}
              />
              <span className={classes.name}>{option.name}</span>
              <span className={classes.count}>{option.count}</span>
            </label>
          </li>
        ))}
      </ul>
      {words.length === 0 && options.length > limit && (
        <button type="button" className={classes.more} onClick={() => setAll(!all)}>
          {all ? t.facetShowFewer : fill(t.facetShowAll, { count: options.length })}
        </button>
      )}
    </div>
  );
}

/** Whether the facets sit beside the content now: the panel's recipe sets this from the `md` breakpoint. */
const isBeside = (panel: HTMLElement | null): boolean =>
  !!panel && getComputedStyle(panel).getPropertyValue('--facets-beside').trim() === '1';

/** Props for {@link FilterPanel}. */
type FilterPanelProps = {
  /** The bar's text, such as `Filters`. */
  label: string;
  /** How many choices are in use, shown after the label when above zero. */
  count?: number;
  /** The facets, shown beside the content while the panel is open. */
  side: ReactNode;
  /** Shown at the end of the bar's row, over one rule with it: the pages of the list. Left out, the bar has no rule. */
  trailing?: ReactNode;
  /** Whether the panel starts open. Left out, it starts open when choices are in use and the facets fit beside the content. */
  defaultOpen?: boolean;
  /** The content the facets filter. It has the whole width while the panel is closed. */
  children: ReactNode;
};

/**
 * A bar with a `+` that opens the facets beside the content and a `-` that closes them, like a row's drawer button. It
 * opens by itself when a first choice is made, so the choices in use are in view. The facets are not in the page while it is closed, and stack above the content on a narrow screen. Recipe `facetList`.
 *
 * @param props - the bar's text, the number of choices in use, the facets and the content.
 * @returns the panel.
 */
export function FilterPanel({ label, count = 0, side, trailing, defaultOpen, children }: FilterPanelProps) {
  const classes = facetList();
  const id = useId();
  const panel = useRef<HTMLDivElement>(null);
  /** The layout at the last resize, so only a change of layout opens or closes the panel. */
  const wasBeside = useRef<boolean | null>(null);
  const [open, setOpen] = useState(defaultOpen ?? false);
  const [before, setBefore] = useState(count);
  // Whether the panel was open when the screen last went narrow, to open it again when the screen is wide again.
  const [parked, setParked] = useState(false);
  // The first choice opens the panel, whether it was made in the facets or in the search field, but only where the facets
  // sit beside the content: on a narrow screen they stack above it and would push the results out of view.
  useEffect(() => {
    if (before === 0 && count > 0 && isBeside(panel.current)) setOpen(true);
    setBefore(count);
  }, [count, before]);
  useEffect(() => {
    if (defaultOpen === undefined && count > 0 && isBeside(panel.current)) setOpen(true);
    // Only on mount: a panel closed by hand stays closed.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  // The panel closes when the screen goes narrow and, if it was open, opens again when the screen is wide.
  useEffect(() => {
    wasBeside.current ??= isBeside(panel.current);
    const follow = () => {
      const beside = isBeside(panel.current);
      if (beside === wasBeside.current) return;
      wasBeside.current = beside;
      if (!beside && open) {
        setParked(true);
        setOpen(false);
      } else if (beside && parked) {
        setParked(false);
        setOpen(true);
      }
    };
    window.addEventListener('resize', follow);
    return () => window.removeEventListener('resize', follow);
  }, [open, parked]);

  const bar = (
    <button
      type="button"
      className={classes.bar}
      aria-expanded={open}
      aria-controls={id}
      onClick={() => setOpen(!open)}
    >
      <span className={classes.mark} data-open={open ? '' : undefined} aria-hidden>
        {open ? '−' : '+'}
      </span>
      <span>{label}</span>
      {count > 0 && <span className={classes.barCount}>{count}</span>}
    </button>
  );

  return (
    <div ref={panel} className={classes.panel}>
      {trailing ? (
        <div className={classes.head}>
          {bar}
          {trailing}
        </div>
      ) : (
        bar
      )}
      <div className={classes.body} data-open={open}>
        {open && (
          <div id={id} className={classes.side}>
            {side}
          </div>
        )}
        <div className={classes.main}>{children}</div>
      </div>
    </div>
  );
}
