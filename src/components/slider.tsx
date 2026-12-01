import { slider } from '../../styled-system/recipes';

/** Props for {@link Slider}. */
type SliderProps = {
  /** The accessible name. */
  label: string;
  min: number;
  max: number;
  step?: number;
  value: number;
  onChange: (value: number) => void;
  /** The value as it is spoken, such as `1:05 of 3:40`; without it the number is read. */
  valueText?: string;
  /** `fill` takes the width of its container; `short` is a fixed short slider. */
  size?: 'fill' | 'short';
};

/**
 * A range input in the accent color, for a position or a level.
 *
 * @param props - the name, range, value and change handler.
 * @returns the slider.
 */
export function Slider({ label, min, max, step = 1, value, onChange, valueText, size }: SliderProps) {
  return (
    <input
      type="range"
      className={slider({ size })}
      aria-label={label}
      aria-valuetext={valueText}
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={(event) => onChange(Number(event.target.value))}
    />
  );
}
