import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * `rail` and `bar` are border widths, not sizes. A recipe that writes `height: 'rail'` looks it up in `sizes`, finds
 * nothing and drops the value, so an underline built from it has no height and is invisible. It must be written
 * `token(borderWidths.rail)`. This is how the header's accent underline went missing.
 */
describe('border-width tokens used as lengths', () => {
  const dir = join(__dirname, 'recipes');
  const files = readdirSync(dir).filter((name) => name.endsWith('.ts') && !name.endsWith('.test.ts'));

  it.each(files)('%s has no size property set to the bare name of a border width', (name) => {
    const source = readFileSync(join(dir, name), 'utf8');
    const bad = [...source.matchAll(/\b(?:height|width|minHeight|minWidth|maxHeight|maxWidth):\s*'(rail|hairline)'/g)];
    expect(bad.map((m) => m[0])).toEqual([]);
  });
});
