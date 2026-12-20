const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const zlib = require('node:zlib');
const Module = require('node:module');
const { test } = require('node:test');
const esbuild = require('esbuild');

function loadTsModule(relPath) {
  const source = path.resolve(__dirname, relPath);
  const compiled = esbuild.buildSync({
    entryPoints: [source],
    bundle: true,
    platform: 'node',
    format: 'cjs',
    write: false,
  }).outputFiles[0].text;
  const loaded = new Module(source);
  loaded.filename = source;
  loaded.paths = Module._nodeModulePaths(path.dirname(source));
  loaded._compile(compiled, source);
  return loaded.exports;
}

const {
  extractCubismCoreFromZipBuffer,
  validateCubismCoreBuffer,
} = loadTsModule('../electron/cubism-core-helper.ts');
const {
  CHARACTER_EMOTION_MAP,
  DEFAULT_CHARACTER_PERSONAS,
} = loadTsModule('../shared/emotion-map.ts');

const repoRoot = path.resolve(__dirname, '../..');
const modelDir = path.resolve(__dirname, '../live2d/BaiLongSiShu');
const modelJsonPath = path.join(modelDir, 'BaiLongSiShu.model3.json');

function buildZipBuffer(entries) {
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  for (const entry of entries) {
    const nameBuf = Buffer.from(entry.name, 'utf8');
    const rawBuf = Buffer.from(entry.data);
    const method = entry.store ? 0 : 8;
    const compBuf = entry.store ? rawBuf : zlib.deflateRawSync(rawBuf);
    const flags = entry.dataDescriptor ? 0x0008 : 0;

    const localHeader = Buffer.alloc(30);
    localHeader.writeUInt32LE(0x04034b50, 0);
    localHeader.writeUInt16LE(20, 4);
    localHeader.writeUInt16LE(flags, 6);
    localHeader.writeUInt16LE(method, 8);
    localHeader.writeUInt32LE(0, 14);
    localHeader.writeUInt32LE(entry.dataDescriptor ? 0 : compBuf.length, 18);
    localHeader.writeUInt32LE(entry.dataDescriptor ? 0 : rawBuf.length, 22);
    localHeader.writeUInt16LE(nameBuf.length, 26);
    localHeader.writeUInt16LE(0, 28);
    localParts.push(localHeader, nameBuf, compBuf);

    const centralHeader = Buffer.alloc(46);
    centralHeader.writeUInt32LE(0x02014b50, 0);
    centralHeader.writeUInt16LE(20, 4);
    centralHeader.writeUInt16LE(20, 6);
    centralHeader.writeUInt16LE(flags, 8);
    centralHeader.writeUInt16LE(method, 10);
    centralHeader.writeUInt32LE(0, 16);
    centralHeader.writeUInt32LE(compBuf.length, 20);
    centralHeader.writeUInt32LE(rawBuf.length, 24);
    centralHeader.writeUInt16LE(nameBuf.length, 28);
    centralHeader.writeUInt16LE(0, 30);
    centralHeader.writeUInt16LE(0, 32);
    centralHeader.writeUInt16LE(0, 34);
    centralHeader.writeUInt16LE(0, 36);
    centralHeader.writeUInt32LE(0, 38);
    centralHeader.writeUInt32LE(offset, 42);
    centralParts.push(centralHeader, nameBuf);

    offset += localHeader.length + nameBuf.length + compBuf.length;
  }

  const cdBuf = Buffer.concat(centralParts);
  const eocd = Buffer.alloc(22);
  eocd.writeUInt32LE(0x06054b50, 0);
  eocd.writeUInt16LE(0, 4);
  eocd.writeUInt16LE(0, 6);
  eocd.writeUInt16LE(entries.length, 8);
  eocd.writeUInt16LE(entries.length, 10);
  eocd.writeUInt32LE(cdBuf.length, 12);
  eocd.writeUInt32LE(offset, 16);
  eocd.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, cdBuf, eocd]);
}

function findFilesByName(rootDir, targetLower) {
  const hits = [];
  const stack = [rootDir];
  while (stack.length > 0) {
    const dir = stack.pop();
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch {
      continue;
    }
    for (const entry of entries) {
      if (entry.name === 'node_modules' || entry.name === '.git' || entry.name === 'dist-app') continue;
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) stack.push(full);
      else if (entry.isFile() && entry.name.toLowerCase() === targetLower) hits.push(full);
    }
  }
  return hits;
}

