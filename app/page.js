"use client";
import BioSection from "@/components/home/BioSection";
import CollectionFeature from "@/components/home/CollectionFeature";
import HeroSection from "@/components/home/HeroSection";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      <HeroSection />
      <BioSection />
      <CollectionFeature />
    </div>
  );
}
