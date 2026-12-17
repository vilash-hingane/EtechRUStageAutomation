const { spawnSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const projectRoot = path.resolve(__dirname, '..');
const allureResultsDir = path.join(
  projectRoot,
  'reports',
  'e2e',
  'allure-results',
);
const playwrightCli = require.resolve('@playwright/test/cli');
const allureCli = path.join(
  path.dirname(require.resolve('allure-commandline')),
  'bin',
  'allure',
);

fs.rmSync(allureResultsDir, { recursive: true, force: true });

const testRun = spawnSync(
  process.execPath,
  [playwrightCli, 'test', ...process.argv.slice(2)],
  { cwd: projectRoot, stdio: 'inherit' },
);

if (testRun.error) {
  throw testRun.error;
}

const reportRun = spawnSync(
  process.execPath,
  [
    allureCli,
    'generate',
    allureResultsDir,
    '--clean',
    '-o',
    path.join(projectRoot, 'reports', 'e2e', 'allure-report'),
  ],
  { cwd: projectRoot, stdio: 'inherit' },
);

if (reportRun.error) {
  throw reportRun.error;
}

process.exitCode =
  testRun.status === 0 ? reportRun.status ?? 1 : testRun.status ?? 1;
