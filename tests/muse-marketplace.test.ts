import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readdir, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import test from 'node:test';

async function treeFiles(dir: string, prefix = '', symlinks: string[] = []): Promise<string[]> {
  const entries = await readdir(dir, { withFileTypes: true });
  const files: string[] = [];
  for (const entry of entries) {
    const path = prefix ? `${prefix}/${entry.name}` : entry.name;
    if (entry.isSymbolicLink()) symlinks.push(path);
    if (entry.isDirectory()) files.push(...await treeFiles(join(dir, entry.name), path, symlinks));
    else files.push(path);
  }
  return files.sort();
}

test('Muse marketplace bundle matches the pinned upstream payload', async () => {
  const lock = JSON.parse(await readFile('upstream.lock.json', 'utf8')) as { version: string; files: Record<string, string> };
  const expected = Object.keys(lock.files).filter(path => path.startsWith('skills/')).sort();
  const bundle = join('plugins', 'tabilet-skills');
  const symlinks: string[] = [];
  const shipped = await treeFiles(join(bundle, 'skills'), '', symlinks);
  assert.deepEqual(symlinks, [], 'Muse rejects plugin packages containing symlinks');
  assert.deepEqual(shipped, expected.map(path => path.slice('skills/'.length)));
  for (const path of expected) {
    const digest = createHash('sha256').update(await readFile(join(bundle, path))).digest('hex');
    assert.equal(digest, lock.files[path], path);
  }
  const manifest = JSON.parse(await readFile(join(bundle, '.muse-plugin', 'plugin.json'), 'utf8'));
  assert.equal(manifest.schemaVersion, 1);
  assert.equal(manifest.name, 'tabilet-skills');
  assert.equal(manifest.version, lock.version);
  assert.equal(manifest.compat.manifestDir, '.muse-plugin');
  const names = expected.filter(path => /^skills\/[^/]+\/SKILL\.md$/.test(path)).map(path => path.split('/')[1]).sort();
  assert.equal(names.length, 7);
  assert.deepEqual(manifest.capabilities.skills, names.map(name => ({ id: name, path: `skills/${name}/SKILL.md`, enabledDefault: true })));
  const catalog = JSON.parse(await readFile(join('.claude-plugin', 'marketplace.json'), 'utf8'));
  assert.equal(catalog.name, 'tabilet');
  assert.deepEqual(catalog.plugins.map((p: { name: string; source: string }) => [p.name, p.source]), [['tabilet-skills', './plugins/tabilet-skills']]);
});
