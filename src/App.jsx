import ButtonGradient from './assets/svg/ButtonGradient'
import Benefits from './components/Benefits';
import Collaboration from './components/Collaboration';
// import Button from './components/Button'
import Header from './components/Header';
import Hero from './components/Hero';
import Pricing from './components/Pricing';
import Services from './components/Services';
import Footer from './Footer';
import Roadmap from './Roadmap';
const App =() => { 

  return (
    <>
      <div className="pt-19 lg:pt-21 overflow-hidden">
        <Header />
        <Hero />
        <Benefits />
        <Collaboration />
        <Services />
        <Pricing />
        <Roadmap />
        <Footer />
      </div>

      <ButtonGradient />
    </>
  );
};

export default App
