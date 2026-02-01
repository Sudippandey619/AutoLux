import HeroSection from '../home/HeroSection';
import SearchBar from '../home/SearchBar';
import QuickFilters from '../home/QuickFilters';
import FeaturedCars from '../home/FeaturedCars';
import BrowseByBrand from '../home/BrowseByBrand';
import Testimonials from '../home/Testimonials';
import TrustBadges from '../home/TrustBadges';
import CTASection from '../home/CTASection';

export default function HomePage() {
  return (
    <div>
      <HeroSection />
      <SearchBar />
      <QuickFilters />
      <FeaturedCars />
      <BrowseByBrand />
      <TrustBadges />
      <Testimonials />
      <CTASection />
    </div>
  );
}