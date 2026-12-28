import assert from 'node:assert/strict'
import test from 'node:test'
import { readFile } from 'node:fs/promises'

test('dated weather advisory is above city selection and separates forecasts and confirmed disruptions', async () => {
  const app = await readFile(new URL('../src/App.tsx', import.meta.url), 'utf8')
  const warning = await readFile(new URL('../src/components/WeatherAdvisory.tsx', import.meta.url), 'utf8')
  assert.ok(app.indexOf('<WeatherAdvisory />') < app.indexOf('<CityDepartureBar'))
  assert.match(warning, /dateTime="2026-12-28"/)
  assert.match(warning, /12\/31–1\/1/)
  assert.match(warning, /元旦起約一星期，北日本至西日本的日本海一側/)
  assert.match(warning, /天氣預報並非停駛或取消公告/)
  assert.match(warning, /本指南維持原有已公布時間/)
  assert.match(warning, /aria-labelledby="weather-advisory-title"/)
  assert.match(warning, /rel="noopener noreferrer"/)
  for (const url of [
    'https://www.jma.go.jp/jma/press/2612/28a/20261228.html',
    'https://www.mlit.go.jp/report/press/mizukokudo06_hh_000369.html',
    'https://www3.jrhokkaido.co.jp/webunkou/area_spo_tc.html',
    'https://www.hokkaido-airports.com/zh-CHT/new-chitose/airport/fis/',
    'https://trafficinfo.westjr.co.jp/h_shinkansen.html',
    'https://komatsuairport.jp/flight/hongkong.html',
  ]) assert.ok(warning.includes(url), url)
})
