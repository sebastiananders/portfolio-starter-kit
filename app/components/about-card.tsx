import Image from 'next/image'

const linkClassName =
  'underline decoration-neutral-400 underline-offset-2 transition-colors hover:text-neutral-900 hover:decoration-neutral-900 dark:decoration-neutral-600 dark:hover:text-neutral-100 dark:hover:decoration-neutral-100'

export function AboutCard() {
  return (
    <div className="text-sm">
      <div className="flex items-center gap-4 lg:block">
        <Image
          src="/images/seb.jpg"
          alt="Portrait of Sebastian Anders"
          width={72}
          height={72}
          className="h-16 w-16 shrink-0 rounded-full object-cover lg:h-[72px] lg:w-[72px]"
          priority
        />
        <div className="lg:mt-4">
          <p className="text-base font-semibold text-neutral-900 dark:text-neutral-100">
            Sebastian Anders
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
  )
}
