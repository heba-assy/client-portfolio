import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ContactDetails({icon, contactType, contactValue, contactLink}) {
  return (
    <>
      <div className="flex items-center text-sm md:text-base gap-4">
        <div className="size-10 md:size-12 flex items-center justify-center bg-gradient-violet rounded-full">
          <FontAwesomeIcon icon={icon} />
        </div>
        <div className="flex flex-col text-start">
          <span className="text-purple-light">{contactType}</span>
          <a href={contactLink} target="_blank" className="text-gray-400 hover:text-white/80 transition-colors duration-300">
            {contactValue}
          </a>
        </div>
      </div>
    </>
  );
}
