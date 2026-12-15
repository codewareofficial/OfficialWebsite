import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection"; // New unified component
import StoryScrollDemo from "@/components/StoryScrollDemo";
import TeamsCarousel from "@/components/TeamsCarousel";

const Home = () => {
  return (
    <div className="bg-black">
      <Hero />
      <StoryScrollDemo />
      <TeamsCarousel />
      <AboutSection />
    </div>
  );
};

export default Home;
