import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { EngineeringSnapshot } from "@/components/sections/EngineeringSnapshot";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { EngineeringLab } from "@/components/sections/EngineeringLab";
import { Education } from "@/components/sections/Education";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <div className="relative min-h-screen bg-[#F8FAFC] text-[#0F172A] transition-colors duration-250 dark:bg-[#080B12] dark:text-[#F8FAFC]">
      <Navbar />
      <main>
        <Hero />
        <EngineeringSnapshot />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <EngineeringLab />
        <Education />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
