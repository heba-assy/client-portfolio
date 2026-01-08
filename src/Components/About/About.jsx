import {
  faCode,
  faCubes,
  faUser,
  faUsersGear,
  faVrCardboard,
} from "@fortawesome/free-solid-svg-icons";
import aboutImg from "../../assets/imgs/about-img.png";
import SectionHeader from "../General/SectionHeader";
import AboutDetails from "../About/AboutDetails/AboutDetails";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function About() {
  const aboutdetails = [
    { icon: faCode, title: "5+", description: "Years of Experience" },
    { icon: faCubes, title: "15+", description: "Professional Projects" },
    {
      icon: faVrCardboard,
      title: "Unity & Unreal",
      description: "Game Engines Expertise",
    },
    {
      icon: faUsersGear,
      title: "VR / AR / Simulations",
      description: "Interactive Solutions",
    },
  ];

  return (
    <>
      <section id="about" data-aos="fade-up" className="py-24 md:py-32 bg-dark-primary">
        <div className="container mx-auto">
          {/* Header */}
          <div className="text-center mb-16">
            <SectionHeader icon={faUser} title="About Me" />

            <h2 className="text-4xl md:text-5xl max-w-5xl mx-auto leading-normal font-black gradient-text mb-6">
              Building Interactive Experiences with Unreal & Unity
            </h2>

            <p className="text-sm md:text-xl text-gray-400 max-w-3xl mx-auto">
              Developing real-time simulations, VR experiences, and interactive
              applications using Unreal Engine and Unity.
            </p>
          </div>

          {/* CONTENT */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden">

            {/*-----------------  Mobile profile card -------------------  */}
            <div className="lg:hidden form-gradient-bg backdrop-blur-sm rounded-2xl p-6 border border-violet-primary mb-6 overflow-hidden">
              <div className="flex items-start space-x-4 mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-purple-light flex-shrink-0">
                  <img
                    src={aboutImg}
                    alt="marwan-eltaieby"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold mb-1">Marwan Eltaieby</h3>
                  <p className="text-purple-light text-sm font-medium mb-2">
                    Senior Game Developer
                  </p>
                  <div className="flex items-center space-x-2 text-gray-400 text-xs">
                    📍 Alexandria, Egypt
                  </div>
                </div>
              </div>

              <p
                data-aos="fade-left"
                data-aos-delay="100"
                className="text-gray-300 text-sm leading-relaxed mb-6"
              >
                I’m a software and game developer with a strong background in
                Unreal Engine, Unity, and real-time interactive systems. My
                experience spans game development, VR and AR solutions, and
                simulation projects, with a focus on performance, clean
                architecture, and immersive user experiences.
              </p>
              <p
                data-aos="fade-left"
                data-aos-delay="100"
                className="text-gray-300 text-sm leading-relaxed mb-6"
              >
                Having transitioned from Java desktop and database development
                to game engines, I bring a solid technical foundation combined
                with creative problem-solving. I have also led development
                teams, mentored junior developers, and contributed to
                educational and professional projects across multiple domains.
              </p>
              
              {/* Details */}
              <div
                data-aos="fade-left"
                data-aos-delay="500"
                className="space-y-3 mb-6"
              >
                {aboutdetails.map((detail, index) => (
                  <AboutDetails
                    key={index}
                    icon={detail.icon}
                    title={detail.title}
                    description={detail.description}
                  />
                ))}
              </div>
            </div>

            {/*-------------------- Desktop ---------------- */}
            {/* Left Column – Image */}
            <div
              data-aos="fade-right"
              data-aos-delay="100"
              className="hidden md:block relative order-3 lg:order-1"
            >
              <div className="rounded-3xl w-full overflow-hidden">
                <img
                  src={aboutImg}
                  alt="Game developer coding on multiple screens, Unity and Unreal Engine interfaces visible"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="absolute -bottom-8 -left-6 bg-violet-primary blur-3xl size-64 rounded-full"></div>
            </div>

            {/* Right Column – Text */}
            <div className="hidden lg:block space-y-8 order-2 lg:order-2 overflow-hidden">
              <div className="space-y-6">
                <p
                  data-aos="fade-left"
                  data-aos-delay="100"
                  className="text-lg text-gray-300 leading-relaxed"
                >
                  I’m a software and game developer with a strong background in
                  Unreal Engine, Unity, and real-time interactive systems. My
                  experience spans game development, VR and AR solutions, and
                  simulation projects, with a focus on performance, clean
                  architecture, and immersive user experiences.
                </p>

                <p
                  data-aos="fade-left"
                  data-aos-delay="300"
                  className="text-lg text-gray-300 leading-relaxed"
                >
                  Having transitioned from Java desktop and database development
                  to game engines, I bring a solid technical foundation combined
                  with creative problem-solving. I have also led development
                  teams, mentored junior developers, and contributed to
                  educational and professional projects across multiple domains.
                </p>
              </div>

              {/* Details */}
              <div
                data-aos="fade-left"
                data-aos-delay="500"
                className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-6"
              >
                {aboutdetails.map((detail, index) => (
                  <AboutDetails
                    key={index}
                    icon={detail.icon}
                    title={detail.title}
                    description={detail.description}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
