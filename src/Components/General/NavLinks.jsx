export default function NavLinks() {
  return (
    <>
      <a
        href="#about"
        className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
      >
        About
      </a>
      <a
        href="#skills"
        className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
      >
        Skills
      </a>
      <a
        href="#experiences"
        className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
      >
        Experiences
      </a>
      <a
        href="#projects"
        className="text-gray-300 hover:text-purple-400 transition-colors duration-300"
      >
        Projects
      </a>
      <a
        href="#contact"
        className="btn hover:shadow-lg hover:shadow-purple-300/30 transition-all text-white font-semibold duration-300 bg-gradient-violet"
      >
        Contact
      </a>
    </>
  );
}
