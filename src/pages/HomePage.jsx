import { Helmet } from 'react-helmet-async';
import Hero from '../components/home/Hero';
import FeaturedVehicles from '../components/home/FeaturedVehicles';
import StatsSection from '../components/home/StatsSection';
import PriceHighlights from '../components/home/PriceHighlights';
import ServicesSection from '../components/home/ServicesSection';
import WhyChooseUs from '../components/home/WhyChooseUs';
import GalleryPreview from '../components/home/GalleryPreview';
import Testimonials from '../components/home/Testimonials';
import BookTestDrive from '../components/home/BookTestDrive';

export default function HomePage() {
  return (
    <>
      <Helmet>
        <title>Suzuki Khyber Motors | Authorized Dealership Charsadda KPK</title>
        <meta name="description" content="Authorized Suzuki dealership in Charsadda KPK. Buy Alto, Swift, Fronx Hybrid, Cultus, Every. Nationwide delivery. Official Pak Suzuki prices." />
      </Helmet>
      <Hero />
      <FeaturedVehicles />
      <StatsSection />
      <PriceHighlights />
      <ServicesSection />
      <WhyChooseUs />
      <GalleryPreview />
      <Testimonials />
      <BookTestDrive />
    </>
  );
}
