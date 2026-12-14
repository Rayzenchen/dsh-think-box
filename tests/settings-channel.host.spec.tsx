/**
 * Host half: the plugin-owned settings/translation channels ride the target
 * Connection registry (`connection.rpc.handle`). The old hand-rolled
 * WebServer fallback used the removed `connection.requestRejection` fence and
 * is intentionally gone.
 */

import { Context } from '@deepseek-ai/cordis'
import type { ConnectionRpcHandler } from '@deepseek-ai/dsh-client-connection'
import { afterEach, describe, expect, it } from 'vitest'
import { apply, Config } from '../src/plugin.ts'
import { registerSettingsChannel } from '../src/settings-channel.ts'
import { THINK_BOX_SETTINGS_RPC, THINK_BOX_SETTINGS_RPC_CHANNEL } from '../src/settings-api.ts'
import { TRANSLATION_RPC_CHANNEL } from '../src/translation-protocol.ts'

interface Registration {
  channel: string
  handler: ConnectionRpcHandler
}

function fakeConnection(registrations: Registration[], releases: number[]): {
  rpc: { handle(channel: string, handler: ConnectionRpcHandler): () => Promise<void> }
} {
  return {
    rpc: {
      handle(channel: string, handler: ConnectionRpcHandler): () => Promise<void> {
        registrations.push({ channel, handler })
        return async () => { releases.push(1); registrations.splice(registrations.findIndex(row => row.channel === channel), 1) }
      },
    },
  }
}

const handler: ConnectionRpcHandler = async () => ({ ok: true, value: null })
const disposers: Array<() => Promise<void>> = []

afterEach(async () => {
  for (const dispose of disposers.splice(0)) await dispose()
})

describe('registerSettingsChannel', () => {
  it('registers through connection.rpc.handle and returns a working disposer', async () => {
    const ctx = new Context()
    const registrations: Registration[] = []
    const releases: number[] = []
    ctx.provide('connection', fakeConnection(registrations, releases) as never)
    const dispose = registerSettingsChannel(ctx, '/probe', handler)
    expect(registrations).toHaveLength(1)
    expect(registrations[0]?.channel).toBe('/probe')
    expect(registrations[0]?.handler).toBe(handler)
    dispose()
    expect(releases).toEqual([1])
  })

  it('fails clearly when the Connection RPC registry is unavailable', () => {
    const ctx = new Context()
    expect(() => registerSettingsChannel(ctx, '/probe', handler))
      .toThrow(/connection\.rpc\.handle is unavailable/)
  })
})

describe('plugin channel mounting', () => {
  it('mounts the settings and translation channels through Connection', async () => {
    const ctx = new Context()
    const registrations: Registration[] = []
    const releases: number[] = []
    let tap: ((html: string) => string) | undefined
    ctx.provide('connection', fakeConnection(registrations, releases) as never)
    ctx.provide('webServer', {
      tapIndex(next: (html: string) => string): () => void {
        tap = next
        return () => { tap = undefined }
      },
    } as never)
    const fiber = ctx.plugin({ apply: (runtimeCtx: Context) => { apply(runtimeCtx, Config({}) as never) } })
    await fiber.await()
    disposers.push(fiber.dispose)

    expect(registrations.map(row => row.channel).sort()).toEqual(
      [THINK_BOX_SETTINGS_RPC_CHANNEL, TRANSLATION_RPC_CHANNEL].sort(),
    )
    const settings = registrations.find(row => row.channel === THINK_BOX_SETTINGS_RPC_CHANNEL)
    expect(settings).toBeDefined()
    const reply = await settings!.handler(
      THINK_BOX_SETTINGS_RPC.read, {}, new AbortController().signal, {} as never,
    )
    expect(reply).toMatchObject({
      ok: true,
      value: { writable: false, enabled: true, thinkAutoExpand: true },
    })
    expect(tap?.('<html><body></body></html>')).toContain('__DSH_THINK_BOX_CONFIG__')
  })
})
