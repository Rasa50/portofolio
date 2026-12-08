import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CoreStack } from "@/components/sections/CoreStack";
import { GitHubCTA } from "@/components/sections/GitHubCTA";
import { Hero } from "@/components/sections/Hero";
import { HowIBuild } from "@/components/sections/HowIBuild";
import { SelectedProjects } from "@/components/sections/SelectedProjects";

export default function HomePage() {
  return (
    <>
      <Hero />
      <CoreStack />
      <SelectedProjects />
      <About />
      <HowIBuild />
      <GitHubCTA />
      <Contact />
    </>
  );
}
