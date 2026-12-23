import { connection } from "next/server";
import { getHomepageData } from "@/data/homepage";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import TrustedDevelopers from "@/components/sections/TrustedDevelopers";
import FeaturedProjectsSection from "@/components/sections/FeaturedProjectsSection";
import ExploreMarkets from "@/components/sections/ExploreMarkets";
import MarketIntelligenceSection from "@/components/sections/MarketIntelligenceSection";
import AwardsSection from "@/components/sections/AwardsSection";
import ConsultationBanner from "@/components/sections/ConsultationBanner";
import WhyInvestoxpert from "@/components/sections/WhyInvestoxpert";
import OurPresence from "@/components/sections/OurPresence";
import VideoTestimonialsSection from "@/components/sections/VideoTestimonialsSection";
import EventsSection from "@/components/sections/EventsSection";
import InvestmentJourney from "@/components/sections/InvestmentJourney";
import WhatWeStandFor from "@/components/sections/WhatWeStandFor";
import ConnectionBanner from "@/components/sections/ConnectionBanner";
import FaqSection from "@/components/sections/FaqSection";

export default async function HomePage() {
  // Opt into per-request SSR rather than static prerendering.
  await connection();
  const data = await getHomepageData();

  return (
    <div className="relative flex min-h-screen flex-col">
      <Header brand={data.brand} header={data.header} />

      <main className="flex-1">
        <HeroSection data={data.hero} />
        <TrustedDevelopers data={data.trustedDevelopers} />
        <FeaturedProjectsSection data={data.featuredProjects} />
        <ExploreMarkets data={data.exploreMarkets} />
        <MarketIntelligenceSection data={data.marketIntelligence} />
        <AwardsSection data={data.awards} />
        <ConsultationBanner data={data.consultationBanner} />
        <WhyInvestoxpert data={data.whyInvestoxpert} />
        <OurPresence data={data.ourPresence} />
        <VideoTestimonialsSection data={data.videoTestimonials} />
        <EventsSection data={data.events} />
        <InvestmentJourney data={data.investmentJourney} />
        <WhatWeStandFor data={data.values} />
        <ConnectionBanner data={data.connectionBanner} />
        <FaqSection data={data.faq} />
      </main>

      <Footer brand={data.brand} footer={data.footer} />
    </div>
  );
}
