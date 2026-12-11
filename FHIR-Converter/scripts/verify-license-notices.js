const fs = require('node:fs');
const path = require('node:path');

const project = path.resolve(__dirname, '..');
const notices = new Set(
    fs.readFileSync(path.join(project, 'THIRD-PARTY-NOTICES.txt'), 'utf8').split(/\r?\n/),
);
const required = new Set();
const installer = fs.readFileSync(path.join(project, 'client/scripts/install-engine.sh'), 'utf8');
const engineVersion = installer.match(/^version="([^"]+)"\r?$/m)?.[1];
if (!engineVersion) {
    throw new Error('Could not read the pinned FHIR converter engine version.');
}
required.add('Engine: Servicewell.Fhir.Liquid.Converter.Tool ' + engineVersion);

for (const lockPath of ['package-lock.json', 'client/package-lock.json', 'server/package-lock.json']) {
    const lock = JSON.parse(fs.readFileSync(path.join(project, lockPath), 'utf8'));
    for (const [location, entry] of Object.entries(lock.packages)) {
        if (location && !entry.dev && entry.version) {
            const name = location.split('node_modules/').at(-1);
            required.add('[npm] ' + name + ' ' + entry.version);
        }
    }
}

const engine = path.join(project, 'client/engine');
const depsPath = path.join(engine, 'Microsoft.Health.Fhir.Liquid.Converter.Tool.deps.json');
const deps = JSON.parse(fs.readFileSync(depsPath, 'utf8'));
for (const [id, entry] of Object.entries(deps.targets[deps.runtimeTarget.name])) {
    if (deps.libraries[id].type !== 'package') {
        continue;
    }
    const assets = ['runtime', 'native', 'resources', 'runtimeTargets']
        .flatMap(group => Object.keys(entry[group] || {}));
    const shipsAsset = assets.some(asset => {
        const parts = asset.split('/');
        const basename = parts.at(-1);
        return basename !== '_._' && [
            path.join(engine, asset),
            path.join(engine, ...parts.slice(-2)),
            path.join(engine, basename),
        ].some(candidate => fs.existsSync(candidate));
    });
    if (shipsAsset) {
        const [name, version] = id.split('/');
        required.add('[NuGet] ' + name + ' ' + version);
    }
}

const missing = [...required].filter(line => !notices.has(line));
if (missing.length) {
    throw new Error('Update THIRD-PARTY-NOTICES.txt before packaging:\n' + missing.join('\n'));
}
console.log('Third-party notices cover all locked npm packages and the redistributed engine assets.');
