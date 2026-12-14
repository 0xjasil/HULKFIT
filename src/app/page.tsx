import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Welcome from "@/components/Welcome";
import RedRoom from "@/components/RedRoom";
import WorkoutSplit from "@/components/WorkoutSplit";
import Community from "@/components/Community";
import Instructors from "@/components/Instructors";
import Amenities from "@/components/Amenities";
import Reviews from "@/components/Reviews";
import Join from "@/components/Join";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <Welcome />
        <RedRoom />
        <WorkoutSplit />
        <Community />
        <Instructors />
        <Amenities />
        <Reviews />
        <Join />
        <Newsletter />
      </main>
      <Footer />
    </div>
  );
}
