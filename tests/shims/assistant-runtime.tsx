/**
 * Shared framework-prop doubles for the target `conversation.chat.node` seat
 * (the plugin's tests render the migrated assistant view directly).
 */
import { useLayoutEffect, useRef, type ReactNode } from 'react'

export interface TestPresentationPolicy {
  foldedReplies: 'none' | 'all'
}

/** The assistant node renderer only reads `foldedReplies`. */
export function usePresentationStub<T>(select: (policy: TestPresentationPolicy) => T): T {
  return select({ foldedReplies: 'none' })
}

/** Approximate `useGroupAction(hidden, reveal)` with the visible `hidden` contract. */
export function useGroupActionStub(hidden: boolean, _reveal: () => void) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const element = ref.current
    if (element === null) return
    if (hidden) element.setAttribute('hidden', 'until-found')
    else element.removeAttribute('hidden')
  }, [hidden])
  return ref
}

export const useContextMenuStub = () => ({ getTriggerProps: () => ({}) })

/**
 * Stand-in for the target image slot: records the call and renders the image
 * count so reasoning tests can verify the slot path without the gallery.
 */
export function renderSlotStub(name: string, props: { images?: readonly unknown[] }): ReactNode {
  if (name !== 'conversation.chat.message.images') return null
  return <div data-slot-images={props.images?.length ?? 0} />
}
