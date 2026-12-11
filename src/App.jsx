import Hero from "./components/sections/Hero";
import Discover from "./components/sections/Discover";
import Audience from "./components/sections/Audience";
import Testimonials from "./components/sections/Testimonials";
import Gallery from "./components/sections/Gallery";
import CtaStrip from "./components/sections/CtaStrip";
import Introducing from "./components/sections/Introducing";
import NoNonsense from "./components/sections/NoNonsense";
import Results from "./components/sections/Results";
import DailyPath from "./components/sections/DailyPath";
import RealReason from "./components/sections/RealReason";
import WhatYouGet from "./components/sections/WhatYouGet";
import Bonuses from "./components/sections/Bonuses";
import Fit from "./components/sections/Fit";
import Trust from "./components/sections/Trust";
import FinalOffer from "./components/sections/FinalOffer";
import LastChance from "./components/sections/LastChance";
import Faq from "./components/sections/Faq";
import BundleCta from "./components/sections/BundleCta";
import Footer from "./components/sections/Footer";
import StickyCta from "./components/sections/StickyCta";
import EcgDivider from "./components/ui/EcgDivider";
import { RegistrationProvider } from "./components/ui/RegistrationModal";

// The page is just these sections in order. Reorder, remove or duplicate any line.
export default function App() {
  return (
    <RegistrationProvider>
      <div id="top">
      <main>
        <Hero />
        <EcgDivider />
        <Discover />
        <Audience />
        <Testimonials />
        <Gallery />
        <EcgDivider />
        <CtaStrip />
        <Introducing />
        <NoNonsense />
        <Results />
        <DailyPath />
        <RealReason />
        <WhatYouGet />
        <Bonuses />
        <Fit />
        <EcgDivider />
        <Trust />
        <FinalOffer />
        <LastChance />
        <Faq />
        <BundleCta />
      </main>
      <Footer />
      <StickyCta />
      </div>
    </RegistrationProvider>
  );
}
