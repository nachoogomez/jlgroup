import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import AerialSurvey from "./components/AerialSurvey.jsx";
import Philosophy from "./components/Philosophy.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <AerialSurvey />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
