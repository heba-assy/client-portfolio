import SectionHeader from "../General/SectionHeader";
import { faChartColumn, faCode, faDatabase, faLightbulb } from "@fortawesome/free-solid-svg-icons";
import { faGitAlt, faUnity } from "@fortawesome/free-brands-svg-icons";
import SkillItem from "../Skills/SkillItem/SkillItem";

export default function Skills() {
  const skills = [
    {
      icon: faUnity,
      title: "Unity Engine & C#",
      proficiency: 95,
      level: "Expert Level",
    },
    {
      icon: faCode,
      title: "Unreal Engine 5 & C++",
      proficiency: 90,
      level: "Advanced Level",
    },
    {
      icon: faDatabase,
      title: "SQL & Database Development",
      proficiency: 80,
      level: "Intermediate Level",
    },

    {
      icon: faCode,
      title: "Java & Object-Oriented Programming",
      proficiency: 90,
      level: "Advanced Level",
    },
    {
      icon: faChartColumn,
      title: "Power BI & Excel",
      proficiency: 80,
      level: "Intermediate Level",
    },

    {
      icon: faCode,
      title: "Python",
      proficiency: 85,
      level: "Intermediate Level",
    },
    {
      icon: faGitAlt,
      title: "Git & Version Control",
      proficiency: 80,
      level: "Intermediate Level",
    },
    {
      icon: faLightbulb,
      title: "Problem Solving",
      proficiency: 90,
      level: "Advanced Level",
    },
  ];
  return (
    <>
      <section id="skills" data-aos="fade-up" className="relative py-24 md:py-32 combined-bg">
        <div className="absolute top-20 right-20 size-96 bg-purple-light rounded-full blur-3xl"></div>
        <div className="container text-center">
          <div className="mb-16">
            <SectionHeader icon={faCode} title="Skills & Expertise" />
            <h2 className="text-4xl md:text-5xl gradient-text font-black mb-6">
              Skills & Tools
            </h2>
            <p className="text-gray-400 text-sm md:text-xl max-w-3xl mx-auto leading-relaxed">
              Mastering the tools and technologies that power modern game
              development
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
            {skills.map((skill, index) => (
              <SkillItem
                key={index}
                icon={skill.icon}
                title={skill.title}
                proficiency={skill.proficiency}
                level={skill.level}
              />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
