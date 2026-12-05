import { AnnouncementBar } from './components/AnnouncementBar';
import { BestsellersSection } from './components/BestsellersSection';
import { CategoriesSection } from './components/CategoriesSection';
import { CelebrationsSection } from './components/CelebrationsSection';
import { FloatingActions } from './components/FloatingActions';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { InstagramSection } from './components/InstagramSection';
import { Navbar } from './components/Navbar';
import { ReviewsSection } from './components/ReviewsSection';
import { StorySection } from './components/StorySection';
import { VisitSection } from './components/VisitSection';
import { useRevealOnScroll } from './hooks/useRevealOnScroll';
import { useScrollState } from './hooks/useScrollState';

export default function App() {
  useRevealOnScroll();
  const { progress, scrolled, showToTop, heroOffset, activeId } = useScrollState();

  return (
    <>
      <a className="skip" href="#home">
        Skip to main content
      </a>
      <div
        className="progress"
        id="progress"
        aria-hidden="true"
        style={{ transform: `scaleX(${progress})` }}
      />

      <AnnouncementBar />
      <Navbar scrolled={scrolled} activeId={activeId} />

      <main id="main">
        <HeroSection heroOffset={heroOffset} />
        <CategoriesSection />
        <BestsellersSection />
        <StorySection />
        <GallerySection />
        <CelebrationsSection />
        <ReviewsSection />
        <InstagramSection />
        <VisitSection />
      </main>

      <Footer />
      <FloatingActions showToTop={showToTop} />
    </>
  );
}
