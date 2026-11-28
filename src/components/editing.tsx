'use client';
import { EditorContent, useEditor, useEditorState } from '@tiptap/react';
import { Placeholder } from '@tiptap/extensions';
import StarterKit from '@tiptap/starter-kit';
import { type KeyboardEvent, type ReactNode, useEffect, useId, useMemo, useRef, useState } from 'react';
import { formGroup, formSection, inlineEdit, pickList, richEditor, title as titleRole } from '../../styled-system/recipes';
import * as Checkbox from './checkbox';
import { SavedIndicator } from './saved-indicator';
import * as RadioGroup from './radio-group';
import { Input } from './input';
import { fill, useUiText } from './ui-text';

/** Props for {@link RichEditor}. */
type RichEditorProps = {
  label: string;
  /** The HTML. */
  value: string;
  /** Called with the HTML after each edit; `''` when the text is empty. */
  onChange: (html: string) => void;
  placeholder?: string;
};

/** One formatting button: what it is called, what it shows and what it does. */
type Tool = {
  name: string;
  shown: string;
  /** Whether the selection has this formatting. */
  active?: boolean;
  disabled?: boolean;
  run: () => void;
};

/**
 * A rich text editor for the formatting the site's `RichText` shows: headings, bold, italic, underline, code, quotes,
 * lists and links, with undo and redo. The usual keys work (Ctrl or Cmd with B, I, U, Z), and `-`, `1.`, `##` and `>`
 * at the start of a line start a list, a heading or a quote. Links are entered in a field under the toolbar. Slot
 * recipe `richEditor`.
 *
 * @param props - the label, the HTML and what to do on change.
 * @returns the editor.
 */
