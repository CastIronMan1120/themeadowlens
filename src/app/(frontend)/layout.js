import Navigation from "../components/Navigation";
import Footer from "../components/Footer";
import { client } from "../../sanity/lib/client";
import { Suspense } from "react";
import GlobalInquiryModal from "../components/GlobalInquiryModal";
import PageViewTracker from "../components/PageViewTracker";
import localFont from 'next/font/local';

const modernLove = localFont({
  src: '../fonts/modern-love-grunge.ttf',
  variable: '--font-logo',
  display: 'swap',
});

export const revalidate = 300;

export default async function FrontendLayout({ children }) {
  const categoriesQuery = `*[_type == "category" && !defined(parentCategory)] | order(title asc) {
    ...,
    "menuImageUrl": menuImage.asset->url
  }`
  const homepageSloganQuery = `*[_type == "homepage"][0] {
    sloganLine1,
    sloganLine2
  }`
  const [categories, hpSlogan] = await Promise.all([
    client.fetch(categoriesQuery),
    client.fetch(homepageSloganQuery),
  ])

  const sloganLine1 =
    hpSlogan?.sloganLine1 || 'WOW-FACTOR: PHOTOGRAPHY OF BIRDS, WILDLIFE & NATURE'
  const sloganLine2 =
    hpSlogan?.sloganLine2 || '— WITH SPECIAL FOCUS ON THE NEW JERSEY MEADOWLANDS'

  return (
    <div className={`min-h-screen w-full max-w-[100vw] overflow-x-hidden flex flex-col antialiased ${modernLove.variable}`}>
      <Navigation
        categories={categories}
        sloganLine1={sloganLine1}
        sloganLine2={sloganLine2}
      />
      <main className="flex-grow flex flex-col w-full max-w-[100vw] overflow-x-hidden">
        {children}
      </main>
      <Footer sloganLine1={sloganLine1} sloganLine2={sloganLine2} />
      <PageViewTracker />
      <Suspense fallback={null}>
        <GlobalInquiryModal />
      </Suspense>
    </div>
  );
}
