/**
 * Test-only stand-in for the target `@deepseek-ai/dsh-client-ui-primitives`
 * browser bundle. Vitest cannot evaluate the shipped `window.__ModuleLoader__`
 * bundle (it pulls the full syntax-highlight/math pipeline), so the component
 * tests get light implementations of the few exports the plugin actually uses.
 */
import { createElement, type ReactNode } from 'react'

type IconProps = { className?: string | undefined; size?: number | undefined }

function Icon({ className, size }: IconProps) {
  return createElement('svg', { className, width: size, height: size, 'aria-hidden': true })
}

/** Minimal inline Markdown: strong spans are enough for the renderer tests. */
export function MarkdownText({ text }: { text?: string | undefined; [key: string]: unknown }): ReactNode {
  if (text === undefined) return null
  return createElement('div', null, renderStrong(text))
}

function renderStrong(text: string): ReactNode[] {
  const parts = text.split('**')
  return parts.map((part, index) => index % 2 === 1
    ? createElement('strong', { key: index }, part)
    : part)
}

export function JsonBlock({ label, payload }: { label?: string | undefined; payload?: unknown }) {
  return createElement('div', { 'data-json-block': '' },
    label,
    payload === undefined ? undefined : createElement('pre', null, JSON.stringify(payload)))
}

/** Native input carrying the caller's value/placeholder/onChange contract. */
export function Input(props: { className?: string | undefined; [key: string]: unknown }) {
  return createElement('input', props)
}

export const IconChevronDownOutlineRegular = Icon
export const IconChevronRightOutlineRegular = Icon
export const IconCheckOutlineRegular = Icon
export const IconThinkOutlineRegular = Icon