export function RichEditor({ label, value, onChange, placeholder }: RichEditorProps) {
  const c = richEditor();
  const t = useUiText();
  const id = useId();
  const [href, setHref] = useState<string | null>(null);
  const editor = useEditor({
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3] },
        codeBlock: false,
        horizontalRule: false,
        strike: false,
        link: { openOnClick: false, autolink: true },
      }),
      Placeholder.configure({ placeholder: placeholder ?? '' }),
    ],
    content: value,
    immediatelyRender: false,
    editorProps: {
      attributes: { 'aria-labelledby': id, 'aria-multiline': 'true', role: 'textbox' },
    },
    onUpdate: ({ editor: e }) => onChange(e.isEmpty ? '' : e.getHTML()),
  });
  const state = useEditorState({
    editor,
    selector: ({ editor: e }) => ({
      h2: e?.isActive('heading', { level: 2 }) ?? false,
      h3: e?.isActive('heading', { level: 3 }) ?? false,
      bold: e?.isActive('bold') ?? false,
      italic: e?.isActive('italic') ?? false,
      underline: e?.isActive('underline') ?? false,
      code: e?.isActive('code') ?? false,
      quote: e?.isActive('blockquote') ?? false,
      bullets: e?.isActive('bulletList') ?? false,
      numbers: e?.isActive('orderedList') ?? false,
      link: e?.isActive('link') ?? false,
      linkHref: (e?.getAttributes('link').href as string | undefined) ?? '',
      canUndo: e?.can().undo() ?? false,
      canRedo: e?.can().redo() ?? false,
    }),
  });

  if (!editor) return null;
  const run = () => editor.chain().focus();
  const groups: Tool[][] = [
    [
      { name: t.heading2, shown: t.heading2Short, active: state?.h2, run: () => run().toggleHeading({ level: 2 }).run() },
      { name: t.heading3, shown: t.heading3Short, active: state?.h3, run: () => run().toggleHeading({ level: 3 }).run() },
    ],
    [
      { name: t.bold, shown: t.boldShort, active: state?.bold, run: () => run().toggleBold().run() },
      { name: t.italic, shown: t.italicShort, active: state?.italic, run: () => run().toggleItalic().run() },
      { name: t.underline, shown: t.underlineShort, active: state?.underline, run: () => run().toggleUnderline().run() },
      { name: t.code, shown: t.codeShort, active: state?.code, run: () => run().toggleCode().run() },
    ],
    [
      { name: t.quote, shown: t.quoteShort, active: state?.quote, run: () => run().toggleBlockquote().run() },
      { name: t.bulletList, shown: t.bulletListShort, active: state?.bullets, run: () => run().toggleBulletList().run() },
      { name: t.numberList, shown: t.numberListShort, active: state?.numbers, run: () => run().toggleOrderedList().run() },
      {
        name: state?.link ? t.removeLink : t.addLink,
        shown: t.linkShort,
        active: state?.link,
        run: () => setHref(href === null ? (state?.linkHref ?? '') : null),
      },
    ],
    [
      { name: t.undo, shown: t.undoShort, disabled: !state?.canUndo, run: () => run().undo().run() },
      { name: t.redo, shown: t.redoShort, disabled: !state?.canRedo, run: () => run().redo().run() },
      { name: t.clearFormat, shown: t.clearFormatShort, run: () => run().unsetAllMarks().clearNodes().run() },
    ],
  ];

  const apply = () => {
    const address = (href ?? '').trim();
    if (address) run().extendMarkRange('link').setLink({ href: address }).run();
    else run().extendMarkRange('link').unsetLink().run();
    setHref(null);
  };

  return (
    <div className={c.root}>
      <span id={id} className={c.label}>
        {label}
      </span>
      <div className={c.frame}>
        <div className={c.toolbar} role="toolbar" aria-label={fill(t.formatting, { label })}>
          {groups.map((group) => (
            <div key={group[0]?.name} className={c.group} role="group">
              {group.map((tool) => (
                <button
                  key={tool.name}
                  type="button"
                  className={c.tool}
                  aria-pressed={tool.active === undefined ? undefined : tool.active}
                  aria-label={tool.name}
                  title={tool.name}
                  disabled={tool.disabled}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={tool.run}
                >
                  {tool.shown}
                </button>
              ))}
            </div>
          ))}
        </div>
        {href === null ? null : (
          <div className={c.linkBar}>
            <Input
              type="url"
              aria-label={t.linkAddress}
              value={href}
              autoFocus
              onChange={(event) => setHref(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === 'Enter') {
                  event.preventDefault();
                  apply();
                } else if (event.key === 'Escape') {
                  event.preventDefault();
                  event.stopPropagation();
                  setHref(null);
                  editor.commands.focus();
                }
              }}
            />
            <button type="button" className={c.linkAction} onClick={apply}>
              {t.linkApply}
            </button>
            {state?.link ? (
              <button
                type="button"
                className={c.linkAction}
                onClick={() => {
                  run().extendMarkRange('link').unsetLink().run();
                  setHref(null);
                }}
              >
                {t.linkRemove}
              </button>
            ) : null}
            <button type="button" className={c.linkAction} onClick={() => setHref(null)}>
              {t.linkCancel}
            </button>
          </div>
        )}
        <EditorContent editor={editor} className={c.content} />
      </div>
    </div>
  );
}

/** One option of a {@link PickList}. */
export type PickOption = { id: string; name: string };

/** Props for {@link PickList}. */
type PickListProps = {
  label: string;
  options: PickOption[];
  /** The IDs ticked. */
  values: string[];
  onChange: (values: string[]) => void;
  /** The name of what is picked, for the filter box and the count: `categories`. */
  noun: string;
};

/**
 * A list of options to tick: a filter box, a count with a way to clear, and a scrolling list of checkboxes. Slot recipe
 * `pickList`.
 *
 * @param props - the label, the options, the ticked IDs and what to do on change.
 * @returns the list.
 */
export function PickList({ label, options, values, onChange, noun }: PickListProps) {
  const c = pickList();
  const t = useUiText();
  const [filter, setFilter] = useState('');
  const picked = useMemo(() => new Set(values), [values]);
  const shown = useMemo(() => {
    const needle = filter.trim().toLowerCase();
    return needle ? options.filter((o) => o.name.toLowerCase().includes(needle)) : options;
  }, [options, filter]);

  const toggle = (id: string, on: boolean) => {
    const next = new Set(picked);
    if (on) next.add(id);
    else next.delete(id);
    onChange(options.filter((o) => next.has(o.id)).map((o) => o.id));
  };

  return (
    <div className={c.root}>
      <span className={c.label}>{label}</span>
      <Input
        type="search"
        aria-label={fill(t.filterOptions, { noun })}
        placeholder={fill(t.filterOptions, { noun })}
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
      />
      <div className={c.summary} role="status">
        <span>
          {fill(t.chosenCount, { count: values.length, total: options.length, noun })}
        </span>
        <button type="button" className={c.clear} disabled={values.length === 0} onClick={() => onChange([])}>
          {t.clearAll}
        </button>
      </div>
      <div className={c.list} role="group" aria-label={label}>
        {shown.length === 0 ? <div className={c.empty}>{fill(t.noneMatch, { noun })}</div> : null}
        {shown.map((option) => (
          <Checkbox.Root
            key={option.id}
            className={c.item}
            checked={picked.has(option.id)}
            onCheckedChange={(details) => toggle(option.id, details.checked === true)}
          >
            <Checkbox.Control>
              <Checkbox.Indicator />
            </Checkbox.Control>
            <Checkbox.Label>{option.name}</Checkbox.Label>
            <Checkbox.HiddenInput />
          </Checkbox.Root>
        ))}
      </div>
    </div>
  );
}

