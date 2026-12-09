import HeroSection from '@/components/HeroSection';
import MarqueeStrip from '@/components/home/MarqueeStrip';
import AboutEditorial from '@/components/home/AboutEditorial';
import WhatWeDo from '@/components/home/WhatWeDo';
import SkyShowcase from '@/components/home/SkyShowcase';
import CtaBand from '@/components/home/CtaBand';
import EventsPreview from '@/components/home/EventsPreview';
import BlogsPreview from '@/components/home/BlogsPreview';
import NewsSection from '@/components/home/NewsSection';
import ContactSection from '@/components/home/ContactSection';

export default function Home() {
  return (
    <main className="relative">
      <HeroSection />
      <MarqueeStrip />
      <AboutEditorial />
      <WhatWeDo />
      <EventsPreview />
      <SkyShowcase />
      <BlogsPreview />
      <NewsSection />
      <CtaBand />
      <ContactSection />
    </main>
  );
}
