import Hero from "@/components/home/Hero";
import AboutPreview from "@/components/home/AboutPreview";
import ServicesSection from "@/components/home/ServicesSection";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import LatestBlogs from "@/components/home/LatestBlogs";
import HomeFAQ from "@/components/home/HomeFAQ"; // ← Add this line

export default function Home() {
  return (
    <>
      <Hero />
      <AboutPreview />
      <ServicesSection />
      <WhyChooseUs />
      <Testimonials />
      <LatestBlogs />
      <HomeFAQ /> 
    </>
  );
}