/** Props for {@link ChoiceList}. */
type ChoiceListProps = {
  label: string;
  options: { id: string; name: string }[];
  /** The ID chosen, or `''` for none yet. */
  value: string;
  onChange: (value: string) => void;
};

/**
 * One choice from a short list, every option in view as a radio button. For fields with a few fixed answers, such as
 * yes or no, where a drop-down hides the choices. Recipe `radioGroup`.
 *
 * @param props - the label, the options, the chosen ID and what to do on change.
 * @returns the list.
 */
export function ChoiceList({ label, options, value, onChange }: ChoiceListProps) {
  return (
    <RadioGroup.Root value={value || null} onValueChange={(details) => onChange(details.value ?? '')}>
      <RadioGroup.Label>{label}</RadioGroup.Label>
      {options.map((option) => (
        <RadioGroup.Item key={option.id} value={option.id}>
          <RadioGroup.ItemControl />
          <RadioGroup.ItemText>{option.name}</RadioGroup.ItemText>
          <RadioGroup.ItemHiddenInput />
        </RadioGroup.Item>
      ))}
    </RadioGroup.Root>
  );
}

/**
 * A titled section of a form: a heading, then a box of rows divided by hairlines. Put each group of fields in a
 * {@link FormRow}. Slot recipe `formSection`.
 *
 * @param props - the title, if it has one, and the rows.
 * @returns the section.
 */
export function FormSection({ title, children }: { title?: string; children: ReactNode }) {
  const c = formSection();
  const id = useId();
  return (
    <section className={c.root} aria-labelledby={title ? id : undefined}>
      {title ? (
        <h2 id={id} className={c.title}>
          {title}
        </h2>
      ) : null}
      <div className={c.box}>{children}</div>
    </section>
  );
}

/**
 * One division of a {@link FormSection}: fields stacked with a gap, set off from the next row by a hairline.
 *
 * @param props - the fields.
 * @returns the row.
 */
export function FormRow({ children }: { children: ReactNode }) {
  const c = formSection();
  return <div className={c.row}>{children}</div>;
}

/** Props for {@link InlineEdit}. */
type InlineEditProps<T> = {
  label: string;
  /** The value as saved. */
  value: T;
  /** How the value reads when not being edited. */
  display: ReactNode;
  /** Writes the new value; the editor closes when it is done. If it throws, the message shows under the editor and the editor stays open. */
  onSave: (value: T) => Promise<unknown> | unknown;
  /** The editor, given the value being typed and how to change it. It shows its own label. */
  children: (draft: T, change: (value: T) => void) => ReactNode;
  /** What is wrong with the value being typed, or `null`; shown under the editor, and the check is off until it is fine. */
  problem?: (draft: T) => string | null;
  /** Show the value without the way to edit it. */
  disabled?: boolean;
  /** Leave out the visible label: the value stands on its own, as in a section that names it. */
  bare?: boolean;
  /** Set the value as the page's heading. */
  heading?: boolean;
  /** The label at the start and the value beside it, for a form of short fields. */
  row?: boolean;
};

/**
 * A value edited in place. It reads as text; clicking it opens the editor, with a check to save and a cross to cancel beside it. Enter saves
 * a one-line field; Escape, or a click anywhere outside the field, cancels. Slot recipe `inlineEdit`.
 *
 * @param props - the label, the saved value, how it reads, what saves it and the editor.
 * @returns the field.
 */
