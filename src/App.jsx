

import './App.css';
import Hero from './sections/Hero';
import About from './sections/About';
import Team from './sections/Team';
import Services from './sections/Services';
import Contact from './sections/Contact';
import Navbar from './components/Navbar';
import FallingLeaves from './components/FallingLeaves';
import Footer from './components/Footer';


function App() {
  return (
    <>
      <Navbar />
      <FallingLeaves />
      <div className="main-wrapper" style={{ paddingTop: 70 }}>
        <Hero />
        <About />
        <Team />
        <Services />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

export default App;
