import { Layout } from "@/components/layout";
import {
  HeroSection,
  ServicesSection,
  WhyChooseUsSection,
  TestimonialsSection,
  LocationsSection,
  CTASection,
} from "@/components/home";

const Index = () => {
  return (
    <Layout>
      <HeroSection />
      <ServicesSection />
      <WhyChooseUsSection />
      <TestimonialsSection />
      <LocationsSection />
      <CTASection />
    </Layout>
  );
};

export default Index;
