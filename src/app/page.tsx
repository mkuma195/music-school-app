import { div } from "motion/react-client";
import HeroSection from "../components/HeroSection";
import FeaturedCourses from "@/components/featuredCourses";
import { Spotlight } from "@/components/ui/Spotlight";
import WhyChooseUs from "@/components/WhyChooseUs";
import MusicSchoolTestimonial from "@/components/TestimonialCards";
import UpcomingWebinars from "@/components/UpcomingWebinars";
import Instructors from "@/components/Instructors";
import Footer from "@/components/Footer";


// export default function Page() {
//   return (
//   <div>Tailwind test</div>
//   );
// }

export default function Home() {
  return (
    <main className="min-h-screen bg-black/[0.96] text-white">
      <HeroSection />
      <FeaturedCourses />
      <WhyChooseUs />
      <MusicSchoolTestimonial />
      <UpcomingWebinars />
      <Instructors />
      <Footer />
    </main>
  );
}