export default function ExperienceCart({ icon, jopTitle, company, desc }) {
  return (
    <>
      <div data-aos="fade-up" className="flex gap-4 md:gap-8">
        <div className="flex-shrink-0 size-16 rounded-full bg-gradient-violet flex items-center justify-center text-xl">
          {icon}
        </div>
        <div className="rounded-xl form-gradient-bg p-6 text-start">
          <h3 className="text-xl font-semibold mb-2 font-main text-purple-light">{jopTitle}</h3>
          <p className="mb-3 font-medium text-gray-400">
            {company}
          </p>
          <div className="text-gray-300">
            {desc.map((point, index) => (
              <ul key={index} className="leading-relaxed text-base md:text-lg">
                <li>{point}</li>
              </ul>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
