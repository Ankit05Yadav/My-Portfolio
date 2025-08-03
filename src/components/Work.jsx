/**
 * @copyright 2024 de-horst
 * @licence Apache-2.0
 */

/**
 * COMPONENTS
 */
import ProjectCard from "./ProjectCard";

const works = [
  {
    imgSrc: "/images/project-1.jpg",
    title: "AI Finance platform",
    tags: ["API", "Development"],
    projectLink: "https://ai-finance-app-omega.vercel.app/",
  },
  {
    imgSrc: "/images/project-2.jpg",
    title: "Voting System",
    tags: ["BlockChain", "Database"],
    projectLink: "",
  },
  {
    imgSrc: "/images/project-3.jpg",
    title: "Country Capital",
    tags: ["Development", "Database"],
    projectLink: "",
  },
  {
    imgSrc: "/images/project-4.jpg",
    title: "Todo List",
    tags: ["JavaScript", "Development"],
    projectLink: "",
  },
  {
    imgSrc: "/images/project-5.jpg",
    title: "My Portfolio",
    tags: ["Tailwind Css", "Development","React","JavaScript"],
    projectLink: "",
  },
  {
    imgSrc: "/images/project-6.jpg",
    title: "6th is Loading...",
    tags: ["", ""],
    projectLink: "",
  },
];

const Work = () => {
  return (
    <section id="work" className="section">
      <div className="container">
        <h2 className="headline-2 mb-8 reveal-up">Featured Projects

</h2>

        <div className="grid gap-x-4 gap-y-5 grid-cols-[repeat(auto-fill,_minmax(280px,_1fr))]">
            {works.map(({ imgSrc, title, tags, projectLink}, key) => (
                <ProjectCard
                key={key}
                imgSrc={imgSrc}
                title={title}
                tags={tags}
                projectLink={projectLink}
                classes="reveal-up"
                />
            ))}
        </div>
      </div>
    </section>
  );
};

export default Work;
