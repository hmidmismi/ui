import { Fragment, type ReactNode } from 'react';
import { LinkNav, linkNavClass } from './link-nav';
import { useUiText } from './ui-text';

/** What a page link is given to render: the page it opens, its text, its class and whether it is the current one. */
export type PageLinkProps = {
  page: number;
  content: string;
  className: string;
  current: boolean;
};

/** Props for {@link PageLinks}. */
type PageLinksProps = {
  /** The current page, from 1. */
  page: number;
  /** How many pages there are. */
  pageCount: number;
  /** Renders one link with the app's router. It must set `aria-current="page"` on the current one. */
  link: (props: PageLinkProps) => ReactNode;
  /** Leaves out the rule under the row, for a row inside one that has the rule. */
  bare?: boolean;
};

/**
 * The pages of a list: Previous, the numbers (the first, the last and the few around the current one, with a gap between)
 * and Next.
 *
 * @param props - the current page, the number of pages and the link renderer.
 * @returns the page links, or nothing when there is one page.
 */
export function PageLinks({ page, pageCount, link, bare = false }: PageLinksProps) {
  const t = useUiText();
  if (pageCount <= 1) return null;

  const render = (target: number, content: string, current = false) => (
    <Fragment key={content}>{link({ page: target, content, className: linkNavClass(current), current })}</Fragment>
  );
  const shown = [...new Set([1, page - 1, page, page + 1, pageCount].filter((n) => n >= 1 && n <= pageCount))].sort(
    (a, b) => a - b
  );

  return (
    <LinkNav label={t.pageNav} align="end" ruled={!bare}>
      {page > 1 && render(page - 1, t.pagePrevious)}
      {shown.flatMap((n, index) => {
        const gap = index > 0 && n - (shown[index - 1] as number) > 1;
        return [gap ? <span key={`gap-${n}`}>…</span> : null, render(n, String(n), n === page)];
      })}
      {page < pageCount && render(page + 1, t.pageNext)}
    </LinkNav>
  );
}
