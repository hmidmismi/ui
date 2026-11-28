import { Fragment, type ReactNode } from 'react';
import { adminShell } from '../../styled-system/recipes';
import type { LinkRender } from './chrome';

/** One link of the shell's sidebar. */
export type AdminNavItem = {
  key: string;
  label: ReactNode;
  /** Makes the link; it should set `aria-current="page"` on the current page. */
  link: LinkRender;
  /** Shown after the label, such as a record count. */
  count?: ReactNode;
};

/** A titled group of sidebar links. */
export type AdminNavGroup = { title: string; items: AdminNavItem[] };

/** Props for {@link AdminShell}. */
type AdminShellProps = {
  /** The name at the top of the sidebar. */
  brand: ReactNode;
  /** The sidebar's groups of links. */
  groups: AdminNavGroup[];
  /** The accessible name of the sidebar's navigation. */
  navLabel: string;
  /** What sits at the bottom of the sidebar: the theme button and who is signed in. */
  foot?: ReactNode;
  /** What sits in the top bar: the search and the primary action. */
  top?: ReactNode;
  children: ReactNode;
};

/**
 * The admin layout: a sidebar of grouped navigation, a top bar and the page. Slot recipe `adminShell`.
 *
 * @param props - the brand, the groups, the foot, the top bar and the page.
 * @returns the shell.
 */
export function AdminShell({ brand, groups, navLabel, foot, top, children }: AdminShellProps) {
  const c = adminShell();
  return (
    <div className={c.root}>
      <aside className={c.side}>
        <div className={c.brand}>{brand}</div>
        <nav className={c.nav} aria-label={navLabel}>
          {groups.map((group) => (
            <div key={group.title} className={c.navGroup}>
              <div className={c.group}>{group.title}</div>
              {group.items.map((item) => (
                <Fragment key={item.key}>
                  {item.link(
                    c.link,
                    <>
                      {item.label}
                      {item.count === undefined ? null : (
                        <span className={c.count}>{item.count}</span>
                      )}
                    </>
                  )}
                </Fragment>
              ))}
            </div>
          ))}
        </nav>
        {foot ? <div className={c.foot}>{foot}</div> : null}
      </aside>
      <div className={c.column}>
        {top ? <div className={c.top}>{top}</div> : null}
        <main id="main" className={c.main} tabIndex={-1}>
          {children}
        </main>
      </div>
    </div>
  );
}
