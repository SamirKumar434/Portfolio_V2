import { ThemeToggle } from "../components/ThemeToggle";
import { StarBackground } from "../components/Starbackground";
import { Navbar } from "../components/Navbar";
import { HeroSection } from "../components/HeroSection"
import { AboutMe } from "../components/AboutSection";
import { SkillsSection } from "../components/SkillsSection";
import { ProjectSections } from "../components/ProjectSections";
import { ContactSection } from "../components/ContactSection";
import { RevealOnScroll } from "../components/RevealOnScroll";
export const Home=()=>{
 return(
 <div className="min-h-screen bg-background text-foreground overflow-x-hidden">
    {/* Theme Toggle*/}
    
    {/* Background effect*/}
    <StarBackground/>
    {/* Navbar*/}
    <Navbar/>
    {/* Main Content*/}
    <main>
      <RevealOnScroll>
      <HeroSection/>
      </RevealOnScroll>
       <RevealOnScroll>
      <AboutMe/>
      </RevealOnScroll>
        <RevealOnScroll>
      <SkillsSection/>
      </RevealOnScroll>
      <RevealOnScroll>
      <ProjectSections/>
      </RevealOnScroll>
      <RevealOnScroll>
      <ContactSection/>
      </RevealOnScroll>
    </main>
    {/* Footer*/}
 </div>
 );
}