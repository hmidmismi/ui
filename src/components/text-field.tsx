import * as Field from './field';
import { Input } from './input';

/**
 * A labelled text input. With `error` set it is marked invalid and the message shows under it.
 *
 * @param props - the label, the value, what to do on change, and optionally the placeholder and an error.
 * @returns the field.
 */
export function TextField({
  label,
  value,
  onChange,
  disabled,
  placeholder,
  error,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
  placeholder?: string;
  error?: string | null;
}) {
  return (
    <Field.Root disabled={disabled} invalid={Boolean(error)}>
      <Field.Label>{label}</Field.Label>
      <Input value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)} />
      {error ? <Field.ErrorText>{error}</Field.ErrorText> : null}
    </Field.Root>
  );
}
