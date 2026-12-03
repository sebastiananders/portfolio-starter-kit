'use client'

import { useEffect, useSyncExternalStore } from 'react'

// Read posts live only in the visitor's browser: { [slug]: date first read }
const STORAGE_KEY = 'read-posts'
const CHANGE_EVENT = 'read-posts-change'

function readAll(): Record<string, string> {
  try {
    return JSON.parse(window.localStorage.getItem(STORAGE_KEY) || '{}')
  } catch {
    return {}
  }
}

function markRead(slug: string) {
  try {
    const posts = readAll()
    if (posts[slug]) return
    posts[slug] = new Date().toISOString()
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(posts))
    window.dispatchEvent(new Event(CHANGE_EVENT))
  } catch {
    // Storage blocked (e.g. some private modes): no read marks, nothing breaks
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener('storage', onChange) // other tabs
  window.addEventListener(CHANGE_EVENT, onChange) // this tab
  return () => {
    window.removeEventListener('storage', onChange)
    window.removeEventListener(CHANGE_EVENT, onChange)
  }
}

function useIsRead(slug: string) {
  return useSyncExternalStore(
    subscribe,
    () => Boolean(readAll()[slug]),
    () => false // server render: nothing is read yet
  )
}

// Put on a post page: counts the post as read as soon as it's opened
export function MarkAsRead({ slug }: { slug: string }) {
  useEffect(() => {
    markRead(slug)
  }, [slug])
  return null
}

// Small "✓ Article read" hint for the post list
export function ReadBadge({ slug }: { slug: string }) {
  const isRead = useIsRead(slug)
  if (!isRead) return null

  return (
    <span className="whitespace-nowrap">
      <span aria-hidden="true"> · </span>
      <svg
        width="12"
        height="12"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
        className="inline-block -mt-0.5 mr-1"
      >
        <path d="M5 12.5l4.5 4.5L19 7.5" />
      </svg>
      Article read
    </span>
  )
}
