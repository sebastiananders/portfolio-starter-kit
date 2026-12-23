'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'

const linkClassName =
  'underline decoration-neutral-400 underline-offset-2 transition-colors hover:text-neutral-900 hover:decoration-neutral-900 dark:decoration-neutral-600 dark:hover:text-neutral-100 dark:hover:decoration-neutral-100'

const name = 'Sebastian Anders'
const portrait = { src: '/images/sebastian.jpg', alt: 'Portrait of Sebastian Anders' }

export function AboutCard() {
  // Mobile: once the portrait and name scroll out of view, show the compact bar
  const headerRef = useRef<HTMLDivElement>(null)
  const [compact, setCompact] = useState(false)

  useEffect(() => {
    const header = headerRef.current
    if (!header) return
    const observer = new IntersectionObserver(([entry]) => {
      setCompact(!entry.isIntersecting && entry.boundingClientRect.top < 0)
    })
    observer.observe(header)
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <div className="text-sm">
        <div ref={headerRef} className="flex items-center gap-4 lg:block">
          <Image
            src={portrait.src}
            alt={portrait.alt}
            width={72}
            height={72}
            className="h-16 w-16 shrink-0 rounded-full object-cover lg:h-[72px] lg:w-[72px]"
            priority
          />
          <div className="lg:mt-4">
            <p className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
              {name}
            </p>
            <p className="text-neutral-600 dark:text-neutral-400">
              Founding product designer at{' '}
              <a
                href="https://paddy.app"
                target="_blank"
                rel="noopener noreferrer"
                className={linkClassName}
              >
                paddy
              </a>
            </p>
          </div>
        </div>

        <p className="mt-4 text-neutral-700 dark:text-neutral-300">
          Design & engineering, closing gaps. Hands-on prototyping in code.
        </p>

        <p className="mt-3 text-xs text-neutral-500 dark:text-neutral-500">
          Father, husband, drummer, firefighter, squash player
        </p>
      </div>

      <CompactIntro visible={compact} />
    </>
  )
}

// Small sticky version for mobile: portrait, name and title only
function CompactIntro({ visible }: { visible: boolean }) {
  function scrollToTop() {
    const reduceMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches
    window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
  }

  return (
    <div
      aria-hidden={!visible}
      className={`fixed inset-x-0 top-0 z-40 border-b border-neutral-200/80 bg-white/95 pt-[env(safe-area-inset-top)] backdrop-blur-md transition-[transform,opacity] duration-300 ease-out motion-reduce:transition-none dark:border-neutral-800/80 dark:bg-black/90 lg:hidden ${
        visible
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-full opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={scrollToTop}
        tabIndex={visible ? 0 : -1}
        aria-label={`${name}, back to top`}
        className="mx-auto flex w-full max-w-xl items-center gap-3 px-6 py-2.5 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-neutral-400"
      >
        <Image
          src={portrait.src}
          alt=""
          width={36}
          height={36}
          className={`h-9 w-9 shrink-0 rounded-full object-cover transition-transform duration-300 ease-out motion-reduce:transition-none ${
            visible ? 'scale-100' : 'scale-50'
          }`}
        />
        <span
          className={`min-w-0 transition-[transform,opacity] delay-75 duration-300 ease-out motion-reduce:transition-none ${
            visible ? 'translate-x-0 opacity-100' : '-translate-x-3 opacity-0'
          }`}
        >
          <span className="block truncate text-sm font-semibold text-neutral-900 dark:text-neutral-100">
            {name}
          </span>
          <span className="block truncate text-xs text-neutral-600 dark:text-neutral-400">
            Founding product designer at paddy
          </span>
        </span>
      </button>
    </div>
  )
}
