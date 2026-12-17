import type { ReactNode } from 'react';
import { lead } from '../../styled-system/recipes';

/**
 * A lead sentence, such as the home page's opening line under the site's name. Recipe `lead`.
 *
 * @param props - the sentence.
 * @returns the paragraph.
 */
export function Lead({ children }: { children: ReactNode }) {
  return <p className={lead()}>{children}</p>;
}
