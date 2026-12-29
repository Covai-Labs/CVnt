import { execFileSync } from 'node:child_process'
import { mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { resolve, join } from 'node:path'
import { expect, it } from 'vitest'
import { render } from '../../src/text/index.js'

const bin = resolve('bin/cvnt.js')
const fixture = resolve('test/text/fixtures/sample.json')
const input = readFileSync(fixture, 'utf8')
const run = (...args: string[]) =>
  execFileSync(process.execPath, [bin, ...args], {
    input,
    encoding: 'utf8',
    stdio: 'pipe',
  })

it('writes ATS text to the input basename by default', () => {
  const cwd = mkdtempSync(join(tmpdir(), 'cvnt-'))
  try {
    execFileSync(process.execPath, [bin, 'text', fixture], { cwd })
    expect(readFileSync(join(cwd, 'sample.txt'), 'utf8')).toBe(
      render(JSON.parse(input)),
    )
  } finally {
    rmSync(cwd, { recursive: true, force: true })
  }
})
it('supports stdin, stdout, label and date overrides', () => {
  expect(
    run('text', '--stdin', '--no-labels', '--dates', 'iso', '-o', '-'),
  ).toBe(render(JSON.parse(input), { labels: false, dates: 'iso' }))
})
it('lists and renders standard text independently of HTML themes', () => {
  expect(run('themes')).toMatch(/ats .*\nstandard /)
  expect(run('text', fixture, '-t', 'standard', '--output', '-')).toBe(
    render(JSON.parse(input), { theme: 'standard' }),
  )
})
it('rejects invalid dates and conflicting inputs', () => {
  expect(() => run('text', fixture, '--dates', 'bad', '-o', '-')).toThrow(
    /Invalid --dates/,
  )
  expect(() => run('text', fixture, '--stdin', '-o', '-')).toThrow(
    /Cannot use a filename/,
  )
})
