import { Portal } from '@ark-ui/react/portal';
import type { ReactElement, ReactNode } from 'react';
import { Text } from './typography';
import * as Tooltip from './tooltip';

/** Props for {@link Hint}. */
type HintProps = {
  /** What the hint says, such as the names behind a `+ 3 others`. */
  content: ReactNode;
  /** The element that shows the hint while the pointer is over it or it has focus. It stays as it is: a link stays a link. */
  children: ReactElement;
};

/**
 * A small note that opens beside an element on hover or focus and closes when the pointer leaves, for the rest of what a
 * short label stands for. It holds text only, never a link or a button. Wraps `Tooltip`.
 *
 * @param props - the note and the element it belongs to.
 * @returns the element with its hint.
 */
export function Hint({ content, children }: HintProps) {
  return (
    <Tooltip.Root positioning={{ placement: 'top' }}>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Portal>
        <Tooltip.Positioner>
          <Tooltip.Content>
            <Text as="span" size="md" tone="inherit">
              {content}
            </Text>
          </Tooltip.Content>
        </Tooltip.Positioner>
      </Portal>
    </Tooltip.Root>
  );
}
