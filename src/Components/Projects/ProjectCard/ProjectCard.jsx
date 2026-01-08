import { faCode } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function ProjectCard({
  image,
  title,
  description,
  tags,
  githubLink,
}) {
  return (
    <>
      <div data-aos="fade-right">
        <div className="card-hover rounded-2xl overflow-hidden border border-violet-primary bg-dark-blue">
          {/* Image */}
          <div className="h-64 overflow-hidden">
            <img
              src={image}
              alt="Project Image"
              className="w-full h-full object-cover"
            />
          </div>
          {/* Content */}
          <div className="p-8 text-start">
            <h3 className="text-2xl font-bold mb-4 text-purple-light">
              {title}
            </h3>
            <p className="text-gray-300 mb-6 leading-relaxed">{description}</p>
            {/* Tags */}
            <div className="flex flex-wrap gap-3 mb-6">
              {tags.map((tag, index) => (
                <span
                  key={index}
                  className="px-4 py-2 bg-violet-primary border border-violet-primary rounded-full text-sm"
                >
                  {tag}
                </span>
              ))}
            </div>
            {/* Github Link */}
            <a
              href={githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="btn inline-block text-sm md:text-base bg-gradient-violet rounded-xl text-center hover:shadow-lg hover:shadow-purple-300/50 transition-all duration-300 mt-4"
            >
              <FontAwesomeIcon icon={faCode} className="mr-2" />
              View Code
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
