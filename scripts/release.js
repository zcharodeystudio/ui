const { execSync } = require('child_process');
const fs = require('fs');

const message = execSync('git log -1 --pretty=%B', { encoding: 'utf8' });
if (message.startsWith('chore: release')) process.exit(0);

const publishOnly = process.env.PUBLISH_ONLY === '1';
if (!publishOnly) {
  const breaking = /^feat!:|^fix!:/.test(message) || message.includes('\nBREAKING CHANGE:');
  const feat = message.startsWith('feat:');
  const fix = message.startsWith('fix:');
  if (!breaking && !feat && !fix) process.exit(0);
  const kind = breaking ? 'major' : feat ? 'minor' : 'patch';
  execSync(`npm version ${kind} --no-git-tag-version`, { stdio: 'inherit' });
}

execSync('npm run build', { stdio: 'inherit' });
execSync('npm publish', { stdio: 'inherit' });

if (publishOnly) process.exit(0);

const version = JSON.parse(fs.readFileSync('package.json', 'utf8')).version;
execSync('git config user.email "github-actions[bot]@users.noreply.github.com"');
execSync('git config user.name "github-actions[bot]"');
const paths = ['package.json', 'package-lock.json'].filter((file) => fs.existsSync(file));
execSync(`git add ${paths.join(' ')}`);
execSync(`git commit -m "chore: release ${version}"`);
execSync(`git tag v${version}`);
execSync('git push origin HEAD:main --follow-tags');
