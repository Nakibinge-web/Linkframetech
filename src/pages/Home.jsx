import Hero from '../components/sections/Hero';
import ServicesSection from '../components/sections/Services';
import WhyUs from '../components/sections/WhyUs';
import ProjectsSection from '../components/sections/Projects';
import Process from '../components/sections/Process';
import CtaBanner from '../components/sections/CtaBanner';

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesSection />
      <ProjectsSection />
      <WhyUs />
      <Process />
      <CtaBanner />
    </>
  );
}
