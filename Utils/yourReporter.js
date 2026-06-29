/**
 * A small, self-contained custom Playwright reporter.
 *
 * It prints a clean run summary (total / passed / failed / skipped + duration)
 * at the end of a run. It tallies the FINAL outcome per test (so retries don't
 * double-count) and has no external dependencies, so it is safe to use in CI.
 * Wire it up in playwright.config.js.
 *
 * @implements {import('@playwright/test/reporter').Reporter}
 */
export default class MyReporter {
  constructor() {
    this.startedAt = 0;
    this.total = 0;
    /** @type {Map<string, string>} testId -> latest status (overwritten on retry) */
    this.outcomes = new Map();
  }

  onBegin(config, suite) {
    this.startedAt = Date.now();
    this.total = suite.allTests().length;
    console.log(`\n▶ Starting run with ${this.total} test(s)\n`);
  }

  onTestEnd(test, result) {
    // Keep only the latest attempt's status, so a flaky test that passes on
    // retry is counted once, as passed.
    this.outcomes.set(test.id, result.status);
  }

  onEnd(result) {
    let passed = 0;
    let failed = 0;
    let skipped = 0;
    for (const status of this.outcomes.values()) {
      if (status === 'passed') passed++;
      else if (status === 'skipped') skipped++;
      else failed++; // failed | timedOut | interrupted
    }

    const seconds = ((Date.now() - this.startedAt) / 1000).toFixed(1);
    const passRate = this.total ? ((passed / this.total) * 100).toFixed(1) : '0.0';

    console.log('\n──────────── Run summary ────────────');
    console.log(`  Result    : ${result.status}`);
    console.log(`  Total     : ${this.total}`);
    console.log(`  Passed    : ${passed}`);
    console.log(`  Failed    : ${failed}`);
    console.log(`  Skipped   : ${skipped}`);
    console.log(`  Pass rate : ${passRate}%`);
    console.log(`  Duration  : ${seconds}s`);
    console.log('─────────────────────────────────────\n');
  }
}
