'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'

export function ArtworkTopNav({
  cleanTitle,
  parentCategorySlug,
  parentCategoryTitle,
  categorySlug,
  categoryTitle,
  spotlightOnly,
  venuePrev,
  venueNext,
  spotlightPrev,
  spotlightNext,
  spotlightPosition,
  spotlightTotal,
}) {
  const searchParams = useSearchParams()
  const isFromSpotlight =
    searchParams?.get('from') === 'spotlight' && Boolean(spotlightPosition)

  const prevArt = isFromSpotlight ? spotlightPrev : venuePrev
  const nextArt = isFromSpotlight ? spotlightNext : venueNext

  return (
    <nav className="mb-2.5 sm:mb-3 px-1.5 sm:px-4 text-[10px] xs:text-[11px] sm:text-xs text-neutral-400 uppercase tracking-wider sm:tracking-widest font-mono flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
      <div className="flex flex-wrap items-center gap-y-1 min-w-0">
        <Link href="/" className="hover:text-white transition-colors shrink-0">
          Home
        </Link>
        <span className="mx-1.5 sm:mx-2.5 text-neutral-600 shrink-0">/</span>
        {isFromSpotlight ? (
          <>
            <Link href="/" className="text-amber-300 hover:text-white transition-colors shrink-0">
              In the Spotlight
              {spotlightPosition && spotlightTotal
                ? ` (${spotlightPosition} of ${spotlightTotal})`
                : ''}
            </Link>
            <span className="mx-1.5 sm:mx-2.5 text-neutral-600 shrink-0">/</span>
          </>
        ) : (
          <>
            {parentCategorySlug && (
              <>
                <Link
                  href={`/category/${parentCategorySlug}`}
                  className="hover:text-white transition-colors truncate max-w-[180px] sm:max-w-none"
                >
                  {parentCategoryTitle}
                </Link>
                <span className="mx-1.5 sm:mx-2.5 text-neutral-600 shrink-0">/</span>
              </>
            )}
            {categorySlug ? (
              <>
                <Link
                  href={
                    parentCategorySlug
                      ? `/category/${parentCategorySlug}/${categorySlug}`
                      : `/category/${categorySlug}`
                  }
                  className="hover:text-white transition-colors truncate max-w-[180px] sm:max-w-none"
                >
                  {categoryTitle}
                </Link>
                <span className="mx-1.5 sm:mx-2.5 text-neutral-600 shrink-0">/</span>
              </>
            ) : (
              <>
                <Link href="/" className="hover:text-white transition-colors shrink-0">
                  {spotlightOnly ? 'In the Spotlight' : 'Exhibitions'}
                </Link>
                <span className="mx-1.5 sm:mx-2.5 text-neutral-600 shrink-0">/</span>
              </>
            )}
          </>
        )}
        <span className="text-white break-words line-clamp-1 sm:line-clamp-none">{cleanTitle}</span>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-2 sm:gap-3 w-full sm:w-auto shrink-0">
        {prevArt ? (
          <Link
            href={`/art/${prevArt.slug}${isFromSpotlight ? '?from=spotlight' : ''}`}
            className="flex-1 sm:flex-initial text-center min-h-[34px] inline-flex items-center justify-center px-3 py-1 rounded-full bg-neutral-900 border border-white/15 text-neutral-200 hover:text-white hover:border-white/40 transition-colors"
          >
            &larr; {isFromSpotlight ? 'Prev Spotlight' : 'Prev Page'}
          </Link>
        ) : (
          <span />
        )}
        {nextArt && (
          <Link
            href={`/art/${nextArt.slug}${isFromSpotlight ? '?from=spotlight' : ''}`}
            className="flex-1 sm:flex-initial text-center min-h-[34px] inline-flex items-center justify-center px-3 py-1 rounded-full bg-neutral-900 border border-white/15 text-neutral-200 hover:text-white hover:border-white/40 transition-colors"
          >
            {isFromSpotlight ? 'Next Spotlight' : 'Next Page'} &rarr;
          </Link>
        )}
      </div>
    </nav>
  )
}

export function ArtworkSideArrows({
  venuePrev,
  venueNext,
  spotlightPrev,
  spotlightNext,
  spotlightPosition,
}) {
  const searchParams = useSearchParams()
  const isFromSpotlight =
    searchParams?.get('from') === 'spotlight' && Boolean(spotlightPosition)

  const prevArt = isFromSpotlight ? spotlightPrev : venuePrev
  const nextArt = isFromSpotlight ? spotlightNext : venueNext

  return (
    <>
      {prevArt && (
        <div className="absolute inset-y-0 left-0 flex items-center justify-start pl-1.5 sm:pl-4 pointer-events-none">
          <Link
            href={`/art/${prevArt.slug}${isFromSpotlight ? '?from=spotlight' : ''}`}
            aria-label={isFromSpotlight ? 'Previous Spotlight Photograph' : 'Previous Photograph'}
            title={
              isFromSpotlight
                ? 'Turn to Previous Spotlight Photograph'
                : 'Turn to Previous Photograph'
            }
            className="pointer-events-auto bg-black/70 hover:bg-black/90 text-white p-2 sm:p-4 rounded-full border border-white/20 hover:border-white/50 backdrop-blur-md transition-all shadow-2xl opacity-80 group-hover/nav:opacity-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="w-5 h-5 sm:w-8 sm:h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15.75 19.5L8.25 12l7.5-7.5"
              />
            </svg>
          </Link>
        </div>
      )}

      {nextArt && (
        <div className="absolute inset-y-0 right-0 flex items-center justify-end pr-1.5 sm:pr-4 pointer-events-none">
          <Link
            href={`/art/${nextArt.slug}${isFromSpotlight ? '?from=spotlight' : ''}`}
            aria-label={isFromSpotlight ? 'Next Spotlight Photograph' : 'Next Photograph'}
            title={
              isFromSpotlight ? 'Turn to Next Spotlight Photograph' : 'Turn to Next Photograph'
            }
            className="pointer-events-auto bg-black/70 hover:bg-black/90 text-white p-2 sm:p-4 rounded-full border border-white/20 hover:border-white/50 backdrop-blur-md transition-all shadow-2xl opacity-80 group-hover/nav:opacity-100"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.75}
              stroke="currentColor"
              className="w-5 h-5 sm:w-8 sm:h-8"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M8.25 4.5l7.5 7.5-7.5 7.5"
              />
            </svg>
          </Link>
        </div>
      )}
    </>
  )
}
