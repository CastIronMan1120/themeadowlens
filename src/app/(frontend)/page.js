import { client } from '../../sanity/lib/client'
import Link from 'next/link'
import FeaturedTicker from '../components/FeaturedTicker'
import { PortableText } from '@portabletext/react'

export const revalidate = 300

function hexToRgba(hex, opacityPercent = 75) {
  const cleanHex = String(hex || '#0B1528').replace('#', '').trim()
  let r = 11, g = 21, b = 40
  if (cleanHex.length === 3) {
    r = parseInt(cleanHex[0] + cleanHex[0], 16)
    g = parseInt(cleanHex[1] + cleanHex[1], 16)
    b = parseInt(cleanHex[2] + cleanHex[2], 16)
  } else if (cleanHex.length === 6) {
    r = parseInt(cleanHex.slice(0, 2), 16)
    g = parseInt(cleanHex.slice(2, 4), 16)
    b = parseInt(cleanHex.slice(4, 6), 16)
  }
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    r = 11; g = 21; b = 40
  }
  const clampedOpacity = Math.max(0, Math.min(100, Number(opacityPercent ?? 75)))
  const alpha = Number((clampedOpacity / 100).toFixed(3))
  return `rgba(${r}, ${g}, ${b}, ${alpha})`
}

export default async function Home() {
  const query = `*[_type == "category" && !defined(parentCategory) && !(title in ["Everything"])] {
    _id,
    title,
    slug,
    sortOrder,
    "imageUrl": coalesce(menuImage.asset->url, *[_type == "artwork" && (category._ref == ^._id || category->parentCategory._ref == ^._id) && defined(image.asset)][0].image.asset->url)
  }`
  const rawVenues = await client.fetch(query)
  const venues = [...(rawVenues || [])].sort((a, b) => {
    const orderA = typeof a.sortOrder === 'number' && !Number.isNaN(a.sortOrder) ? a.sortOrder : 9999
    const orderB = typeof b.sortOrder === 'number' && !Number.isNaN(b.sortOrder) ? b.sortOrder : 9999
    if (orderA !== orderB) return orderA - orderB
    return (a.title || '').localeCompare(b.title || '', undefined, { numeric: true, sensitivity: 'base' })
  })

  // 1. Fetch Homepage Settings (Left & Right Static Panels + Customizable Welcome Overlay + Switchable Ticker + Seasonal Billboard)
  const homepage = await client.fetch(`*[_type == "homepage"][0] {
    welcomeHeadline,
    welcomeText,
    quote,
    showFeaturedTicker,
    spotlightSubtitle,
    featuredTickerSpeed,
    showWelcomeOverlay,
    heroImageFit,
    heroImageScale,
    heroImageRounded,
    rightPanelFit,
    welcomeBgColor,
    welcomeBgOpacity,
    welcomeTextColor,
    welcomeFontFamily,
    welcomeFontWeight,
    welcomeHeadlineSize,
    welcomeBodySize,
    welcomeBackdropBlur,
    showBillboard,
    billboardFit,
    showBillboardText,
    billboardKicker,
    billboardHeadline,
    billboardSubtext,
    billboardBgColor,
    billboardBgOpacity,
    billboardTextColor,
    billboardFontFamily,
    billboardFontWeight,
    "billboardImageUrl": billboardImage.asset->url,
    "billboardMobileImageUrl": billboardMobileImage.asset->url,
    "featuredPhotos": featuredArtworks[]->{_id, title, displayTitle, slug, "url": image.asset->url, "imageUrl": image.asset->url},
    "heroImageUrl": heroImage.asset->url,
    "rightPanelImageUrl": rightPanelImage.asset->url
  }`)
  
  // Default Left & Right Static Images if CMS isn't filled out yet
  const defaultHeroLogo = "https://cdn.sanity.io/images/h7ncr8cq/production/eeb19431e524e43391ed803793c9a8f076b20756-1376x768.jpg"
  const defaultRightStaticImage = "https://cdn.sanity.io/images/h7ncr8cq/production/5605871a7f1ecad1d40489e4b594c093c0c8bdbe-4756x3567.jpg"
  const defaultChristmasBillboardImage = "https://cdn.sanity.io/images/h7ncr8cq/production/2b3e3655d851abcea1a7518aa50d0abe75d1c5ae-1376x768.jpg"
  
  const heroImageUrl = homepage?.heroImageUrl || defaultHeroLogo
  const heroImageFitClass = homepage?.heroImageFit === 'cover' ? 'object-cover' : 'object-contain'
  const heroImageScale =
    typeof homepage?.heroImageScale === 'number' && !Number.isNaN(homepage.heroImageScale)
      ? Math.max(60, Math.min(115, homepage.heroImageScale))
      : 100
  const heroImageRoundedClass =
    homepage?.heroImageRounded === 'none'
      ? 'rounded-none'
      : homepage?.heroImageRounded === 'sm'
      ? 'rounded-md'
      : homepage?.heroImageRounded === '2xl'
      ? 'rounded-2xl'
      : 'rounded-xl'
  const spotlightSubtitle = (homepage?.spotlightSubtitle || '').trim()
  const rightPanelStaticUrl =
    homepage?.rightPanelImageUrl ||
    homepage?.featuredPhotos?.[0]?.url ||
    defaultRightStaticImage
  const rightPanelFit = homepage?.rightPanelFit === 'contain' ? 'object-contain' : 'object-cover'
  const showWelcomeOverlay = homepage?.showWelcomeOverlay !== false
  const welcomeHeadline = homepage?.welcomeHeadline || "Welcome to The Meadow Lens"
  const welcomeBgColor = homepage?.welcomeBgColor || '#0B1528'
  const welcomeBgOpacity =
    typeof homepage?.welcomeBgOpacity === 'number' && !Number.isNaN(homepage.welcomeBgOpacity)
      ? Math.max(0, Math.min(100, homepage.welcomeBgOpacity))
      : 75
  const welcomeTextColor = homepage?.welcomeTextColor || '#F8FAFC'
  const welcomeFontFamilyKey = homepage?.welcomeFontFamily || 'sans'
  const welcomeFontFamilyCss =
    welcomeFontFamilyKey === 'serif'
      ? 'Georgia, Cambria, "Times New Roman", serif'
      : welcomeFontFamilyKey === 'mono'
      ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
      : welcomeFontFamilyKey === 'display'
      ? 'var(--font-logo), Georgia, serif'
      : 'inherit'
  const welcomeFontWeightNum = Number(homepage?.welcomeFontWeight || 700) || 700
  const welcomeHeadlineSizeClass =
    homepage?.welcomeHeadlineSize === 'sm'
      ? 'text-sm xs:text-[15px] sm:text-lg lg:text-xl'
      : homepage?.welcomeHeadlineSize === 'lg'
      ? 'text-lg xs:text-xl sm:text-2xl lg:text-[26px] xl:text-[28px]'
      : homepage?.welcomeHeadlineSize === 'xl'
      ? 'text-xl xs:text-2xl sm:text-3xl lg:text-[30px] xl:text-[34px]'
      : 'text-base xs:text-[17px] sm:text-xl lg:text-[22px] xl:text-2xl'
  const welcomeBodySizeClass =
    homepage?.welcomeBodySize === 'xs'
      ? 'text-[10.5px] xs:text-[11px] sm:text-[11.5px] xl:text-[12.5px]'
      : homepage?.welcomeBodySize === 'md'
      ? 'text-xs xs:text-[13px] sm:text-[13.5px] xl:text-[15px]'
      : homepage?.welcomeBodySize === 'lg'
      ? 'text-[13px] xs:text-sm sm:text-[15px] xl:text-base'
      : 'text-[11.5px] xs:text-xs sm:text-[12.5px] xl:text-[13.5px]'
  const welcomeTextShadow =
    welcomeBgOpacity < 35
      ? '0 2px 8px rgba(0,0,0,0.92), 0 1px 2px rgba(0,0,0,0.95)'
      : 'none'
  const welcomeBackdropBlur = homepage?.welcomeBackdropBlur !== false && welcomeBgOpacity > 0
  const welcomeOverlayBgRgba = hexToRgba(welcomeBgColor, welcomeBgOpacity)

  const showFeaturedTicker = homepage?.showFeaturedTicker !== false
  const showBillboard = homepage?.showBillboard !== false
  const billboardImageUrl = homepage?.billboardImageUrl || defaultChristmasBillboardImage
  const billboardMobileImageUrl = homepage?.billboardMobileImageUrl || ''
  const billboardFit = homepage?.billboardFit === 'contain' ? 'object-contain' : 'object-cover'
  const showBillboardText = homepage?.showBillboardText !== false
  const billboardKicker =
    homepage?.billboardKicker !== undefined
      ? homepage.billboardKicker
      : "✦ Season's Greetings from Exit 16W ✦"
  const billboardHeadline =
    homepage?.billboardHeadline || 'Merry Christmas & Peace in the New Year'
  const billboardSubtext =
    homepage?.billboardSubtext !== undefined
      ? homepage.billboardSubtext
      : 'In every winter marsh and quiet snowfall, nature reminds us that stillness is where renewal begins. Wishing you and your loved ones a joyful Christmas and a wonder-filled New Year.'
  const billboardBgColor = homepage?.billboardBgColor || '#091526'
  const billboardBgOpacity =
    typeof homepage?.billboardBgOpacity === 'number' && !Number.isNaN(homepage.billboardBgOpacity)
      ? Math.max(0, Math.min(100, homepage.billboardBgOpacity))
      : 68
  const billboardTextColor = homepage?.billboardTextColor || '#FFFDF9'
  const billboardFontFamilyKey = homepage?.billboardFontFamily || 'sans'
  const billboardFontFamilyCss =
    billboardFontFamilyKey === 'serif'
      ? 'Georgia, Cambria, "Times New Roman", serif'
      : billboardFontFamilyKey === 'mono'
      ? 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace'
      : billboardFontFamilyKey === 'display'
      ? 'var(--font-logo), Georgia, serif'
      : 'inherit'
  const billboardFontWeightNum = Number(homepage?.billboardFontWeight || 600) || 600
  const billboardOverlayBgRgba = hexToRgba(billboardBgColor, billboardBgOpacity)

  const homepageStructuredData = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: 'The Meadow Lens',
      url: 'https://themeadowlens.com',
      description:
        'Fine art bird, wildlife, nature, and NYC skyline photography from the New Jersey Meadowlands and Atlantic Flyway by David McClure.',
      publisher: {
        '@type': 'Person',
        name: 'David McClure',
        url: 'https://themeadowlens.com/artist',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: 'David McClure',
      jobTitle: 'Fine Art Bird & Wildlife Photographer',
      url: 'https://themeadowlens.com/artist',
      homeLocation: {
        '@type': 'Place',
        name: 'New Jersey Meadowlands (Exit 16W, Atlantic Flyway)',
      },
      knowsAbout: [
        'Bird Photography',
        'Wildlife Photography',
        'New Jersey Meadowlands',
        'Atlantic Flyway',
        'Fine Art Nature Prints',
      ],
    },
  ]

  return (
    <main className="min-h-screen bg-black">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homepageStructuredData) }}
      />
      <h1 className="sr-only">
        The Meadow Lens — New Jersey Meadowlands Bird, Wildlife &amp; Nature Photography by David McClure
      </h1>
      
      {/* 1. THE WELCOME ENTRANCE (Twin 50/50 16:9 Static Panels + Optional Customizable Welcome Overlay) */}
      <section className="relative w-full pt-1 sm:pt-1.5 md:pt-2 pb-5 sm:pb-7 px-4 sm:px-6 md:px-10 lg:px-14 max-w-[2100px] mx-auto">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5 lg:gap-6 items-start w-full">
          
          {/* Left Column: Replaceable 16:9 Hero Image (Customizable Fit, Size/Scale & Corner Rounding) */}
          <div className="w-full">
            <div
              className={`w-full aspect-[16/9] relative ${heroImageRoundedClass} overflow-hidden border border-white/15 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-neutral-950 flex items-center justify-center`}
            >
              <img 
                src={`${heroImageUrl}?w=1600&q=95&auto=format`} 
                alt="The Meadow Lens — Through the 600mm Lens" 
                style={{
                  transform: `scale(${(heroImageScale / 100).toFixed(2)})`,
                }}
                className={`w-full h-full ${heroImageFitClass} object-center ${heroImageRoundedClass} select-none block transition-transform duration-300`}
              />
            </div>
          </div>

          {/* Right Column: Static Photograph with Full-Bleed Transparency Veil & Transparent Welcome Text Overlay */}
          <div className="w-full lg:aspect-[16/9] relative overflow-hidden rounded-xl shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-neutral-950 border border-white/15 min-h-[270px] xs:min-h-[260px] sm:min-h-0 sm:aspect-[16/9]">
            <div className="absolute inset-0 bg-neutral-950">
              <img
                src={`${rightPanelStaticUrl}?w=1600&q=95&auto=format`}
                alt="Featured Photography by David McClure — The Meadow Lens"
                className={`w-full h-full ${rightPanelFit} object-center select-none block`}
              />
            </div>

            {/* Full-Bleed Photo Transparency / Tint Veil (covers 100% of the Right Panel photograph edge-to-edge) */}
            {showWelcomeOverlay && welcomeBgOpacity > 0 && (
              <div
                aria-hidden="true"
                style={{ backgroundColor: welcomeOverlayBgRgba }}
                className={`absolute inset-0 z-10 pointer-events-none transition-colors duration-300 ${
                  welcomeBackdropBlur ? 'backdrop-blur-sm' : ''
                }`}
              />
            )}
            
            {/* Transparent Welcome Text Layer: Centered cleanly over the full-bleed tinted photograph with zero inner box seam */}
            {showWelcomeOverlay && (
              <div className="relative sm:absolute sm:inset-0 flex items-center justify-center p-4 sm:p-5 md:p-6 lg:p-6 xl:p-7 z-20 min-h-[270px] xs:min-h-[260px] sm:min-h-0 pointer-events-none">
                <div
                  style={{
                    color: welcomeTextColor,
                    fontFamily: welcomeFontFamilyCss,
                  }}
                  className="pointer-events-auto w-full sm:max-h-full sm:overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden px-1 sm:px-3 py-1 text-center"
                >
                  <h2
                    style={{
                      color: welcomeTextColor,
                      fontWeight: welcomeFontWeightNum,
                      textShadow: welcomeTextShadow,
                    }}
                    className={`${welcomeHeadlineSizeClass} mb-1.5 sm:mb-2 tracking-wide text-center leading-snug`}
                  >
                    {welcomeHeadline}
                  </h2>
                  
                  <div
                    style={{
                      color: welcomeTextColor,
                      fontWeight: welcomeFontWeightNum,
                      textShadow: welcomeTextShadow,
                    }}
                    className={`space-y-1.5 sm:space-y-2 ${welcomeBodySizeClass} leading-snug sm:leading-relaxed opacity-98 text-center`}
                  >
                    {homepage?.welcomeText ? (
                      <PortableText value={homepage.welcomeText} />
                    ) : (
                      <>
                        <p>Hello! I&apos;m photographer and Northern NJ native David McClure.</p>
                        <p>
                          Thank you for visiting my gallery, where I showcase the allure of nature&apos;s living creatures...
                        </p>
                        <p>
                          This gallery is chock-full of those beautiful birds and nature&apos;s surrounding flora and other fauna...
                        </p>
                        <p className="italic pt-0.5 sm:pt-1">
                          After all, this is &ldquo;The Meadowlands&rdquo;, and I&apos;m &ldquo;The Meadow LENS&rdquo;! ... get it?
                        </p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 2. "IN THE SPOTLIGHT" TICKER (Switchable ON / OFF from Admin Dashboard) */}
      {showFeaturedTicker && homepage?.featuredPhotos && homepage.featuredPhotos.length > 0 && (
        <div className="w-full bg-neutral-950 border-t border-b border-neutral-800 pt-5 sm:pt-7 pb-3 sm:pb-4 text-center relative z-30">
          <h2 className="text-xl sm:text-2xl md:text-3xl font-light text-white tracking-[0.25em] sm:tracking-[0.3em] uppercase text-xs sm:text-sm">In the Spotlight</h2>
          <div className="w-12 h-[1px] bg-emerald-600 mx-auto mt-2 mb-4"></div>
          {spotlightSubtitle && (
            <p className="max-w-3xl mx-auto px-4 text-sm sm:text-base md:text-[17px] text-neutral-200 font-light italic tracking-wide leading-relaxed -mt-1.5 mb-4">
              {spotlightSubtitle}
            </p>
          )}
          <FeaturedTicker artworks={homepage.featuredPhotos} speed={homepage?.featuredTickerSpeed || 60} />
        </div>
      )}

      {/* 2B. SEASONAL BILLBOARD / HORIZONTAL BANNER (Placed Below Ticker on Homepage — Switchable ON / OFF from Admin Dashboard) */}
      {showBillboard && billboardImageUrl && (
        <section
          aria-label="Seasonal Billboard Announcement"
          className="w-full bg-neutral-950 pt-4 sm:pt-6 pb-2 sm:pb-3 px-4 sm:px-6 md:px-10 lg:px-14 max-w-[2100px] mx-auto relative z-25"
        >
          {showBillboardText && (billboardKicker || billboardHeadline || billboardSubtext) ? (
            <div className="relative w-full min-h-[190px] sm:min-h-[230px] md:min-h-[260px] lg:aspect-[4/1] lg:max-h-[380px] rounded-xl sm:rounded-2xl overflow-hidden border border-amber-400/25 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-neutral-950 flex items-center justify-center">
              <img
                src={`${billboardImageUrl}?w=2400&q=92&auto=format`}
                alt={billboardHeadline || 'The Meadow Lens Seasonal Billboard'}
                className={`absolute inset-0 w-full h-full ${billboardFit} object-center select-none block`}
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-black/35 pointer-events-none" />

              <div className="relative z-10 w-full flex items-center justify-center px-3 py-4 sm:px-6 sm:py-6 md:py-8">
                <div
                  style={{
                    backgroundColor: billboardOverlayBgRgba,
                    color: billboardTextColor,
                    fontFamily: billboardFontFamilyCss,
                  }}
                  className={`max-w-3xl w-full sm:w-auto px-4 py-4 sm:px-8 sm:py-5 md:px-10 md:py-6 rounded-xl sm:rounded-2xl text-center break-words whitespace-normal transition-colors duration-300 ${
                    billboardBgOpacity > 0 ? 'backdrop-blur-md' : ''
                  } ${
                    billboardBgOpacity > 5
                      ? 'border border-amber-200/25 shadow-[0_18px_45px_rgba(0,0,0,0.75)]'
                      : ''
                  }`}
                >
                  {billboardKicker && (
                    <span className="block font-mono text-[10px] sm:text-xs uppercase tracking-[0.14em] sm:tracking-[0.26em] text-[#F7C873] mb-1.5 drop-shadow break-words">
                      {billboardKicker}
                    </span>
                  )}
                  {billboardHeadline && (
                    <h2
                      style={{
                        color: billboardTextColor,
                        fontWeight: billboardFontWeightNum,
                      }}
                      className="text-lg sm:text-2xl md:text-3xl tracking-wide leading-snug drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)] break-words"
                    >
                      {billboardHeadline}
                    </h2>
                  )}
                  {billboardSubtext && (
                    <p
                      style={{
                        color: billboardTextColor,
                        fontWeight: Math.max(400, billboardFontWeightNum - 100),
                      }}
                      className="mt-2 sm:mt-2.5 text-[13px] sm:text-sm md:text-[15px] leading-relaxed opacity-95 max-w-2xl mx-auto break-words"
                    >
                      {billboardSubtext}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Pure Graphic Banner Mode (text baked into uploaded image): uses dedicated Mobile Hero Image on smartphones when available */
            <div className="relative w-full rounded-xl sm:rounded-2xl overflow-hidden border border-amber-400/25 shadow-[0_20px_50px_rgba(0,0,0,0.85)] bg-neutral-950">
              {billboardMobileImageUrl ? (
                <>
                  <img
                    src={`${billboardMobileImageUrl}?w=1200&q=95&auto=format`}
                    alt={billboardHeadline || 'The Meadow Lens Seasonal Mobile Hero Banner'}
                    className="block sm:hidden w-full h-auto object-contain mx-auto select-none"
                  />
                  <img
                    src={`${billboardImageUrl}?w=2400&q=95&auto=format`}
                    alt={billboardHeadline || 'The Meadow Lens Seasonal Billboard'}
                    className="hidden sm:block w-full h-auto max-h-[420px] object-contain mx-auto select-none"
                  />
                </>
              ) : (
                <img
                  src={`${billboardImageUrl}?w=2400&q=95&auto=format`}
                  alt={billboardHeadline || 'The Meadow Lens Seasonal Billboard'}
                  className="w-full h-auto max-h-[420px] object-contain mx-auto select-none block"
                />
              )}
            </div>
          )}
        </section>
      )}

      {/* 3. VENUES TILE GRID */}
      <section id="venues" className="py-6 sm:py-8 px-4 sm:px-6 md:px-10 lg:px-14 max-w-[2100px] mx-auto bg-neutral-950 relative z-20">
        
        <div className="max-w-4xl mx-auto text-center mb-5 sm:mb-7 mt-1 sm:mt-2 px-2">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-white mb-1.5 sm:mb-2 tracking-wide">Explore The Venues</h2>
          <p className="text-neutral-400 font-light text-sm sm:text-base md:text-lg">
            Step into our digital halls. Select a venue below to explore the collection.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {venues.map((venue) => {
            const isGuestVenue = venue.slug?.current === 'guest-photos'
            return (
              <Link 
                href={`/category/${venue.slug.current}`} 
                key={venue._id}
                className={`group relative aspect-[4/3] overflow-hidden bg-neutral-900 block border ${
                  isGuestVenue ? 'border-emerald-500/30 hover:border-emerald-400/60' : 'border-white/5 hover:border-white/20'
                } transition-colors duration-500`}
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-1000 group-hover:scale-105"
                  style={{ backgroundImage: `url('${venue.imageUrl || heroImageUrl}')` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent opacity-90 group-hover:opacity-75 transition-opacity duration-500" />
                <div className="absolute inset-0 flex flex-col items-center justify-end p-4 sm:p-5 md:p-6 pb-4 sm:pb-5 md:pb-6 text-center">
                  {isGuestVenue && (
                    <span className="mb-2 px-3 py-0.5 bg-black/75 border border-emerald-500/40 text-emerald-400 font-mono text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.25em]">
                      Curated By Invitation
                    </span>
                  )}
                  <h3 className="text-lg sm:text-xl md:text-2xl text-white font-semibold tracking-wider sm:tracking-widest uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] leading-snug group-hover:scale-[1.03] transition-transform duration-500">
                    {venue.title}
                  </h3>
                </div>
              </Link>
            )
          })}
        </div>

        {/* 4. INTERNAL PAGES & CURATED DIRECTORY STRIP */}
        <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          <Link
            href="/category/guest-photos"
            className="group p-5 sm:p-8 bg-neutral-900/60 border border-emerald-500/20 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-emerald-400 block mb-2">
                By Invitation Only
              </span>
              <h3 className="text-lg sm:text-xl text-white font-light tracking-wider uppercase mb-2 group-hover:text-emerald-300 transition-colors">
                Guest Photos
              </h3>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Exceptional wildlife &amp; nature photography captured by invited guest artists.
              </p>
            </div>
            <span className="mt-5 sm:mt-6 text-[10px] font-mono uppercase tracking-widest text-white/60 group-hover:text-white">
              Enter Showcase &rarr;
            </span>
          </Link>

          <Link
            href="/bird-index"
            className="group p-5 sm:p-8 bg-neutral-900/60 border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                A–Z Field Guide
              </span>
              <h3 className="text-lg sm:text-xl text-white font-light tracking-wider uppercase mb-2">
                Content Index
              </h3>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Browse the complete alphabetical catalog of birds, mammals, flora, and fauna.
              </p>
            </div>
            <span className="mt-5 sm:mt-6 text-[10px] font-mono uppercase tracking-widest text-white/60 group-hover:text-white">
              Browse Content Index &rarr;
            </span>
          </Link>

          <Link
            href="/artist"
            className="group p-5 sm:p-8 bg-neutral-900/60 border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                Behind The Lens
              </span>
              <h3 className="text-lg sm:text-xl text-white font-light tracking-wider uppercase mb-2">
                The Artist
              </h3>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Meet Northern NJ native David McClure and explore the story of The Meadow Lens.
              </p>
            </div>
            <span className="mt-5 sm:mt-6 text-[10px] font-mono uppercase tracking-widest text-white/60 group-hover:text-white">
              Read Biography &rarr;
            </span>
          </Link>

          <Link
            href="/news"
            className="group p-5 sm:p-8 bg-neutral-900/60 border border-white/10 hover:border-white/30 transition-all duration-300 flex flex-col justify-between"
          >
            <div>
              <span className="text-[10px] font-mono uppercase tracking-[0.25em] text-neutral-500 block mb-2">
                Gallery Dispatches
              </span>
              <h3 className="text-lg sm:text-xl text-white font-light tracking-wider uppercase mb-2">
                What&apos;s New
              </h3>
              <p className="text-neutral-400 text-xs leading-relaxed font-light">
                Latest field updates, newly cataloged collections, and exhibition announcements.
              </p>
            </div>
            <span className="mt-5 sm:mt-6 text-[10px] font-mono uppercase tracking-widest text-white/60 group-hover:text-white">
              View Dispatches &rarr;
            </span>
          </Link>
        </div>
      </section>
      
    </main>
  )
}















