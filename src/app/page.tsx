'use client';
import ChooseWisely from './home/partials/choose-wisely';
import ExperiencedDevelopment from './home/partials/experienced-development';
import FrontendInAction from './home/partials/frontend-in-action';
import Hero from './home/partials/hero';
import Navbar from './home/partials/navbar';
import ProvenNumbers from './home/partials/proven-numbers';
import YearsOfBuilding from './home/partials/years-of-building';
import TrustedBy from './home/partials/trusted-by';
import Faq from './home/partials/faq';
import StartConversation from './home/partials/start-conversation';

export default function Home() {
  return (
    <div>
      <Navbar />
      <Hero />
      <ProvenNumbers />
      <ExperiencedDevelopment />
      <ChooseWisely />
      <YearsOfBuilding />
      <FrontendInAction />
      <TrustedBy />
      <Faq />
      <StartConversation />
    </div>
  );
}
