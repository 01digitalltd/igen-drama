import { test } from 'node:test'
import assert from 'node:assert/strict'
import { decideOwnerScope } from '../src/utils/owner-scope.js'

/**
 * Tenant isolation must fail closed. With the drama service key configured (the
 * deployed case), a request without the owner header used to fall through to an
 * unscoped query and list every tenant's dramas.
 */
test('owner scope is skipped when service auth is disabled (local Nuxt)', () => {
  assert.deepEqual(decideOwnerScope(false, null), { ok: true })
  assert.deepEqual(decideOwnerScope(false, 'user-1'), { ok: true })
})

test('owner scope rejects a missing owner id when service auth is enabled', () => {
  const decision = decideOwnerScope(true, null)
  assert.equal(decision.ok, false)
  assert.equal(decision.status, 400)
  assert.equal(decision.code, 'OWNER_REQUIRED')
})

test('owner scope rejects a blank owner id', () => {
  const decision = decideOwnerScope(true, '   ')
  assert.equal(decision.ok, false)
  assert.equal(decision.status, 400)
})

test('owner scope accepts a present owner id', () => {
  assert.deepEqual(decideOwnerScope(true, 'user-1'), { ok: true })
})
