import { Navbar, Footer, FloatingButtons } from "@/components/Layout";
import { 
  Hero, 
  About, 
  Differentials, 
  Treatments, 
  HowItWorks, 
  Gallery, 
  Reviews, 
  FAQ, 
  CTA 
} from "@/components/Sections";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1 w-full flex flex-col">
        <Hero />
        <About />
        <Differentials />
        <Treatments />
        <HowItWorks />
        <Gallery />
        <Reviews />
        <FAQ />
        <CTA />
      </main>
      <Footer />
      <FloatingButtons />
    </>
  );
}
