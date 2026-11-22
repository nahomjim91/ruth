import HeroSection from "@/components/home/HeroSection";
import BioSection from "@/components/home/BioSection";
import CollectionFeature from "@/components/home/CollectionFeature";
import FeaturedPieces from "@/components/home/FeaturedPieces";
import MadeToOrderSection from "@/components/home/MadeToOrderSection";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <BioSection />
      <CollectionFeature />
      <FeaturedPieces />
      <MadeToOrderSection />
    </div>
  );
}
