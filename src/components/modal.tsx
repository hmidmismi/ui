'use client';
import { Portal } from '@ark-ui/react/portal';
import type { ReactNode } from 'react';
import * as Dialog from './dialog';

/** Props for {@link Modal}. */
type ModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  /** Called once the closing animation has finished, so the dialog can be removed. */
  onExitComplete?: () => void;
  title: string;
  /** One sentence under the title that says what the dialog is for. */
  description?: string;
  /** The buttons at the bottom, such as Cancel and Save. */
  footer?: ReactNode;
  children: ReactNode;
};

/**
 * A dialog with a title, a body and a footer, over a backdrop. Escape and a click outside close it, and focus stays
 * inside while it is open. Slot recipe `dialog`.
 *
 * @param props - whether it is open, the text, the body and the footer.
 * @returns the modal.
 */
export function Modal({
  open,
  onOpenChange,
  onExitComplete,
  title,
  description,
  footer,
  children,
}: ModalProps) {
  return (
    <Dialog.Root open={open} onOpenChange={(details) => onOpenChange(details.open)}
      onExitComplete={onExitComplete}
      size="md"
    >
      <Portal>
        <Dialog.Backdrop />
        <Dialog.Positioner>
          <Dialog.Content>
            <Dialog.Header>
              <Dialog.Title>{title}</Dialog.Title>
              {description ? <Dialog.Description>{description}</Dialog.Description> : null}
            </Dialog.Header>
            <Dialog.Body>{children}</Dialog.Body>
            {footer ? <Dialog.Footer>{footer}</Dialog.Footer> : null}
          </Dialog.Content>
        </Dialog.Positioner>
      </Portal>
    </Dialog.Root>
  );
}
