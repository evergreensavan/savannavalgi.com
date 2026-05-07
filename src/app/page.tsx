import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Unique from "@/components/Unique";
import Practice from "@/components/Practice";
import Curriculum from "@/components/Curriculum";
import CallCTA from "@/components/CallCTA";
import Experience from "@/components/Experience";
import Teacher from "@/components/Teacher";
import Learn from "@/components/Learn";
import Venue from "@/components/Venue";
import Pricing from "@/components/Pricing";
import Testimonials from "@/components/Testimonials";
import Instagram from "@/components/Instagram";
import FAQ from "@/components/FAQ";
import RegisterForm from "@/components/RegisterForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Header />
      <Hero />
      <Unique />
      <Practice />
      <Curriculum />
      <CallCTA />
      <Experience />
      <Teacher />
      <Learn />
      <Venue />
      <Pricing />
      <Testimonials />
      <Instagram />
      <FAQ />
      <RegisterForm />
      <Footer />
    </main>
  );
}
