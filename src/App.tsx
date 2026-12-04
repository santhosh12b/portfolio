import { Banner, Hero, Nav } from './portfolio/Hero';
import { Contents, Profile } from './portfolio/Profile';
import { AutomationSheet, DesignSheet, ProjectsSheet, ServicesSheet } from './portfolio/Chapters';
import { ArcadeSheet } from './portfolio/Arcade';
import { ScrollProgress } from './portfolio/Fx';
import { useGlobalFx } from './portfolio/globalFx';
import { ThankYou } from './portfolio/ThankYou';

function App() {
  useGlobalFx();

  return (
    <main className="overflow-x-hidden">
      <ScrollProgress />
      <Nav />
      <Hero />
      <Profile />
      <Contents />

      <Banner id="design" title="UI/UX" script="Design" />
      <DesignSheet />

      <Banner id="projects" title="PROJECTS" script="Products &" />
      <ProjectsSheet />

      <Banner id="automation" title="AUTOMATION" script="AI powered" />
      <AutomationSheet />

      <Banner id="services" title="SERVICES" script="What I do" />
      <ServicesSheet />

      <Banner id="play" title="PLAY" script="Take a break" />
      <ArcadeSheet />

      <ThankYou />
    </main>
  );
}

export default App;
