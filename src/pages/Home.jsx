import Splash from '../components/Splash';
import Hero from '../sections/Hero';
import Features from '../sections/Features';
import HowItWorks from '../sections/HowItWorks';
import Integrations from '../sections/Integrations';
import Pricing from '../sections/Pricing';
import Faq from '../sections/Faq';
import GetApp from '../sections/GetApp';

export default function Home() {
  return (
    <>
      <Splash />
      <Hero />
      <Features />
      <HowItWorks />
      <Integrations />
      <Pricing />
      <Faq />
      <GetApp />
    </>
  );
}
