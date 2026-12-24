import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import test from 'node:test'
import ts from 'typescript'

// The production helper imports types only. Use the locked TS compiler to
// execute the exact source in the same Node 22 CI runtime without a new dep.
const source = await readFile(new URL('../src/lib/itineraryStorage.ts', import.meta.url), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.ESNext, target: ts.ScriptTarget.ES2022 },
})
const { parseCityParam, restoreItineraries, validateItineraries, STORAGE_KEY, LEGACY_STORAGE_KEY } =
  await import(`data:text/javascript;base64,${Buffer.from(outputText).toString('base64')}`)

const cities = [
  { id: 'fukuoka', venues: [{ id: 'f-a' }, { id: 'f-b' }] },
  { id: 'tokyo', venues: [{ id: 't-a' }] },
]
const dates = ['2026-12-29', '2027-01-01']
const stored = (items) => ({ getItem: (key) => Object.hasOwn(items, key) ? items[key] : null })

test('city query accepts actual cities only, not prototype names', () => {
  assert.equal(parseCityParam('?city=tokyo', cities), 'tokyo')
  for (const name of ['constructor', '__proto__', 'toString', 'hasOwnProperty', 'unknown', '']) {
    assert.equal(parseCityParam('?city=' + name, cities), 'fukuoka')
  }
})

test('preserves valid entries and ordering while rejecting malformed, foreign, duplicate and unknown data', () => {
  const data = JSON.parse('{"fukuoka":{"2026-12-29":["f-b","t-a","f-a",0,{},null,"f-b"],"2027-01-01":"f-a","extra":["f-a"],"__proto__":{"polluted":true}},"tokyo":{"2027-01-01":["t-a"]},"constructor":{"2026-12-29":["f-a"]}}')
  assert.deepEqual(validateItineraries(data, cities, dates), {
    fukuoka: { '2026-12-29': ['f-b', 'f-a'], '2027-01-01': [] },
    tokyo: { '2026-12-29': [], '2027-01-01': ['t-a'] },
  })
  assert.equal({}.polluted, undefined)
})

test('ignores inherited city and date properties, arrays, null and scalars', () => {
  const empty = validateItineraries(undefined, cities, dates)
  for (const value of [null, [], 'bad', 123, Object.create({ fukuoka: { '2026-12-29': ['f-a'] } }), { fukuoka: Object.create({ '2026-12-29': ['f-a'] }) }]) {
    assert.deepEqual(validateItineraries(value, cities, dates), empty)
  }
})

test('migrates legacy data only when v2 is absent; does not resurrect stale legacy', () => {
  const legacy = JSON.stringify({ '2026-12-29': ['f-b', 'f-a'], '2027-01-01': null })
  assert.deepEqual(restoreItineraries(stored({ [LEGACY_STORAGE_KEY]: legacy }), cities, dates).fukuoka, {
    '2026-12-29': ['f-b', 'f-a'], '2027-01-01': [],
  })
  const empty = validateItineraries(undefined, cities, dates)
  for (const value of ['', '{}', 'null', '{']) {
    assert.deepEqual(restoreItineraries(stored({ [STORAGE_KEY]: value, [LEGACY_STORAGE_KEY]: legacy }), cities, dates), empty)
  }
  assert.deepEqual(restoreItineraries({ getItem() { throw new Error('denied') } }, cities, dates), empty)
})

test('Vercel security headers apply to all routes without changing asset cache entries', async () => {
  const config = JSON.parse(await readFile(new URL('../vercel.json', import.meta.url), 'utf8'))
  const headers = Object.fromEntries(config.headers.find((entry) => entry.source === '/(.*)').headers.map(({key, value}) => [key, value]))
  const directives = Object.fromEntries(headers['Content-Security-Policy'].split(';').map((value) => {
    const [key, ...sources] = value.trim().split(/\s+/)
    return [key, sources]
  }))
  assert.deepEqual(directives['script-src'], ["'self'"])
  assert.deepEqual(directives['frame-ancestors'], ["'none'"])
  assert.ok(directives['style-src'].includes('https://fonts.googleapis.com'))
  assert.ok(directives['font-src'].includes('https://fonts.gstatic.com'))
  assert.ok(directives['img-src'].includes('data:'))
  assert.equal(headers['X-Frame-Options'], 'DENY')
  assert.equal(headers['X-Content-Type-Options'], 'nosniff')
  assert.equal(headers['Referrer-Policy'], 'strict-origin-when-cross-origin')
  assert.match(headers['Permissions-Policy'], /geolocation=\(\)/)
  assert.ok(config.headers.some((entry) => entry.source === '/assets/(.*)'))
})
