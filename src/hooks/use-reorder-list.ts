import { type DragEvent, useState } from 'react';

/** What {@link useReorderList} gives back. */
export type ReorderList = {
  /** The key of the item being dragged, or `null`. */
  dragging: string | null;
  /** The index the dragged item is over, or `null`. */
  over: number | null;
  /**
   * The attributes for one item of the list: make it draggable and let it take a drop. Spread them on the item's element.
   *
   * @param key - the item's key.
   * @param index - the item's place in the list.
   * @returns the drag attributes; `data-over` is set while a dragged item is over this one.
   */
  itemProps: (key: string, index: number) => {
    draggable: true;
    'data-over': boolean;
    onDragStart: () => void;
    onDragOver: (event: DragEvent) => void;
    onDrop: (event: DragEvent) => void;
    onDragEnd: () => void;
  };
};

/**
 * Headless drag-and-drop reordering of a list. It keeps which item is being dragged and which it is over, and reports a
 * drop; it draws nothing, so any list (rows, cards, a queue) can use it.
 *
 * @param onMove - called with the dragged item's key and the index it was dropped on.
 * @returns the drag state and the attributes for each item.
 */
export function useReorderList(onMove: (key: string, index: number) => void): ReorderList {
  const [dragging, setDragging] = useState<string | null>(null);
  const [over, setOver] = useState<number | null>(null);
  const reset = () => {
    setDragging(null);
    setOver(null);
  };

  return {
    dragging,
    over,
    itemProps: (key, index) => ({
      draggable: true,
      'data-over': over === index && dragging !== null,
      onDragStart: () => setDragging(key),
      onDragOver: (event) => {
        event.preventDefault();
        setOver(index);
      },
      onDrop: (event) => {
        event.preventDefault();
        if (dragging) onMove(dragging, index);
        reset();
      },
      onDragEnd: reset,
    }),
  };
}
