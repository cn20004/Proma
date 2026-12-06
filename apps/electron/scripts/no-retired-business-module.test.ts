import { describe, expect, test } from 'bun:test'
import { readdirSync, readFileSync } from 'node:fs'
import { join } from 'node:path'

const root = join(import.meta.dir, '../src')
const forbidden = /hangzhou|杭州项目/i
function scan(dir: string): string[] {
  const failures: string[] = []
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name)
    if (forbidden.test(entry.name)) failures.push(path)
    if (entry.isDirectory()) failures.push(...scan(path))
    else if (/\.(?:ts|tsx|js|jsx|css|json|html)$/i.test(entry.name) && forbidden.test(readFileSync(path, 'utf8'))) failures.push(path)
  }
  return failures
}
describe('20004 永久产品约束', () => {
  test('不得重新引入已废弃的专属业务模块、路由、入口或 IPC', () => {
    expect(scan(root)).toEqual([])
  })
})
