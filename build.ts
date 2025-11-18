import { readdirSync, writeFileSync } from 'fs';
import info from './package.json' with { type: 'json' };

const entries = readdirSync('./src', { withFileTypes: false }).map(m => m.toString().replace(/\.ts/, ''));

info.exports = entries.reduce((obj, mod) => ({
  ...obj,
  [mod.startsWith('index.') ? '.' : `./${mod}.js`]: {
    import: `./dist/${mod}.js`,
    types: `./dist/${mod}.d.ts`
  }
}), {} as typeof info.exports);

writeFileSync('./package.json', JSON.stringify(info, null, 2));