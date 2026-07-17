import Preloader from "@/components/Preloader";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import DeskSection from "@/components/DeskSection";
import Experience from "@/components/Experience";
import About from "@/components/About";
import Education from "@/components/Education";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import RecruiterMode from "@/components/RecruiterMode";
export default function Home() {
  return (
    <>
      <Preloader />
      <Nav />
      <Hero />
      <DeskSection />
      <Experience />
      <About />
      <Education />
      <Contact />
      <Footer />
      <RecruiterMode />
    </>
  );
}
