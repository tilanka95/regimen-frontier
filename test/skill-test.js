// Checks for the Claude skill: bundled copies match app/, the CLI runs, and its numbers match the engine.
const fs = require('fs'), path = require('path'), { execFileSync } = require('child_process');
const root = path.join(__dirname, '..'), S = path.join(root, 'skills', 'regimen-frontier');
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL', m); } else console.log('ok  ', m); };
for (const f of ['engine.js', 'data.js']) ok(fs.readFileSync(path.join(root, 'app', f), 'utf8') === fs.readFileSync(path.join(S, 'scripts', f), 'utf8'), `skill ${f} is identical to app/${f} (run npm run sync)`);
ok(fs.readFileSync(path.join(root, 'docs', 'METHODS.md'), 'utf8') === fs.readFileSync(path.join(S, 'references', 'methods.md'), 'utf8'), 'skill methods.md matches docs/METHODS.md');
const rf = (...a) => execFileSync(process.execPath, [path.join(S, 'scripts', 'rf.js'), ...a], { encoding: 'utf8' });
const pr = JSON.parse(rf('prices', '--json'));
const hn = pr.prices.find(p => p.id === 'hn_low_b');
ok(hn && hn.valueBasedPricePer100mg > 200 && hn.valueBasedPricePer100mg < 330, `hn_low_b value-based price ${hn && hn.valueBasedPricePer100mg.toFixed(0)} in the expected range`);
ok(pr.caveats.some(c => /not clinical advice/i.test(c)), 'caveats include the not-clinical-advice line');
const s3 = JSON.parse(rf('summary', '--json', '--no-voi', '--set', 'threshold=11445'));
ok(s3.funded.length === 2 && s3.labelDosePenalty > 100, `3x GDP funds 2 regimens, penalty ${s3.labelDosePenalty.toFixed(0)} HALY`);
const tmp = path.join(require('os').tmpdir(), 'rf-scn.json');
fs.writeFileSync(tmp, JSON.stringify({ country: 'Test', products: [{ id: 'nivo_bios', vials: [{ mg: 100, usd: 100 }] }] }));
const sc = JSON.parse(rf('summary', '--json', '--no-voi', '--scenario', tmp));
ok(sc.country === 'Test' && sc.funded.some(f => f.id === 'hn_low_b'), 'scenario price cut makes the head and neck low-dose regimen fundable');
let threw = false; try { execFileSync(process.execPath, [path.join(S, 'scripts', 'rf.js'), 'summary', '--set', 'nope=1'], { stdio: 'pipe' }); } catch (e) { threw = true; }
ok(threw, 'unknown setting is rejected');
const man = JSON.parse(fs.readFileSync(path.join(root, '.claude-plugin', 'plugin.json'), 'utf8'));
ok(/^[a-z0-9][a-z0-9-]{0,62}[a-z0-9]$/.test(man.name) && man.version === require(path.join(root, 'package.json')).version, 'plugin.json name valid and version matches package.json');
console.log(fails ? `${fails} failed` : 'all passed'); process.exit(fails ? 1 : 0);
