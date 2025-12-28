import Section from "../components/Section.jsx";
import { portfolio } from "../data/content.js";

function ProjectCard({ title, desc }) {
  return (
    <div className="card h-full flex flex-col">
      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
        <span className="text-blue-600 text-xl font-bold">P</span>
      </div>
      <h3 className="heading-4 text-gray-900 mb-2">{title}</h3>
      <p className="body flex-grow">{desc}</p>
    </div>
  );
}

export default function Portfolio() {
  return (
    <main>
      <Section title={portfolio.headline}>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {portfolio.projects.map((project) => (
            <ProjectCard key={project.title} title={project.title} desc={project.desc} />
          ))}
        </div>
      </Section>
    </main>
  );
}