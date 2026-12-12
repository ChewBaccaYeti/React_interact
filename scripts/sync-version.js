const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const packagePath = path.join(root, 'package.json');
const lockPath = path.join(root, 'package-lock.json');
const dryRun = process.argv.includes('--dry-run');

function versionForCommitCount(count) {
  const major = Math.floor(count / 100);
  const minor = Math.floor(count / 10) % 10;
  const patch = count % 10;

  return `${major}.${minor}.${patch}`;
}

const committedCount = Number(
  execFileSync('git', ['rev-list', '--count', 'HEAD'], {
    cwd: root,
    encoding: 'utf8',
  }).trim(),
);
const nextVersion = versionForCommitCount(committedCount + 1);
const packageJson = JSON.parse(fs.readFileSync(packagePath, 'utf8'));
const lockJson = JSON.parse(fs.readFileSync(lockPath, 'utf8'));

if (dryRun) {
  console.log(`Current commits: ${committedCount}`);
  console.log(`Next commit version: ${nextVersion}`);
  process.exit(0);
}

packageJson.version = nextVersion;
lockJson.version = nextVersion;
lockJson.packages[''].version = nextVersion;

fs.writeFileSync(packagePath, `${JSON.stringify(packageJson, null, 2)}\n`);
fs.writeFileSync(lockPath, `${JSON.stringify(lockJson, null, 2)}\n`);
console.log(`Version set to ${nextVersion} for commit ${committedCount + 1}.`);
