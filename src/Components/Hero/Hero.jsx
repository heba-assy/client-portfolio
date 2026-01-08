import {
  faArrowRight,
  faEnvelope,
  faStar,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import heroImg from "../../assets/imgs/hero-image.png";
import {
  faGithub,
  faLinkedin,
  faTwitter,
  faWhatsapp,
  faYoutube,
} from "@fortawesome/free-brands-svg-icons";
import SectionHeader from "../General/SectionHeader";
export default function Hero() {
  return (
    <>
      <section
        id="hero"
        data-aos="fade-up"
        className="relative md:h-[800px] pt-32 combined-bg overflow-hidden"
      >
        <div className="absolute inset-0 bg-dark-blue"></div>
        <div className="absolute top-20 left-10 size-72 rounded-full bg-violet-primary blur-3xl"></div>
        <div className="absolute bottom-20 right-10 size-96 rounded-full bg-purple-light blur-3xl"></div>

        <div className="relative md:top-0 container flex items-center h-full">
          <div className="relative text-center md:text-start grid grid-cols-1 md:grid-cols-2 md:gap-18">

            {/* Content */}
            <div className="space-y-6">
              <SectionHeader icon={faStar} title="Game Developer"/>

              {/* Name */} 
              <h1 className="text-5xl md:text-7xl font-black leading-tight ">
                <span className="text-white">Hi, I'm</span>
                <br />
                <span className="gradient-text">Marwan Eltaieby</span>
              </h1>

              <p className="text-base md:text-xl text-gray-400 leading-relaxed">
                Crafting immersive gaming experiences with cutting-edge
                technology. Specializing in Unity, Unreal Engine, and
                interactive gameplay mechanics.
              </p>

              <div className="flex flex-col md:flex-row items-center gap-4 text-white font-semibold pt-4">
                <a
                  href="#projects"
                  className="w-full md:w-auto text-center px-8 py-4 rounded-full bg-gradient-violet hover:shadow-xl hover:shadow-purple-300/30 transition-all duration-300"
                >
                  View Projects <FontAwesomeIcon icon={faArrowRight} className="ml-1"/>
                </a>

                <a
                  href="#contact"
                  className="w-full md:w-auto text-center px-8 py-4 rounded-full border border-purple-light bg-white/5 hover:bg-white/10 transition-all duration-300"
                >
                  Get In Touch <FontAwesomeIcon icon={faEnvelope} className="ml-1"/>
                </a>
              </div>

              {/* Links */}
              <div className="flex items-center justify-center md:justify-start gap-6 pt-0 md:pt-6">
                <a
                  href="https://github.com/MarwanEltaieby"
                  target="_block"
                  className="size-10 md:size-12 text-lg md:text-xl rounded-xl text-white bg-links transition-all duration-300 border border-purple-light flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faGithub} />
                </a>

                <a
                  href="https://www.linkedin.com/in/marwan-eltaieby-1a972b243/"
                  target="_block"
                  className="size-10 md:size-12 text-lg md:text-xl rounded-xl text-white bg-links transition-all duration-300 border border-purple-light flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faLinkedin} />
                </a>

                <a
                  href="mailto:Marwaneltaieby.work@gmail.com"
                  target="_block"
                  className="size-10 md:size-12 text-lg md:text-xl rounded-xl text-white bg-links transition-all duration-300 border border-purple-light flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faEnvelope} />
                </a>

                <a
                  href="https://wa.me/01012276482"
                  target="_block"
                  className="size-10 md:size-12 text-lg md:text-xl rounded-xl text-white bg-links border border-purple-light flex items-center justify-center"
                >
                  <FontAwesomeIcon icon={faWhatsapp} />
                </a>
              </div>
            </div>
            {/* Image */}
            <div className="relative float-animation transition-transform duration-300 md:my-0 my-18 mx-auto md:mx-0">
              <div className="relative rounded-3xl h-[312px] w-[312px] md:h-[500px] md:w-[592px] overflow-hidden glow-effect">
                <img
                  src={heroImg}
                  className="w-full h-full object-cover glow-effect"
                  alt="Professional game developer workspace with multiple monitors showing game development software, gaming setup with RGB lighting, modern dark themed room, cyberpunk aesthetic, photorealistic"
                />

                <div className="absolute inset-0 bg-gradient-to-t"></div>
              </div>

              <div className="absolute size-20 md:size-32 bg-gradient-violet rounded-2xl text-white -bottom-10 left-1/2 -translate-x-1/2  md:bottom-0 md:right-20 md:left-auto md:translate-x-0 flex flex-col items-center justify-center ">
                <div className="text-xl md:text-3xl font-bold">5+</div>
                <div className="text-xs text-gray-300">Years Exp</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
