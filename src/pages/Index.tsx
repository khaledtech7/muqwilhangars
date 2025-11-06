import { Header } from "@/components/Header";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Services } from "@/components/Services";
import { Projects } from "@/components/Projects";
import { DetailedServices } from "@/components/DetailedServices";
import { Gallery } from "@/components/Gallery";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";
import { useSEO } from "@/hooks/useSEO";
import { seoData, generateStructuredData } from "@/utils/seoData";

const Index = () => {
  const seoInfo = seoData.home;
  useSEO({
    ...seoInfo,
    structuredData: generateStructuredData('home', seoInfo.title, seoInfo.description),
  });
  return (
    <div className="min-h-screen">
      <Header />
      <Hero />
      <Features />
      <Services />
      <Projects />
      <DetailedServices />
      <Gallery />
      <Contact />
      <Footer />
    </div>
  );
};

export default Index;
