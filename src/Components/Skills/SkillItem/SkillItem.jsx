import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function SkillItem({ icon, title, proficiency, level }) {
  return (
    <div data-aos="fade-up">
      <div className="bg-white/5 backdrop-blur-xl border border-violet-primary rounded-2xl text-center p-6 card-hover">
        <div className="size-20 bg-gradient-violet rounded-2xl flex items-center justify-center mx-auto mb-9 glow-effect">
          <FontAwesomeIcon icon={icon} className="text-white text-4xl" />
        </div>

        <h3 className="text-xl font-bold mb-2 min-h-[56px]">{title}</h3>
        <div className="w-full h-2 bg-white/10 rounded-full mb-2">
          <div
            className="h-full bg-gradient-violet rounded-full"
            style={{ width: `${proficiency}%` }}
          ></div>
        </div>

        <p className="text-sm text-gray-400">{level}</p>
      </div>
    </div>
  );
}
