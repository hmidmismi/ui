// packages/ui/tests/visual/judge.mjs
// Whether a Vitest JSON result passed. A file that fails to load has no failed assertions, so the files and the run's
// own verdict count too, and a run with no checks has not passed.
export function judge(result) {
  const tests = result.testResults.flatMap((file) => file.assertionResults);
  const failed = tests.filter((t) => t.status === 'failed');
  const broken = result.testResults.filter(
    (file) => file.status === 'failed' && !file.assertionResults.some((t) => t.status === 'failed')
  );
  const ok = result.success === true && failed.length === 0 && broken.length === 0 && tests.length > 0;
  return { tests, failed, broken, ok };
}
