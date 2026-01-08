import ExperienceCart from "../Experiences/ExperienceCart/ExperienceCart";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBriefcase,
  faChalkboardUser,
  faCode,
  faCube,
  faGamepad,
  faGears,
  faUsers,
} from "@fortawesome/free-solid-svg-icons";
import SectionHeader from "../General/SectionHeader";
import { faUnity } from "@fortawesome/free-brands-svg-icons";

export default function Experiences() {
  const title = "Professional Experience";
  const parag =
    "Throughout my career, I’ve taken on diverse roles that strengthened my skills in development, leadership, and creative problem-solving.";

  const exCart = [
    {
      icon: <FontAwesomeIcon icon={faGamepad} />,
      jobTitle: "Unreal Engine Developer",
      company: "Cortex Innovations (2025 – Present)",
      desc: [
        "Developing real-time simulations and interactive experiences using Unreal Engine 5.",
        "Working with C++ and Blueprints to build clean, modular, and scalable systems.",
        "Collaborating closely with designers and artists to translate concepts into technical solutions.",
      ],
    },
    {
      icon: <FontAwesomeIcon icon={faChalkboardUser} />,
      jobTitle: "Education Mentor",
      company: "iSchool (2024 – 2025)",
      desc: [
        "Promoted from Coding Instructor to Mentor due to strong performance.",
        "Led and mentored instructors focusing on Unity game development.",
        "Supported students and assisted team leadership with managerial tasks.",
      ],
    },
    {
      icon: <FontAwesomeIcon icon={faUnity} />,
      jobTitle: "Game Development Team Leader",
      company: "GMind Company (2022 – 2023)",
      desc: [
        "Led a game development team focused on creating educational games for children.",
        "Developed 3D, VR, and AR experiences using Unity and related technologies.",
        "Mentored interns and junior developers while ensuring project quality and timely delivery.",
      ],
    },
    {
      icon: <FontAwesomeIcon icon={faCode} />,
      jobTitle: "Java Desktop & Database Developer",
      company: "Premium Academy (2021 – 2022)",
      desc: [
        "Designed and maintained desktop applications and databases for student and financial management.",
        "Improved system efficiency through optimized Java and SQL solutions.",
      ],
    },
  ];
  return (
    <>
      <section
        data-aos="fade-up"
        id="experiences"
        className="py-24 md:py-32 text-center"
      >
        <div className="container">
          <div>
            <SectionHeader icon={faBriefcase} title="Experiences" />
            <h2 className="font-black text-4xl md:text-5xl gradient-text mb-6">
              Professional Experience
            </h2>
            <p className="max-w-3xl mx-auto text-sm md:text-lg text-gray-400 mb-8 md:mb-16 leading-relaxed">
              Experienced game and software developer with a strong background
              in Unity, Unreal Engine, and Java-based desktop applications.
              Proven ability to lead development teams, build interactive and
              educational experiences, and deliver high-quality real-time
              solutions across game, VR, and simulation projects. Demonstrated
              adaptability in transitioning between technologies, along with
              strong collaboration and mentorship skills.{" "}
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <div className="relative">
              {/* ---- The Line (absolute) */}
              <div className="absolute w-[3px] left-8 -z-1 top-0 bottom-0 bg-gradient-violet"></div>

              <div className="space-y-6 md:space-y-12">
                {exCart.map((item, index) => (
                  <ExperienceCart
                    key={index}
                    icon={item.icon}
                    jopTitle={item.jobTitle}
                    company={item.company}
                    desc={item.desc}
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
