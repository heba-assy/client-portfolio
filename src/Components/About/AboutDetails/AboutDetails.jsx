import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function AboutDetails({ icon, title, description }) {
  return (
    <>
      {/* Mobile version */}
      <div className="flex items-center gap-3 md:hidden">
        <div className="w-10 h-10 rounded-lg bg-violet-primary flex items-center justify-center flex-shrink-0 text-purple-light">
          <FontAwesomeIcon icon={icon} />
        </div>

        <div>
          <div className="text-sm font-semibold mb-1">{title}</div>
          <div className="text-xs text-gray-400">{description}</div>
        </div>
      </div>

      {/* Desktop version */}
      <div className="hidden md:block bg-white/5 border-violet-primary rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
        <div className="bg-gradient-violet size-14 rounded-xl flex items-center justify-center text-white text-2xl mb-4">
          <FontAwesomeIcon icon={icon} />
        </div>

        <div className="font-bold text-3xl mb-2">{title}</div>
        <span className="text-gray-400">{description}</span>
      </div>
    </>
  );
}
