import HeroSection from "@/components/home/HeroSection";
import BioSection from "@/components/home/BioSection";
import CollectionFeature from "@/components/home/CollectionFeature";
import FeaturedPieces from "@/components/home/FeaturedPieces";
import VisitStore from "@/components/store/VisitStore";
import MadeToOrderSection from "@/components/home/MadeToOrderSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <BioSection />
      <CollectionFeature />
      <FeaturedPieces />
      <MadeToOrderSection />
      <VisitStore className="py-16 md:py-20 lg:pt-u-98 lg:pb-u-140" />
    </div>
  );
}
