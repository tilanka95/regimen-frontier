// Checks for the Claude skill: bundled copies match app/, the CLI runs, and its numbers match the engine.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), S = path.join(root, 'skills', 'regimen-frontier');
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
for (const f of ['engine.js', 'data.js', 'global.js']) ok(fs.readFileSync(path.join(root, 'app', f), 'utf8') === fs.readFileSync(path.join(S, 'scripts', f), 'utf8'), `skill ${f} is identical to app/${f} (run npm run sync)`);
ok(fs.readFileSync(path.join(root, 'docs', 'METHODS.md'), 'utf8') === fs.readFileSync(path.join(S, 'references', 'methods.md'), 'utf8'), 'skill methods.md matches docs/METHODS.md');
const rf = (...a) => execFileSync(process.execPath, [path.join(S, 'scripts', 'rf.js'), ...a], { encoding: 'utf8' });
const pr = JSON.parse(rf('prices', '--json'));
const hn = pr.prices.find(p => p.id === 'hn_low_b');
ok(hn && hn.valueBasedPricePer100mg > 280 && hn.valueBasedPricePer100mg < 450, `hn_low_b value-based price ${hn && hn.valueBasedPricePer100mg.toFixed(0)} in the expected range`);
ok(pr.caveats.some(c => /not clinical advice/i.test(c)), 'caveats include the not-clinical-advice line');
const s3 = JSON.parse(rf('summary', '--json', '--no-voi', '--set', 'threshold=15006'));
ok(s3.funded.length === 1 && s3.funded[0].id === 'hn_low_o' && s3.labelDosePenalty > 50, `3x GDP funds only originator low-dose nivolumab in head and neck, penalty ${s3.labelDosePenalty.toFixed(0)} HALY`);
const tmp = path.join(require('os').tmpdir(), 'rf-scn.json');
fs.writeFileSync(tmp, JSON.stringify({ country: 'Test', products: [{ id: 'nivo_bios', available: true, vials: [{ mg: 100, usd: 100 }] }] }));
const sc = JSON.parse(rf('summary', '--json', '--no-voi', '--scenario', tmp));
ok(sc.country === 'Test' && sc.funded.some(f => f.id === 'hn_low_b'), 'scenario price cut makes the head and neck low-dose regimen fundable');
const w = JSON.parse(rf('world', 'hn_low_o', '--json'));
ok(w.countries.length === 174 && w.countries.every(c => c.valueBasedPricePer100mg >= 0), 'world command returns a value-based price for 174 countries');
let threw = false; try { execFileSync(process.execPath, [path.join(S, 'scripts', 'rf.js'), 'summary', '--set', 'nope=1'], { stdio: 'pipe' }); } catch (e) { threw = true; }
ok(threw, 'unknown setting is rejected');
const man = JSON.parse(fs.readFileSync(path.join(root, '.claude-plugin', 'plugin.json'), 'utf8'));
const ver = require(path.join(root, 'package.json')).version;
ok(/^[a-z0-9][a-z0-9-]{0,62}[a-z0-9]$/.test(man.name) && man.version === ver, 'engine plugin.json name valid and version matches package.json');
// Directory plugin: text and images only, allowed manifest fields, results built by the current engine version.
const DP = path.join(root, 'plugin', 'regimen-frontier');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]);
const files = walk(DP).map(f => path.relative(DP, f).split(path.sep).join('/'));
ok(files.every(f => /\.(md|json|png)$/.test(f) || f === 'LICENSE'), 'directory plugin holds only Markdown, JSON, PNG and LICENSE: ' + files.join(', '));
ok(files.every(f => !fs.readFileSync(path.join(DP, f)).slice(0, 2).equals(Buffer.from('#!'))), 'no file starts with #!');
const dman = JSON.parse(fs.readFileSync(path.join(DP, '.claude-plugin', 'plugin.json'), 'utf8'));
const allowed = ['name', 'displayName', 'version', 'description', 'author', 'homepage', 'repository', 'license', 'keywords'];
ok(dman.name === 'regimen-frontier' && dman.version === ver && Object.keys(dman).every(k => allowed.includes(k)), 'directory plugin.json uses standard fields and the current version');
for (const f of ['results.md', 'countries.md', 'economics.md', 'global.md']) ok(fs.readFileSync(path.join(DP, 'skills', 'regimen-frontier', 'references', f), 'utf8').includes('engine, version ' + ver), f + ' was built by the current engine version (run npm run build-plugin)');
console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
