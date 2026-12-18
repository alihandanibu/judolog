const assert = require('node:assert/strict');
const { test } = require('node:test');
const fs = require('node:fs');
const ts = require('typescript');
const { setTimeout: delay } = require('node:timers/promises');
const key = 'judolog-trainings';
function compile(file, resolve) {
  const source = fs.readFileSync(file, 'utf8');
  const code = ts.transpileModule(source, { compilerOptions: {
    module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, esModuleInterop: true,
  }}).outputText;
  const mod = { exports: {} };
  new Function('require', 'module', 'exports', code)(resolve, mod, mod.exports);
  return mod.exports;
}
const samples = compile('src/data/trainings.ts', require);
function open(storage, readError = false) {
  const asyncStorage = {
    async getItem(k) { await delay(5); if (readError) throw new Error('read failed'); return storage.get(k) ?? null; },
    async setItem(k, value) { storage.set(k, value); },
    async removeItem(k) { storage.delete(k); },
  };
  return compile('src/store/trainings-store.ts', name => {
    if (name === '@react-native-async-storage/async-storage') return asyncStorage;
    if (name === '@/data/trainings') return samples;
    return require(name);
  });
}
async function until(predicate) {
  for (let i = 0; i < 100; i++) { if (predicate()) return; await delay(10); }
  assert.fail('Timed out waiting for asynchronous storage hydration');
}
test('CRUD, serialized shape, cold hydration, stats and reset', async () => {
  const storage = new Map();
  const first = open(storage);
  const store = first.useTrainingsStore;
  assert.equal(store.getState().hydrated, false);
  await until(() => store.getState().hydrated);
  const initial = store.getState().trainings;
  assert.equal(initial.length, samples.trainings.length);
  const input = { title: 'Lab 11 test', date: '2026-12-01', durationMinutes: 60, techniques: ['Uchi-mata'], focus: 'Randori' };
  await store.getState().addTraining(input);
  const added = store.getState().trainings[0];
  assert.notEqual(store.getState().trainings, initial);
  assert.ok(added.id);
  assert.equal(initial.length, samples.trainings.length);
  const edited = initial[0];
  const removed = initial[1];
  await store.getState().updateTraining(edited.id, {...edited, title: 'Edited training', durationMinutes: 120});
  await store.getState().deleteTraining(removed.id);
  await assert.rejects(() => store.getState().deleteTraining('missing'), /not found/);
  const expected = store.getState().trainings;
  await until(() => JSON.parse(storage.get(key) || '{}').state?.trainings?.some(t => t.id === added.id));
  const payload = JSON.parse(storage.get(key));
  assert.equal(payload.version, 1);
  assert.deepEqual(Object.keys(payload.state), ['trainings']);
  assert.deepEqual(payload.state.trainings, expected);
  const second = open(storage);
  assert.equal(second.useTrainingsStore.getState().hydrated, false);
  await until(() => second.useTrainingsStore.getState().hydrated);
  const restored = second.useTrainingsStore.getState().trainings;
  assert.deepEqual(restored, expected);
  assert.equal(restored.find(t => t.id === edited.id).title, 'Edited training');
  assert.equal(restored.some(t => t.id === removed.id), false);
  assert.equal(restored.reduce((sum, t) => sum + t.durationMinutes, 0), expected.reduce((sum, t) => sum + t.durationMinutes, 0));
  await second.resetTrainings();
  await until(() => JSON.parse(storage.get(key) || '{}').state?.trainings?.length === samples.trainings.length);
  const third = open(storage);
  await until(() => third.useTrainingsStore.getState().hydrated);
  assert.deepEqual(third.useTrainingsStore.getState().trainings, samples.trainings);
});
test('empty journal survives cold hydration', async () => {
  const storage = new Map([[key, JSON.stringify({state:{trainings:[]},version:1})]]);
  const app = open(storage);
  await until(() => app.useTrainingsStore.getState().hydrated);
  assert.deepEqual(app.useTrainingsStore.getState().trainings, []);
});
test('storage read failure does not replace saved data', async () => {
  const original = JSON.stringify({state:{trainings:[]},version:1});
  const storage = new Map([[key, original]]);
  const app = open(storage, true);
  await until(() => Boolean(app.useHydrationIssue.getState().message));
  assert.equal(app.useTrainingsStore.getState().hydrated, false);
  assert.equal(storage.get(key), original);
});
