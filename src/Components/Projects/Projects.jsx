import { faGamepad } from "@fortawesome/free-solid-svg-icons";
import SectionHeader from "../General/SectionHeader";
import ProjectCard from "./ProjectCard/ProjectCard";
import ProjectImg1 from "../../assets/imgs/ProjectImg1.png";
import ProjectImg2 from "../../assets/imgs/ProjectImg1.png";
import ProjectImg3 from "../../assets/imgs/ProjectImg1.png";


export default function Projects() {
    const projects = [
        {
            title: "Dragon's Quest",
            description: "An epic action-adventure game featuring immersive combat mechanics, stunning visuals, and an engaging storyline. Players embark on a journey through mystical realms to defeat ancient dragons.",
            tags: ["Unity", "C#", "Multiplayer"],
            image: ProjectImg1,
            githubLink: "https://github.com/heba-assy"
        },
        {
            title: "Mystic Realms",
            description: "A fantasy adventure game set in a vast open world with dynamic weather systems and procedurally generated content.",
            tags: ["Unreal Engine", "C++", "Open World"],
            image: ProjectImg2,
            githubLink: "https://github.com/heba-assy"
        },
        {
            title: "VR Escape Room",
            description: "An immersive virtual reality experience where players solve puzzles and escape themed rooms.",
            tags: ["VR", "Unity", "C#"],
            image: ProjectImg3,
            githubLink: "https://github.com/heba-assy"
        }
    ];

  return (
    <>
      <section data-aos="fade-up" id="projects" className="relative py-24 md:py-32 text-center combined-bg z-10">
        <div className="container">
          {/* Section Title */}
          <div className="relative mb-16">
            <SectionHeader title="Featured Projects" icon={faGamepad} />
            <h2 className="font-black text-4xl md:text-5xl gradient-text mb-6">
              VR, Unity & Unreal Projects
            </h2>
            <p className="text-gray-400 text-sm md:text-xl max-w-3xl mx-auto leading-relaxed">
              A collection of interactive projects, VR experiences, and
              real-time systems built using Unity and Unreal Engine.
            </p>
          </div>

          {/* Projects Grid */}
          <div className="relative grid grid-cols-1 md:grid-cols-2 gap-12 overflow-hidden">
            {projects.map((project, index) => <ProjectCard key={index} image={project.image} title={project.title} description={project.description} tags={project.tags} githubLink={project.githubLink} />)}
          </div>
        </div>
      </section>
    </>
  );
}
