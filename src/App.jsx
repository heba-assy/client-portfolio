import Aos from "aos";
import "aos/dist/aos.css";
import About from "./Components/About/About";
import Contact from "./Components/Contact/Contact";
import Experiences from "./Components/Experiences/Experiences";
import Hero from "./Components/Hero/Hero";
import Navbar from "./Components/Navbar/Navbar";
import Projects from "./Components/Projects/Projects";
import Skills from "./Components/Skills/Skills";
import { useEffect } from "react";
import { ToastContainer } from "react-toastify";

function App() {
  useEffect(() => {
    Aos.init({
      once: false,
      duration: 1000,
      offset: 50,
    });
  }, []);
  return (
    <>
      <ToastContainer
        position="top-right"
        autoClose={3000}
        closeOnClick
        pauseOnHover={false}
      />
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experiences />
      <Projects />
      <Contact />
    </>
  );
}

export default App;
