// Run: node --test client/src/api.test.js
import test from 'node:test'
import assert from 'node:assert/strict'
import { getJson } from './api.js'

const respondWith = (status, body) => {
  globalThis.fetch = async () => new Response(JSON.stringify(body), { status })
}

test('a 200 response resolves to the parsed JSON', async () => {
  respondWith(200, [{ id: 1 }])
  assert.deepEqual(await getJson('/api/events'), [{ id: 1 }])
})

test('a 500 rejects with the status in the message and on the error', async () => {
  respondWith(500, { error: 'db down' })
  await assert.rejects(getJson('/api/events'), {
    message: 'Request failed (500)',
    status: 500,
  })
})

test('a 404 rejects with status 404 so pages can say "not found"', async () => {
  respondWith(404, { error: 'Event not found' })
  await assert.rejects(getJson('/api/events/9'), { status: 404 })
})