export function InlineEdit<T>({
  label,
  value,
  display,
  onSave,
  children,
  disabled,
  problem,
  bare,
  heading,
  row,
}: InlineEditProps<T>) {
  const c = inlineEdit({ heading, row });
  const t = useUiText();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState<number>();
  const [error, setError] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (editing) box.current?.querySelector<HTMLElement>('input, [contenteditable="true"]')?.focus();
  }, [editing]);

  // Clicking anywhere outside the field cancels the edit and the saved value shows again, so there is no need to reach for
  // the cross. A drop-down's options are drawn outside the field, so a click on one is not a click outside it.
  useEffect(() => {
    if (!editing || saving) return;
    const away = (event: PointerEvent) => {
      const target = event.target;
      if (!(target instanceof Element) || box.current?.contains(target)) return;
      if (target.closest('[data-scope][data-part="content"], [data-scope][data-part="positioner"]')) return;
      setEditing(false);
    };
    document.addEventListener('pointerdown', away, true);
    return () => document.removeEventListener('pointerdown', away, true);
  }, [editing, saving]);

  const open = () => {
    setDraft(value);
    setError(null);
    setEditing(true);
  };
  const issue = editing && problem ? problem(draft) : null;
  const save = async () => {
    if (issue) return;
    setSaving(true);
    setError(null);
    try {
      await onSave(draft);
      setSaved(Date.now());
      setEditing(false);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : String(cause));
    } finally {
      setSaving(false);
    }
  };
  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      setEditing(false);
    } else if (event.key === 'Enter' && event.target instanceof HTMLInputElement) {
      event.preventDefault();
      void save();
    }
  };

  if (!editing) {
    const trigger = (
      <button
        type="button"
        className={c.value}
        disabled={disabled}
        aria-label={fill(t.editField, { label })}
        onClick={open}
      >
        {display}
      </button>
    );
    if (heading) {
      return (
        <h1 className={`${c.heading} ${titleRole({ level: 'h1' })}`}>
          {trigger}
          <SavedIndicator trigger={saved} />
        </h1>
      );
    }
    return (
      <div className={c.root}>
        {bare ? null : (
          <span className={c.label}>
            {label}
            <SavedIndicator trigger={saved} />
          </span>
        )}
        {trigger}
      </div>
    );
  }
  const editor = (
    // biome-ignore lint/a11y/noStaticElementInteractions: handles Enter and Escape from the editor inside it
    <div ref={box} className={c.editor} onKeyDown={onKeyDown}>
      {children(draft, setDraft)}
      <div className={c.actions}>
        <button
          type="button"
          className={c.confirm}
          aria-label={t.save}
          title={t.save}
          disabled={saving || Boolean(issue)}
          onClick={save}
        >
          ✓
        </button>
        <button
          type="button"
          className={c.dismiss}
          aria-label={t.cancel}
          title={t.cancel}
          disabled={saving}
          onClick={() => setEditing(false)}
        >
          ✕
        </button>
      </div>
      {issue || error ? (
        <p role="alert" className={c.error}>
          {issue ?? error}
        </p>
      ) : null}
    </div>
  );
  // The label stays where it was and the editor takes the value's place, so nothing moves when editing starts.
  if (heading || bare) return editor;
  return (
    <div className={c.root}>
      <span className={c.label}>{label}</span>
      {editor}
    </div>
  );
}

/**
 * A titled group of fields in one box, its rows divided by hairlines. Put each field, or each few short fields that sit
 * side by side, in a {@link FormGroupRow}. Slot recipe `formGroup`.
 *
 * @param props - the title, if it has one, and the rows.
 * @returns the group.
 */
export function FormGroup({ title, children }: { title?: string; children: ReactNode }) {
  const c = formGroup();
  const id = useId();
  return (
    <section className={c.root} aria-labelledby={title ? id : undefined}>
      {title ? (
        <h2 id={id} className={c.title}>
          {title}
        </h2>
      ) : null}
      <div className={c.box}>{children}</div>
    </section>
  );
}

/**
 * One row of a {@link FormGroup}: a field, or a few short ones side by side that wrap on a narrow screen.
 *
 * @param props - the fields.
 * @returns the row.
 */
export function FormGroupRow({ children }: { children: ReactNode }) {
  const c = formGroup();
  return <div className={c.row}>{children}</div>;
}