test('built-in BaiLongSiShu Live2D model3.json references existing assets only', () => {
  assert(fs.existsSync(modelJsonPath), 'BaiLongSiShu.model3.json must exist');
  const model = JSON.parse(fs.readFileSync(modelJsonPath, 'utf8'));
  const refs = model.FileReferences;
  assert(refs && refs.Moc, 'Moc reference required');
  assert(fs.existsSync(path.join(modelDir, refs.Moc)), `missing moc: ${refs.Moc}`);
  assert(Array.isArray(refs.Textures) && refs.Textures.length > 0);
  for (const tex of refs.Textures) {
    assert(fs.existsSync(path.join(modelDir, tex)), `missing texture: ${tex}`);
  }
  if (refs.Physics) assert(fs.existsSync(path.join(modelDir, refs.Physics)));
  if (refs.DisplayInfo) assert(fs.existsSync(path.join(modelDir, refs.DisplayInfo)));
  assert.equal(refs.Expressions.length, 8);
  for (const exp of refs.Expressions) {
    assert(fs.existsSync(path.join(modelDir, exp.File)), `missing expression: ${exp.File}`);
  }
  const motionGroups = Object.keys(refs.Motions);
  assert.equal(motionGroups.length, 4);
  for (const group of motionGroups) {
    for (const item of refs.Motions[group]) {
      assert(fs.existsSync(path.join(modelDir, item.File)), `missing motion: ${item.File}`);
    }
  }
});

test('repository strictly excludes proprietary live2dcubismcore.min.js', () => {
  const hits = findFilesByName(repoRoot, 'live2dcubismcore.min.js');
  assert.deepEqual(hits, [], `forbidden proprietary file found: ${hits.join(', ')}`);
});

test('open-source BaiLongSiShu.cmo3 project file is present and reasonably sized', () => {
  const cmo3Path = path.join(repoRoot, 'live2d-source', 'BaiLongSiShu.cmo3');
  assert(fs.existsSync(cmo3Path), 'live2d-source/BaiLongSiShu.cmo3 must exist');
  const sizeBytes = fs.statSync(cmo3Path).size;
  assert(sizeBytes > 1 * 1024 * 1024, `unexpectedly small .cmo3: ${sizeBytes} bytes`);
  assert(sizeBytes < 50 * 1024 * 1024, `unexpectedly large .cmo3: ${sizeBytes} bytes`);
});

test('BaiLongSiShu persona and emotion map align with model3.json declarations', () => {
  const model = JSON.parse(fs.readFileSync(modelJsonPath, 'utf8'));
  const expNames = new Set(model.FileReferences.Expressions.map((e) => e.Name));
  const motionGroups = new Set(Object.keys(model.FileReferences.Motions));

  assert(DEFAULT_CHARACTER_PERSONAS.BaiLongSiShu, 'BaiLongSiShu persona must exist');
  const map = CHARACTER_EMOTION_MAP.BaiLongSiShu;
  assert(map, 'BaiLongSiShu emotion map must exist');

  for (const emo of ['happy', 'sad', 'angry', 'surprised']) {
    const rule = map[emo];
    assert(rule, `missing emotion rule: ${emo}`);
    const exps = Array.isArray(rule.expression) ? rule.expression : rule.expression ? [rule.expression] : [];
    for (const name of exps) {
      assert(expNames.has(name), `emotion ${emo} references unknown expression: ${name}`);
    }
    const motions = Array.isArray(rule.motion) ? rule.motion : rule.motion ? [rule.motion] : [];
    for (const group of motions) {
      assert(motionGroups.has(group), `emotion ${emo} references unknown motion group: ${group}`);
    }
  }
});

test('extractCubismCoreFromZipBuffer handles nested deflate, store + data descriptor, traversal and invalid payloads', () => {
  const fakeCore = `/* mock */ var Live2DCubismCore = { Version: "test" }; ${'a'.repeat(1200)}`;
  assert.equal(validateCubismCoreBuffer(Buffer.from(fakeCore)), true);
  assert.equal(validateCubismCoreBuffer(Buffer.from('not core content')), false);

  const nestedZip = buildZipBuffer([
    { name: 'CubismSdkForWeb-5-r.1/README.md', data: 'readme' },
    { name: 'CubismSdkForWeb-5-r.1/Core/live2dcubismcore.min.js', data: fakeCore, dataDescriptor: true },
  ]);
  const extractedNested = extractCubismCoreFromZipBuffer(nestedZip);
  assert(extractedNested, 'should extract nested core even with data descriptor flag');
  assert.equal(extractedNested.toString('utf8'), fakeCore);

  const storeZip = buildZipBuffer([
    { name: 'live2dcubismcore.min.js', data: fakeCore, store: true },
  ]);
  const extractedStore = extractCubismCoreFromZipBuffer(storeZip);
  assert(extractedStore, 'should extract stored core');
  assert.equal(extractedStore.toString('utf8'), fakeCore);

  const traversalZip = buildZipBuffer([
    { name: '../evil/live2dcubismcore.min.js', data: fakeCore },
  ]);
  assert.equal(extractCubismCoreFromZipBuffer(traversalZip), null, 'must reject path traversal');

  const invalidCoreZip = buildZipBuffer([
    { name: 'Core/live2dcubismcore.min.js', data: 'hello world'.repeat(200) },
  ]);
  assert.equal(extractCubismCoreFromZipBuffer(invalidCoreZip), null, 'must reject invalid JS content');
});
