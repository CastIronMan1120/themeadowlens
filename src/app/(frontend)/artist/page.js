import Link from 'next/link'
import { client } from '../../../sanity/lib/client'
import { urlForImage } from '../../../sanity/lib/image'
import { PortableText } from '@portabletext/react'

export const revalidate = 3600

export const metadata = {
  title: 'The Artist — David McClure | Northern NJ Wildlife Photographer | The Meadow Lens',
  description:
    'Meet Northern New Jersey native and fine art wildlife photographer David McClure — chronicling the birds, marshes, creeks, and NYC skyline vistas of Exit 16W along the Atlantic Flyway.',
  keywords: [
    'David McClure',
    'David McClure Photographer',
    'Northern NJ Wildlife Photographer',
    'The Meadowlands Fine Art Artist',
    'Exit 16W Atlantic Flyway',
    'Secaucus NJ Bird Photographer',
    'The Meadow Lens Biography',
  ],
  alternates: {
    canonical: '/artist',
  },
  openGraph: {
    title: 'The Artist — David McClure | Northern NJ Wildlife Photographer | The Meadow Lens',
    description:
      'Meet Northern New Jersey native and fine art wildlife photographer David McClure — chronicling the birds, marshes, creeks, and NYC skyline vistas of Exit 16W along the Atlantic Flyway.',
    url: 'https://themeadowlens.com/artist',
    type: 'profile',
    images: [
      {
        url: 'https://cdn.sanity.io/images/h7ncr8cq/production/7e37a8bca766d3d50f7493d5331e18614595b3de-1200x800.jpg?w=1200&h=630&fit=crop&q=90&auto=format',
        width: 1200,
        height: 630,
        alt: 'David McClure — Northern NJ Wildlife Photographer at Mill Creek Marsh',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'The Artist — David McClure | The Meadow Lens',
    description:
      'Meet Northern NJ fine art bird and wildlife photographer David McClure, photographing Exit 16W and the Atlantic Flyway.',
    images: [
      'https://cdn.sanity.io/images/h7ncr8cq/production/7e37a8bca766d3d50f7493d5331e18614595b3de-1200x800.jpg?w=1200&h=630&fit=crop&q=90&auto=format',
    ],
  },
}

export default async function ArtistPage() {
  const artist = await client.fetch(`*[_type == "artist"][0]`)

  const name = artist?.name || 'David McClure'
  const tagline =
    artist?.tagline ||
    'After all, this is "The Meadowlands", and I\'m "The Meadow LENS"! ... get it?'

  const defaultPrimaryPortrait =
    'https://cdn.sanity.io/images/h7ncr8cq/production/7e37a8bca766d3d50f7493d5331e18614595b3de-1200x800.jpg'
  const defaultSecondaryPortrait =
    'https://cdn.sanity.io/images/h7ncr8cq/production/2c31d238e59aacd570e537375f3e8997fc5ea5e2-1200x800.jpg'
  const defaultEmblemUrl =
    'https://cdn.sanity.io/images/h7ncr8cq/production/09e3d153a108581ef10fa4079bb38fd190b11ec9-1729x1730.png'

  const primaryPortraitUrl = artist?.fieldPortraitPrimary
    ? urlForImage(artist.fieldPortraitPrimary).width(1400).quality(92).auto('format').url()
    : defaultPrimaryPortrait
  const secondaryPortraitUrl = artist?.fieldPortraitSecondary
    ? urlForImage(artist.fieldPortraitSecondary).width(1400).quality(92).auto('format').url()
    : defaultSecondaryPortrait
  const emblemUrl = artist?.portrait
    ? urlForImage(artist.portrait).width(800).auto('format').url()
    : defaultEmblemUrl

  const bioBlocks = Array.isArray(artist?.bio) ? artist.bio : []
  const splitIdx = bioBlocks.length >= 2 ? Math.ceil(bioBlocks.length / 2) : bioBlocks.length
  const firstHalfBio = bioBlocks.slice(0, splitIdx)
  const secondHalfBio = bioBlocks.slice(splitIdx)

  const artistStructuredData = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: 'https://themeadowlens.com/artist',
    mainEntity: {
      '@type': 'Person',
      name,
      jobTitle: 'Fine Art Bird & Wildlife Photographer',
      image: primaryPortraitUrl,
      url: 'https://themeadowlens.com/artist',
      description:
        'Northern New Jersey native and fine art wildlife photographer chronicling the birds, marshes, creeks, and NYC skyline vistas of Exit 16W along the Atlantic Flyway.',
    },
  }

  return (
    <main className="min-h-screen bg-black text-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(artistStructuredData) }}
      />
      <div className="w-full max-w-[1600px] mx-auto px-4 sm:px-6 md:px-10 lg:px-14 pt-6 sm:pt-10 md:pt-12 pb-16 sm:pb-24">
        {/* 1. Editorial Hero Header */}
        <header className="text-center max-w-3xl mx-auto mb-10 sm:mb-14 md:mb-16">
          <span className="inline-block font-mono text-[10px] sm:text-xs uppercase tracking-[0.25em] text-[#9AB17A] mb-2.5">
            Behind The Lens • Exit 16W • Atlantic Flyway
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-light tracking-wide text-white leading-tight">
            {name}
          </h1>
          <div className="flex items-center justify-center gap-2 mt-4">
            <span className="w-10 h-[1px] bg-[#9AB17A]/70" />
            <span className="w-2 h-2 rounded-full bg-[#F7C873]" />
            <span className="w-10 h-[1px] bg-[#9AB17A]/70" />
          </div>
          <p className="mt-4 text-neutral-400 text-xs sm:text-sm md:text-base font-light tracking-wide">
            Northern New Jersey Fine Art Bird, Wildlife &amp; Nature Photographer
          </p>
        </header>

        {/* 2. Row 1: Primary Field Portrait (Left) + Artist Introduction (Right) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center mb-14 sm:mb-20 md:mb-24">
          <figure className="lg:col-span-6 w-full">
            <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden border border-white/15 bg-neutral-950 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
              <img
                src={primaryPortraitUrl}
                alt={`${name} at Mill Creek Marsh in the New Jersey Meadowlands`}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02] block"
              />
            </div>
            <figcaption className="mt-3 text-center lg:text-left font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-neutral-500">
              {name} — Mill Creek Marsh, New Jersey Meadowlands
            </figcaption>
          </figure>

          <div className="lg:col-span-6 flex flex-col space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#F7C873]">
              <span>01</span>
              <span className="w-6 h-[1px] bg-[#F7C873]/50" />
              <span>The Story</span>
            </div>

            <div className="space-y-5 text-neutral-300 text-base sm:text-lg leading-relaxed font-light prose prose-invert max-w-none prose-p:text-neutral-300 prose-p:leading-relaxed">
              {firstHalfBio.length > 0 ? (
                <PortableText value={firstHalfBio} />
              ) : (
                <>
                  <p>
                    Hello! I&apos;m photographer and Northern NJ native{' '}
                    <strong className="text-white font-medium">David McClure</strong>.
                  </p>
                  <p>
                    Thank you for visiting my gallery, where I showcase the allure of nature&apos;s
                    living creatures, with special emphasis on birds, as well as captivating NYC
                    skyline views, sunsets, aircraft, trains and anything else that is photo-worthy,
                    captured almost exclusively in and around the marshes, creeks, forests,
                    environmental parks, protected lands, and former landfills of the NJ
                    Meadowlands.
                  </p>
                </>
              )}
            </div>
          </div>
        </section>

        {/* 3. Row 2: Atlantic Flyway Narrative & Quote (Left) + Secondary Field Action Portrait (Right) */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center mb-16 sm:mb-24 pt-10 sm:pt-14 border-t border-white/10">
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col space-y-5 sm:space-y-6">
            <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.22em] text-[#9AB17A]">
              <span>02</span>
              <span className="w-6 h-[1px] bg-[#9AB17A]/50" />
              <span>Exit 16W of the Atlantic Flyway</span>
            </div>

            <div className="space-y-5 text-neutral-300 text-base sm:text-lg leading-relaxed font-light prose prose-invert max-w-none prose-p:text-neutral-300 prose-p:leading-relaxed">
              {secondHalfBio.length > 0 ? (
                <PortableText value={secondHalfBio} />
              ) : (
                <>
                  <p>
                    In NJ lingo, it&apos;s not uncommon for someone to ask, &ldquo;what&apos;s your
                    exit?&rdquo;, meaning &ldquo;what NJ Turnpike exit do you live off of?&rdquo;.
                    My answer to this question would surely be that I live off of{' '}
                    <strong className="text-white font-medium">
                      Exit 16W of the Atlantic Flyway!
                    </strong>
                  </p>
                  <p>
                    The Atlantic Flyway is the major migratory route for birds traveling up and down
                    the eastern seaboard of the United States, shadowing Interstate 95, which, in
                    NJ, is known as the NJ Turnpike. This gallery is chock-full of those beautiful
                    birds and nature&apos;s surrounding flora and other fauna that they co-exist
                    with. I hope you enjoy the pictures and my occasional narratives on this unique
                    region.
                  </p>
                </>
              )}
            </div>

            <blockquote className="mt-2 pl-4 sm:pl-6 border-l-2 border-[#F7C873] py-1">
              <p className="italic text-white text-lg sm:text-xl md:text-2xl font-serif leading-relaxed">
                {tagline}
              </p>
            </blockquote>
          </div>

          <figure className="lg:col-span-6 order-1 lg:order-2 w-full">
            <div className="relative w-full aspect-[3/2] rounded-xl overflow-hidden border border-white/15 bg-neutral-950 shadow-[0_24px_60px_rgba(0,0,0,0.85)]">
              <img
                src={secondaryPortraitUrl}
                alt={`${name} photographing wildlife in the New Jersey Meadowlands`}
                className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02] block"
              />
            </div>
            <figcaption className="mt-3 text-center lg:text-right font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-neutral-500">
              In the Field — Capturing Wildlife Along the Marsh Trails
            </figcaption>
          </figure>
        </section>

        {/* 4. Signature Meadow Lens Crest & Collector Actions Band */}
        <section className="rounded-2xl bg-neutral-950 border border-white/10 p-6 sm:p-10 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-7 text-center sm:text-left">
            <div className="w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
              <img
                src={emblemUrl}
                alt="The Meadow Lens Signature Aperture Emblem"
                className="w-full h-full object-contain select-none"
              />
            </div>
            <div>
              <span className="block font-mono text-[10px] sm:text-xs uppercase tracking-[0.22em] text-[#9AB17A] mb-1">
                Prints, Licensing &amp; Gallery Notes
              </span>
              <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-white tracking-wide">
                Connect With {name}
              </h2>
              <p className="text-neutral-400 text-xs sm:text-sm font-light mt-1.5 max-w-md leading-relaxed">
                Interested in a fine art print, custom framing size, or have a question about a
                Meadowlands sighting?
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full md:w-auto shrink-0">
            <Link
              href="?inquire=true"
              scroll={false}
              className="inline-flex items-center justify-center bg-white hover:bg-neutral-200 text-black font-semibold px-7 py-3.5 uppercase tracking-[0.18em] text-xs transition-colors rounded-sm text-center"
            >
              Private Inquiry
            </Link>
            <Link
              href="/#venues"
              className="inline-flex items-center justify-center border border-white/30 hover:border-white text-white px-7 py-3.5 uppercase tracking-[0.18em] text-xs transition-colors rounded-sm text-center"
            >
              Explore Venues
            </Link>
          </div>
        </section>
      </div>
    </main>
  )
}
