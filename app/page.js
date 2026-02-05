import './globals.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import DesignThinking from './components/DesignThinking';
import WorkPhilosophy from './components/WorkPhilosophy';
import VisionMission from './components/VisionMission';
import Culture from './components/Culture';
import Leadership from './components/Leadership';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <DesignThinking />
      <WorkPhilosophy />
      <VisionMission />
      <Culture />
      <Leadership />
      <Footer />
    </main>
  )
}
