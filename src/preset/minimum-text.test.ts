import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const recipe = (file: string) =>
  readFileSync(new URL(`./recipes/${file}`, import.meta.url), 'utf8');

/** A text size below body: `textSize('body', 'sm')`, `textLine('mono', 'xs')`, `textStyle: 'sm'`. */
const SMALL = /text(Size|Line|Role|Trim)\(\s*'(body|mono)',\s*'(xs|sm)'|textStyle:\s*'(xs|sm)'/;

/** The part of a source file that defines one exported recipe. */
function section(source: string, name: string) {
  const start = source.indexOf(`export const ${name}`);
  const next = source.indexOf('\nexport const ', start + 1);
  return source.slice(start, next === -1 ? undefined : next);
}

describe('minimum text size', () => {
  it('keeps the player bar at body size', () => {
    expect(recipe('player.ts')).not.toMatch(SMALL);
  });

  it('keeps the data rows, heading included, at body size', () => {
    expect(recipe('data-rows.ts')).not.toMatch(SMALL);
  });

  it('keeps the site footer at body size', () => {
    expect(section(recipe('chrome.ts'), 'siteFooter')).not.toMatch(SMALL);
  });
});
