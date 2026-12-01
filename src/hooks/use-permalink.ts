import { useState } from 'react';

/** What {@link usePermalink} gives back. */
export type Permalink = {
  /** The address that was made, or `null` before one was. */
  url: string | null;
  /** Whether making it failed. */
  failed: boolean;
  /** Makes the address, copies it to the clipboard when the browser allows and keeps it in `url`. */
  create: () => Promise<void>;
};

/**
 * Headless "make a link to this" state: it calls the app's function that makes an address, copies the result and keeps
 * it, or notes that it failed. It draws nothing.
 *
 * @param make - makes the address, or leave it out when there is nothing to link to.
 * @returns the address, whether it failed and the function that makes it; `create` does nothing without `make`.
 */
export function usePermalink(make?: () => Promise<string>): Permalink {
  const [url, setUrl] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);

  const create = async () => {
    setFailed(false);
    try {
      const made = await make?.();
      if (!made) return;
      setUrl(made);
      await navigator.clipboard?.writeText(made).catch(() => undefined);
    } catch {
      setFailed(true);
    }
  };

  return { url, failed, create };
}
