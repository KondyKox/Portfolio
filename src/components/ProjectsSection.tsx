import { SquareArrowOutUpRight } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { OTHER_PROJECTS, SELECTED_PROJECTS } from "../constants/projects";

const ProjectsSection = () => {
  return (
    <>
      <section className="border-section" id="projects">
        <h3 className="section-header">Selected projects</h3>

        <div className="flex flex-col gap-2 lg:max-w-2/3">
          {SELECTED_PROJECTS.map((project) => {
            const Icon = project.icon;

            return (
              <div
                key={project.name}
                className="bg-surface-2 border-border border-2 p-4 rounded-2xl flex flex-col gap-2"
              >
                <div>
                  <h4 className="flex items-center gap-2 font-bold text-lg">
                    <Icon size={16} className="text-text-accent" />
                    {project.name}
                  </h4>
                  <span className="text-xs">{project.stack.join(" · ")}</span>
                </div>
                <p className="text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-4 text-xs text-text-accent">
                  <a
                    href={project.link}
                    aria-label={`${project.linkText ?? "See project"}: ${project.name}`}
                    className="flex items-center gap-2"
                  >
                    {project.linkText ?? "See project here"}{" "}
                    <SquareArrowOutUpRight size={12} />
                  </a>
                  {project.repo && (
                    <a
                      href={project.repo}
                      aria-label={`Source code: ${project.name}`}
                      className="flex items-center gap-2"
                    >
                      Source code <FaGithub size={12} />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="border-section">
        <h3 className="section-header">Other projects</h3>

        <div className="grid grid-cols-2 gap-3 lg:max-w-2/3">
          {OTHER_PROJECTS.map((project) => {
            const Icon = project.icon;

            return (
              <div
                key={project.name}
                className="bg-surface-2 p-4 rounded-2xl flex flex-col gap-2 border-border border-2"
              >
                <h4 className="flex items-center gap-2 font-bold text-lg">
                  <Icon size={16} className="text-text-accent" />
                  {project.name}
                </h4>
                <p className="text-sm">{project.description}</p>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
};

export default ProjectsSection;
