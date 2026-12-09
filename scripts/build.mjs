import { build } from 'esbuild';
import { cp, mkdir, readdir, rm, writeFile, readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { stage, root } from './upstream.mjs';
await stage();
// Generate the Muse plugin bundle from the staged payload, like dist/.
// It is committed because a Muse marketplace clones this repository.
const lock = JSON.parse(await readFile(join(root, 'upstream.lock.json'), 'utf8'));
const bundle = join(root, 'plugins', 'tabilet-skills');
const skillNames = (await readdir(join(root, 'payload', 'skills'), { withFileTypes: true }))
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort();
await rm(join(bundle, 'skills'), { recursive: true, force: true });
await cp(join(root, 'payload', 'skills'), join(bundle, 'skills'), { recursive: true });
const manifest = {
  schemaVersion: 1,
  name: 'tabilet-skills',
  displayName: 'Tabilet Skills',
  version: lock.version,
  description: 'Seven shared memory-bank skills from tabilet/skills: archive, init, upgrade, propose, reconcile, next, and goal. Skills only; no dashboard.',
  compat: { source: 'native', manifestDir: '.muse-plugin' },
  capabilities: { skills: skillNames.map(name => ({ id: name, path: `skills/${name}/SKILL.md`, enabledDefault: true })) },
};
await mkdir(join(bundle, '.muse-plugin'), { recursive: true });
await writeFile(join(bundle, '.muse-plugin', 'plugin.json'), JSON.stringify(manifest, null, 2) + '\n');
const notices = await Promise.all(['zod', '@deepseek-ai/dsh-util-workspace-path'].map(async name => `${name}\n\n${await readFile(join(root, 'node_modules', name, 'LICENSE'), 'utf8')}`));
await writeFile(join(root, 'THIRD-PARTY-NOTICES.txt'), notices.join('\n\n---\n\n'));
await mkdir(join(root, 'dist'), { recursive: true });
await build({ entryPoints: [join(root, 'src/host.ts')], outfile: join(root, 'dist/host.js'), bundle: true, packages: 'external', platform: 'node', format: 'esm', target: 'node24' });
const client = await build({ entryPoints: [join(root, 'src/client.tsx')], write: false, bundle: true, external: ['react', 'react/jsx-runtime', '@deepseek-ai/cordis'], platform: 'browser', format: 'cjs', target: 'es2022', jsx: 'automatic' });
await writeFile(join(root, 'dist/client.js'), 'window.__ModuleLoader__.load({ id: "tabilet-skills", factory: (require) => { var module = {exports:{}}; var exports = module.exports;\n' + client.outputFiles[0].text + '\nreturn module.exports; }});\n');
await writeFile(join(root, 'dist/host.d.ts'), 'import type { Context } from "@deepseek-ai/cordis";\nexport declare const name = "tabilet-skills";\nexport declare const inject: string[];\nexport declare function apply(ctx: Context): void;\n');
