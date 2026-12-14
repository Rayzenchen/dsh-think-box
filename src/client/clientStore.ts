/**
 * Snapshot store re-export for the target DSH client.
 *
 * DSH 0.3.0-rc.2 ships the bare `@deepseek-ai/dsh-client-store` module-table
 * seed (the old `dsh-client-runtime` compatibility hook is gone), so the
 * plugin consumes that package directly and no local fallback is needed.
 */
export { createSnapshotStore } from '@deepseek-ai/dsh-client-store'
export type { SnapshotStore } from '@deepseek-ai/dsh-client-store'
