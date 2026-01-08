import {
  faBars,
  faClose,
  faCode,
  faEnvelope,
  faFolderOpen,
  faGamepad,
  faHouse,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import NavLinks from "../General/NavLinks";
import { useState } from "react";

export default function Navbar() {
  const [isOpened, setIsOpened] = useState(false);

  function handleMenuButton() {
    setIsOpened(!isOpened);
  }
  return (
    <>
      <div className="relative">
        <nav className="fixed top-0 left-0 w-full z-50 bg-dark-primary backdrop-blur-xl border-b border-purple-light">
          <div className="container py-4">
            <div className="flex items-center justify-between">
              {/* Logo */}
              <div className="flex items-center gap-3">
                <div className="size-10 md:size-12 bg-gradient-violet rounded-xl glow-effect flex items-center justify-center">
                  <FontAwesomeIcon
                    icon={faGamepad}
                    className="text-white text-xl"
                  />
                </div>

                <a
                  href="#hero"
                  className="text-xl md:text-2xl text-white font-bold gradient-text"
                >
                  ELTAIEBY
                </a>
              </div>

              {/* Desktop Links */}
              <div className="hidden md:flex items-center gap-8">
                <NavLinks />
              </div>

              {/* Mobile Menu Button */}
              <button
                className="md:hidden size-10 rounded-lg bg-violet-primary  flex items-center justify-center border border-violet-primary transition-all duration-300 cursor-pointer"
                onClick={handleMenuButton}
              >
                <FontAwesomeIcon
                  icon={isOpened ? faClose : faBars}
                  className="text-xl text-purple-light"
                />
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Menu */}
        <div
          className={`fixed z-40 bg-dark-primary backdrop-blur-3xl left-0 right-0 bottom-0 top-[73px] space-y-2 transition-transform ease-in-out duration-500 ${
            isOpened ? "translate-x-0" : "translate-x-full"
          }`}
        >
          <div className="container py-8">
            <a
              href="#hero"
              className="block px-6 py-4 rounded-xl bg-violet-primary border border-violet-primary hover:bg-violet-primary transition-all mb-2"
              onClick={handleMenuButton}
            >
              <div className="flex items-center space-x-3 text-purple-light">
                <FontAwesomeIcon icon={faHouse} />
                <span className="font-medium">Home</span>
              </div>
            </a>
            <a
              href="#about"
              className="block px-6 py-4 rounded-xl mobile-links transition-all mb-2"
              onClick={handleMenuButton}
            >
              <div className="flex items-center space-x-3 text-purple-light">
                <FontAwesomeIcon icon={faUser} />
                <span className="font-medium">About Me</span>
              </div>
            </a>
            <a
              href="#skills"
              className="block px-6 py-4 rounded-xl mobile-links transition-all mb-2"
              onClick={handleMenuButton}
            >
              <div className="flex items-center space-x-3 text-purple-light">
                <FontAwesomeIcon icon={faCode} />
                <span className="font-medium">Skills</span>
              </div>
            </a>

            <a
              href="#projects"
              className="block px-6 py-4 rounded-xl mobile-links transition-all mb-2"
              onClick={handleMenuButton}
            >
              <div className="flex items-center space-x-3 text-purple-light">
                <FontAwesomeIcon icon={faFolderOpen} />
                <span className="font-medium">Projects</span>
              </div>
            </a>

            <a
              href="#contact"
              className="block px-6 py-4 rounded-xl mobile-links transition-all mb-2"
              onClick={handleMenuButton}
            >
              <div className="flex items-center space-x-3 text-purple-light">
                <FontAwesomeIcon icon={faEnvelope} />
                <span className="font-medium">Contact</span>
              </div>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
