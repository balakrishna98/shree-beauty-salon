import Hero from "@/components/home/Hero";
import FeaturedServices from "@/components/home/FeaturedServices";
import BridalSection from "@/components/home/BridalSection";
import ReviewsSection from "@/components/home/ReviewsSection";
import SocialSection from "@/components/home/SocialSection";
import FaqSection from "@/components/home/FaqSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedServices />
      <BridalSection />
      <ReviewsSection />
      <SocialSection />
      <FaqSection />
    </>
  );
}
