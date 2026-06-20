import Hero from "../components/hero/Hero";
import AboutJourney from "../components/about/About";
import ExperienceSection from "../components/experience/ExperienceSection";
import HireMeSection from "../components/hire-me/HireMeSection";
import ProjectsSection from "../components/projeects/ProjectsSection";
import OrbitHero from "../components/hero/OrbitHero";


export default function HomePage() {
  return(
    <>
    <Hero/>
   <OrbitHero />
   <AboutJourney/>
   <ExperienceSection />
   <HireMeSection />
   <ProjectsSection />
   </>
  )
}
