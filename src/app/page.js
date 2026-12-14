import TrainingScroll from "@/components/home/TrainingScroll";
import ServicesHorizontalScroll from "@/components/home/ServicesHorizontalScroll";
import HeroVideoScroll from "@/components/home/HeroVideoScroll";
import ComprehensiveBanner from "@/components/home/ComprehensiveBanner";
import TrustFeaturesBar from "@/components/home/TrustFeaturesBar";

export const metadata = {
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  return (
    <>
      <HeroVideoScroll />
      <ComprehensiveBanner />
      <TrustFeaturesBar />
      <ServicesHorizontalScroll />
      <TrainingScroll />
    </>
  );
}
