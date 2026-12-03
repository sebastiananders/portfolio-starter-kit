'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Set hidden: false to show a link in the nav again
const navItems: Record<string, { name: string; hidden?: boolean }> = {
  '/': {
    name: 'home',
    hidden: true,
  },
  '/work': {
    name: 'work',
    hidden: true,
  },
  '/experiments': {
    name: 'experiments',
    hidden: true,
  },
  '/blog': {
    name: 'blog',
    hidden: true,
  },
}

export function Navbar() {
  const pathname = usePathname()
  const visibleItems = Object.entries(navItems).filter(([, { hidden }]) => !hidden)

  // Nothing to show: hide the whole navigation
  if (visibleItems.length === 0) return null

  return (
    <aside className="-ml-[8px] mb-16 tracking-tight">
      <div className="lg:sticky lg:top-20">
        <nav
          className="flex flex-row items-start relative px-0 pb-0 fade md:overflow-auto scroll-pr-6 md:relative"
          id="nav"
        >
          <div className="flex flex-row space-x-0 pr-10">
            {visibleItems.map(([path, { name }]) => {
              // While home is hidden, "/" shows the blog, so mark blog as active there
              const isActive =
                pathname === path ||
                (path === '/blog' && pathname === '/' && navItems['/'].hidden)
              return (
                <Link
                  key={path}
                  href={path}
                  className={`transition-all hover:text-neutral-800 dark:hover:text-neutral-200 flex align-middle relative py-1 px-2 m-1 ${
                    isActive ? 'border-b-[3px] border-neutral-900 dark:border-neutral-100' : ''
                  }`}
                >
                  {name}
                </Link>
              )
            })}
          </div>
        </nav>
      </div>
    </aside>
  )
}
