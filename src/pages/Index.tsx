import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedProducts from "@/components/FeaturedProducts";
import Carousel from "@/components/Carousel";
import AdSection from "@/components/AdSection";
import { WeddingCollection, DesignerCollection, CasualCollection } from "@/components/CollectionSections";
import PremiumBenefits from "@/components/PremiumBenefits";
import Footer from "@/components/Footer";
import CartSidebar from "@/components/CartSidebar";
import adBanner1 from "@/assets/ad-banner-1.jpg";
import adBanner2 from "@/assets/ad-banner-2.jpg";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedProducts />
      
      {/* First Ad Section */}
      <AdSection 
        image={adBanner1}
        title="Free Shipping on Orders Above ₹15,000"
        subtitle="Premium delivery across India"
        ctaText="Shop Now"
      />
      
      <Carousel />
      <WeddingCollection />
      
      {/* Second Ad Section */}
      <AdSection 
        image={adBanner2}
        title="Festive Collection - Up to 40% Off"
        subtitle="Limited time offer on selected items"
        ctaText="Explore Deals"
      />
      
      <DesignerCollection />
      <CasualCollection />
      <PremiumBenefits />
      <Footer />
      <CartSidebar />
    </div>
  );
};

export default Index;
