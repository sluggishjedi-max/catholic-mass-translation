const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { spawnSync } = require('node:child_process');
const { buildFirebaseUploadPayload } = require('./firebase-upload-support');
const { COUNTRIES } = require('../functions/daily-schema');

const clone = value => JSON.parse(JSON.stringify(value));
function merge(base = {}, override = {}) {
  const result = clone(base);
  for (const [key, value] of Object.entries(override)) {
    result[key] = value && typeof value === 'object' && !Array.isArray(value)
      ? merge(result[key] || {}, value) : clone(value);
  }
  return result;
}

function createSpecialEditorBackend({ root = path.resolve(__dirname, '..'), countryIds = [] } = {}) {
  const registryPath = path.join(root, 'JS file', 'country_special_liturgies_v29.js');
  const compiler = path.join(root, 'tools', 'build-special-liturgies.py');
  const supportedCountries = new Set([...countryIds, ...Object.keys(COUNTRIES)]);
  function registry() {
    const context = {};
    vm.runInNewContext(fs.readFileSync(registryPath, 'utf8'), context);
    return context.countrySpecialLiturgies;
  }
  function countryFiles(country) {
    const profile = registry().countries[country] || (supportedCountries.has(country) && { jurisdiction: country, allSouls: {} });
    if (!profile || !/^[A-Z]{2,4}(?:-[A-Z]{2,3})?$/.test(country)) throw new Error('지원하지 않는 국가입니다.');
    const file = profile.definitionFile ? path.basename(profile.definitionFile, '.py') : country.toLowerCase().replaceAll('-', '_');
    if (!/^[a-z_]+$/.test(file)) throw new Error('국가 전례 파일이 없습니다.');
    return { profile, sidecar: path.join(root, 'tools', 'special_liturgies', 'editor_overrides', file + '.json') };
  }
  function patchFor(country) {
    const { profile, sidecar } = countryFiles(country);
    return fs.existsSync(sidecar) ? JSON.parse(fs.readFileSync(sidecar, 'utf8'))
      : { jurisdiction: profile.jurisdiction, vigils: [], celebrations: [], allSouls: {} };
  }
  function entries(country) {
    const data = registry(), profile = countryFiles(country).profile, output = [];
    for (const kind of ['celebrations', 'vigils']) {
      const map = new Map((data.universal[kind] || []).map(entry => [entry.id, entry]));
      (profile[kind] || []).forEach(entry => map.set(entry.id, merge(map.get(entry.id), entry)));
      map.forEach((entry, id) => output.push({ kind, id, entry }));
    }
    return clone(data.specialMassIds.map(id => output.find(item => item.id === id)).filter(Boolean));
  }
  function runCompiler(args) {
    const result = spawnSync(process.env.ORDO_PYTHON || 'python', ['-X', 'utf8', compiler, ...args], {
      cwd: root, encoding: 'utf8', windowsHide: true, timeout: 60000, maxBuffer: 1024 * 1024
    });
    if (result.error || result.status !== 0) throw new Error((result.error?.message || result.stderr || result.stdout).trim());
  }
  function save({ country, kind, id, entry }) {
    if (!entries(country).some(item => item.kind === kind && item.id === id)) throw new Error('편집할 수 없는 전례입니다.');
    if (!entry || typeof entry !== 'object' || Array.isArray(entry)) throw new Error('전례 정의가 필요합니다.');
    if (entry.id !== id) throw new Error('전례 ID가 일치하지 않습니다.');
    const { sidecar } = countryFiles(country), patch = patchFor(country);
    patch[kind] = [...(patch[kind] || []).filter(item => item.id !== id), clone(entry)];
    fs.mkdirSync(path.dirname(sidecar), { recursive: true });
    const candidate = sidecar + '.candidate.json';
    const before = fs.existsSync(sidecar) ? fs.readFileSync(sidecar) : null;
    const registryBefore = fs.readFileSync(registryPath);
    try {
      fs.writeFileSync(candidate, JSON.stringify(patch, null, 2) + '\n');
      runCompiler(['--validate-profile', candidate]);
      fs.renameSync(candidate, sidecar);
      runCompiler([]);
    } catch (error) {
      if (before) fs.writeFileSync(sidecar, before);
      else if (fs.existsSync(sidecar)) fs.unlinkSync(sidecar);
      fs.writeFileSync(registryPath, registryBefore);
      throw error;
    } finally {
      if (fs.existsSync(candidate)) fs.unlinkSync(candidate);
    }
    return { file: path.relative(root, sidecar).replace(/\\/g, '/'), entries: entries(country) };
  }
  function state() {
    const data = registry();
    const codes = [...new Set(['KR', ...supportedCountries, ...Object.keys(data.countries)])];
    const countries = codes.map(code => {
      const [name, language] = COUNTRIES[code] || (code === 'INTL' ? ['공통 전례','EN'] : [code,code]);
      return { code, name, language, draftGroup: data.countries[code]?.definitionFile || code };
    });
    return { countries, languages: ['KR','VN','EN','JP','LA','ZH','IT','PT','ES','DE'] };
  }
  function firebaseExport() {
    const directory = path.join(root, 'tools', 'special_liturgies', 'editor_overrides');
    const ids = new Set(registry().specialMassIds);
    const items = fs.existsSync(directory) ? fs.readdirSync(directory).filter(file => file.endsWith('.json')).flatMap(file => {
      const patch = JSON.parse(fs.readFileSync(path.join(directory, file), 'utf8'));
      const jurisdictions = Array.isArray(patch.jurisdiction) ? patch.jurisdiction : [patch.jurisdiction];
      const orderOnly = ({data, sourceTextFallbacks, ...entry}) => entry;
      const vigils = (patch.vigils || []).filter(entry => ids.has(entry.id)).map(orderOnly);
      const celebrations = (patch.celebrations || []).filter(entry => ids.has(entry.id)).map(orderOnly);
      return jurisdictions.map(jurisdiction => ({ jurisdiction, vigils, celebrations, __firebaseDocId: jurisdiction }));
    }) : [];
    return buildFirebaseUploadPayload({ collectionName: 'country_special_liturgies', label: '특수미사', items, idPrefix: 'special' });
  }
  return { state, entries, save, firebaseExport };
}
module.exports = { createSpecialEditorBackend };
