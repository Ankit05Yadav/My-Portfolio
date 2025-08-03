/**
 * @copyright 2024 de-horst
 * @licence Apache-2.0
 */

const aboutItems = [
  {
    label: "Hackathon winner",
    number: 1,
  },
  {
    label: "Hackathon experience",
    number: 4,
  },
  {
    label: "Project done",
    number: 5,
  },
];

const About = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <div className="bg-zinc-800/50 p-7 rounded-2xl md:p-12 reveal-up">
          <p className="text-zinc-300 mb-4 md:mb-8 md:text-xl md:max-w-[60ch]">
            Hi, I'm Ankit — a Full Stack Developer crafting modern, scalable web applications.
            I bring ideas to life with clean code, responsive design, and robust backend systems.
            From intuitive frontends in React to secure APIs with Node.js and PostgreSQL, I handle it all.
            I focus on performance, usability, and maintainability in every project.
            Let&apos;s build something impactful, together.


          </p>

          <div className="flex flex-wrap items-center gap-4 md:gap-7">
            {aboutItems.map(({ label, number }, key) => (
              <div key={key}>
                <div className="flex items-center md:mb-2">
                  <span className="text-2xl font-semibold md:text-4xl">
                    {number}
                  </span>
                  <span className="text-sky-400 font-semibold md:text-3xl">
                    
                  </span>
                </div>

                <p className="text-sm text-zinc-400">{label}</p>
              </div>
            ))}

            <img
              src="/images/logo.svg"
              alt="Logo"
              width={30}
              height={30}
              className="ml-auto md:w-[40px] md:h-[40px]"
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
