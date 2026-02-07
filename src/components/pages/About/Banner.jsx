

export const Banner = () => {
  return (
    <div className="bg-slate-300">
    <div className="px-4 py-16  mx-auto sm:max-w-xl md:max-w-full lg:max-w-screen-xl md:px-24 lg:px-8 lg:py-20 ">
      <div className="mx-auto sm:text-center lg:max-w-2xl ">
        <div className="max-w-xl mb-10 md:mx-auto sm:text-center lg:max-w-2xl md:mb-12">
          <div>
            <p className="inline-block px-3 py-px mb-4 text-xs font-semibold tracking-wider text-teal-900 uppercase rounded-full bg-teal-accent-400">
           
            </p>
          </div>
          <h2 className="max-w-lg mb-6 font-sans text-3xl font-bold leading-none tracking-tight text-gray-900 sm:text-4xl md:mx-auto">
            Hi
            I'm <span className='text-blue-600'>Joyjeet Saha </span>
            B.tech CSE Student  |  Web Developer

          </h2>
          <p className="text-base text-gray-700 md:text-lg">
            I'm a 2nd-year Computer Science student passionate about web development, problem solving, and building real-world projects. 
          </p>
        </div>
        <div className="relative flex justify-center">
          <img
            className="w-full max-w-sm rounded-2xl object-cover aspect-[3/4] shadow-xl"
            src="/portfolioimage.jpeg"
            alt=""
          />
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
  {[
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Tailwind CSS",
    "Node.js",
    "MongoDB",
    "VS Code",
  ].map((skill) => (
    <span
      key={skill}
      className="px-4 py-1.5 text-sm font-semibold text-blue-800 bg-gray-200 rounded-full"
    >
      {skill}
    </span>
  ))}
</div>


      </div>
    </div>
    </div>
  );
};