'use client';
import { Portal } from '@ark-ui/react/portal';
import { Funnel as FilterIcon } from 'lucide-react';
import { type ReactNode, useState } from 'react';
import { filterMenu } from '../../styled-system/recipes';
import { Button } from './button';
import * as Popover from './popover';
import { ListFilter } from './search';
import { fill, useUiText } from './ui-text';

/** One choice of a {@link FilterMenu}. */
export type FilterMenuOption = {
  id: string;
  name: string;
  /** How many results choosing it would give; left out for a choice that is not a count, such as an order. */
  count?: number;
};

/** Props for {@link FilterMenu}. */
type FilterMenuProps = {
  /** What the menu is for, such as `Released`; it is the button's text and the menu's name. */
  label: string;
  /** The chosen option's ID, or `undefined` when none is. */
  value: string | undefined;
  options: FilterMenuOption[];
  /** Called with the option's ID, or `undefined` when the choice is cleared. */
  onChange: (id: string | undefined) => void;
  /** The text of the choice that clears the filter, such as `Any decade`; without it the choice cannot be cleared here. */
  clearLabel?: string;
  /** Adds a box that narrows the options by what is typed, for a long list. Its hint is the text. */
  findLabel?: string;
  /** Writes a count for the row; defaults to the number. */
  formatCount?: (count: number) => ReactNode;
  /** `button` shows the label and the choice; `icon` is a small filter icon, for a column heading, that is outlined while a choice is on. Defaults to `button`. */
  trigger?: 'button' | 'icon';
};

/**
 * A button that opens a short list of choices, each with the number of results it gives: a filter (`Released`, `Label`)
 * or a sort. The button shows the chosen option's name and is outlined in the accent while a filter is on. A long list
 * has a find box. Recipe `filterMenu`, in a `Popover`.
 *
 * @param props - the label, the chosen value, the options and the change handler.
 * @returns the menu.
 */
export function FilterMenu({
  label,
  value,
  options,
  onChange,
  clearLabel,
  findLabel,
  formatCount,
  trigger = 'button',
}: FilterMenuProps) {
  const t = useUiText();
  const classes = filterMenu();
  const [open, setOpen] = useState(false);
  const [text, setText] = useState('');
  const chosen = options.find((option) => option.id === value);
  const shown = text.trim()
    ? options.filter((option) => option.name.toLowerCase().includes(text.trim().toLowerCase()))
    : options;

  const choose = (id: string | undefined) => {
    onChange(id);
    setOpen(false);
    setText('');
  };

  return (
    <Popover.Root open={open} onOpenChange={({ open: next }) => setOpen(next)} positioning={{ placement: 'bottom-start' }}>
      <Popover.Trigger asChild>
        {trigger === 'icon' ? (
          <Button
            variant="plain"
            size="xs"
            aria-label={chosen ? `${fill(t.filterBy, { label })}: ${chosen.name}` : fill(t.filterBy, { label })}
          >
            <FilterIcon aria-hidden size="1em" strokeWidth={1.75} className={classes.mark} data-chosen={chosen ? '' : undefined} />
          </Button>
        ) : (
          <Button variant="outline" size="md" aria-label={chosen ? `${label}: ${chosen.name}` : label}>
            {chosen ? `${label}: ${chosen.name}` : label}
          </Button>
        )}
      </Popover.Trigger>
      <Portal>
        <Popover.Positioner>
          <Popover.Content>
            <Popover.Body>
              <div className={classes.body}>
                {findLabel && <ListFilter value={text} onChange={setText} label={findLabel} placeholder={findLabel} />}
                <div className={classes.list} role="group" aria-label={label}>
                  {clearLabel && (
                    <button type="button" className={classes.option} aria-pressed={value === undefined} onClick={() => choose(undefined)}>
                      <span className={classes.name}>{clearLabel}</span>
                    </button>
                  )}
                  {shown.map((option) => (
                    <button
                      key={option.id}
                      type="button"
                      className={classes.option}
                      aria-pressed={option.id === value}
                      onClick={() => choose(option.id)}
                    >
                      <span className={classes.name}>{option.name}</span>
                      {option.count !== undefined && (
                        <span className={classes.count}>{formatCount ? formatCount(option.count) : option.count}</span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </Popover.Body>
          </Popover.Content>
        </Popover.Positioner>
      </Portal>
    </Popover.Root>
  );
}
