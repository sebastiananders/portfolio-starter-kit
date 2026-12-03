import { BlogPosts } from 'app/components/posts'
import { AboutCard } from 'app/components/about-card'
// import { DismissibleInfoBox } from 'app/components/dismissible-info-box'

export const metadata = {
  title: 'Blog',
  description: 'Read my blog.',
}

export default function Page() {
  return (
    <section className="max-w-xl mx-4 mt-6 lg:mx-auto lg:max-w-4xl px-2 md:px-0">
      {/* <DismissibleInfoBox id="blog">
        <p className="text-neutral-700 dark:text-neutral-300 font-medium">
          Writing about my learnings and experiences. Smaller posts on design, product and AI. Often thinking out loud. Nothings special - just some mental off loading.
        </p>
      </DismissibleInfoBox> */}
      {/* Two columns on large screens: posts left, intro right. Intro first on mobile. */}
      <div className="flex flex-col gap-12 lg:flex-row-reverse lg:items-start lg:gap-16">
        <aside className="lg:sticky lg:top-20 lg:w-64 lg:shrink-0 lg:pt-8">
          <AboutCard />
        </aside>
        <div className="min-w-0 flex-1">
          <BlogPosts />
        </div>
      </div>
    </section>
  )
}
