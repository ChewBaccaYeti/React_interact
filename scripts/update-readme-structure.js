const { execFileSync } = require('node:child_process');
const fs = require('node:fs');
const path = require('node:path');

const root = path.resolve(__dirname, '..');
const readmePath = path.join(root, 'README.md');
const treePath = path.join(root, 'tree.txt');
const begin = '<!-- BEGIN GENERATED STRUCTURE -->';
const end = '<!-- END GENERATED STRUCTURE -->';
const ignored = new Set([
  '.git',
  'node_modules',
  'build',
  'coverage',
  'dist',
  '.cache',
  '.DS_Store',
]);

const files = execFileSync('git', ['ls-files', '-z'], {
  cwd: root,
  encoding: 'utf8',
})
  .split('\0')
  .filter(Boolean)
  .filter((file) => !file.split('/').some((part) => ignored.has(part)))
  .filter((file) => !file.startsWith('.husky/_/'))
  .filter((file) => fs.existsSync(path.join(root, file)))
  .sort((a, b) => a.localeCompare(b));

const tree = new Map();
for (const file of files) {
  let branch = tree;
  const parts = file.split('/');

  parts.forEach((part, index) => {
    const isFile = index === parts.length - 1;
    if (!branch.has(part)) branch.set(part, isFile ? null : new Map());
    if (!isFile) branch = branch.get(part);
  });
}

function renderTree(branch, prefix = '') {
  const entries = [...branch.entries()].sort(([a, aValue], [b, bValue]) => {
    const aIsFile = aValue === null;
    const bIsFile = bValue === null;
    return Number(aIsFile) - Number(bIsFile) || a.localeCompare(b);
  });

  return entries.flatMap(([name, children], index) => {
    const last = index === entries.length - 1;
    const line = `${prefix}${last ? '└── ' : '├── '}${name}`;
    return children === null
      ? [line]
      : [line, ...renderTree(children, `${prefix}${last ? '    ' : '│   '}`)];
  });
}

const output = ['.', ...renderTree(tree)].join('\n');
const readme = fs.readFileSync(readmePath, 'utf8');
let start = readme.indexOf(begin);
let finish = readme.indexOf(end);
let prefix = readme;
let suffix = '';

if (start === -1 && finish === -1) {
  const sectionStart = readme.indexOf('## STRUCTURE');
  if (sectionStart === -1) throw new Error('README must contain a STRUCTURE section.');
  prefix = readme.slice(0, sectionStart);
  suffix = '\n\n![Hooks](https://github.com/ChewBaccaYeti/React/blob/main/public/Hooks.png?raw=true)\n';
  start = prefix.length;
  finish = start;
} else if (start === -1 || finish === -1 || finish < start) {
  throw new Error('README generated structure markers are incomplete.');
} else {
  prefix = readme.slice(0, start);
  suffix = readme.slice(finish + end.length);
}

const generatedBlock = `${begin}\n\n\`\`\`text\n${output}\n\`\`\`\n\n${end}`;
const updatedReadme = `${prefix}${generatedBlock}${suffix}`;

fs.writeFileSync(readmePath, updatedReadme);
fs.writeFileSync(treePath, `${output}\n`);
console.log(`Updated README structure and tree.txt (${files.length} tracked files).`);
