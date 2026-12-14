/**
 * Host-side registration of the plugin-owned settings RPC channel.
 *
 * DSH 0.3.0-rc.2 owns the channel transport: `connection.rpc.handle()` registers
 * an authenticated absolute channel prefix and scopes its lifetime to the
 * caller's fiber. The older hand-rolled WebServer fallback used the removed
 * `connection.requestRejection()` fence, so it is intentionally gone: without
 * the Connection registry there is no supported way to serve this channel.
 */

import type { Context } from '@deepseek-ai/cordis'
import type { ConnectionRpcHandler } from '@deepseek-ai/dsh-client-connection'

/** The subset of the Host Connection handle this module depends on. */
interface ChannelConnection {
  readonly rpc?: {
    handle?: (channel: string, handler: ConnectionRpcHandler) => unknown
  }
}

/**
 * Register the settings RPC channel on the Connection service.
 * The registration is an effect of `ctx`, so the caller's fiber owns the
 * channel's lifetime.
 * @param ctx - Host context carrying the `connection` service.
 * @param channel - absolute channel prefix, e.g. `/think-box`.
 * @param handler - decoded endpoint handler for every endpoint on the channel.
 * @returns Disposer that withdraws the channel.
 */
export function registerSettingsChannel(
  ctx: Context,
  channel: string,
  handler: ConnectionRpcHandler,
): () => void {
  return ctx.effect(() => {
    let connection: ChannelConnection | undefined
    try {
      connection = ctx.get('connection') as ChannelConnection | undefined
    } catch {
      connection = undefined
    }
    const rpc = connection?.rpc
    if (rpc === undefined || typeof rpc.handle !== 'function') {
      throw new Error(`dsh-think-box: connection.rpc.handle is unavailable, so ${channel} cannot be mounted`)
    }
    const release = rpc.handle(channel, handler)
    if (typeof release !== 'function') {
      throw new Error(`dsh-think-box: connection.rpc.handle did not return a disposer for ${channel}`)
    }
    return () => { void (release as () => unknown)() }
  }, `dsh-think-box: ${channel} RPC channel`)
}
