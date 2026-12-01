/**
 * The highlighted option after an arrow key in a list that wraps around, where `-1` is no highlight: down from there is
 * the first option and up is the last.
 */
export const nextOption = (active: number, step: 1 | -1, count: number): number => {
  if (active < 0) return step === 1 ? 0 : count - 1;
  return (active + step + count) % count;
};
