import { faLock } from '@fortawesome/free-solid-svg-icons'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import Heading from './Heading'
import DarkModeButton from './DarkModeButton'
import NavContainer from './NavContainer'
import MobileMenu from './MobileMenu'
import projects from '../data/projects'

const Projects = () => {
  return (
    <div>
      <div className="container page-shell lg:mx-[150px] lg:px-0">
        <div className="page-header my-[15px]">
          <div className="lg:mr-[200px]">
            <Heading />
          </div>
          <div className="corner-toggle pt-1">
            <DarkModeButton />
          </div>

          <div className="fuck my-[8px] hidden lg:flex">
            <NavContainer />
          </div>
        </div>
        <div className="mt-4 lg:hidden">
          <MobileMenu />
        </div>
        <div className="hhding">
          <p className="lnk-title mt-8">Projects</p>
        </div>

        <p className="abt-myself mt-4 max-w-[540px]">
          Full-stack applications, APIs, and containerized systems from my resume.
        </p>

        <div className="mt-8 grid grid-cols-1 gap-6 lg:max-w-[780px]">
          {projects.map((project) => (
            <div key={project.name} className="skbox flex flex-col gap-4 border p-5">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="page-title text-[24px] sm:text-[26px]">
                    {project.name}
                  </h2>
                  <p className="skname accent-text mt-1 text-xs sm:text-sm">
                    {project.subtitle}
                  </p>
                </div>
                {project.badge && (
                  <span className="skill-chip skname inline-flex items-center gap-2 self-start rounded-full border px-3 py-1 text-xs">
                    <FontAwesomeIcon icon={faLock} className="text-[11px]" />
                    <span>{project.badge}</span>
                  </span>
                )}
              </div>

              <ul className="abt-myself list-disc space-y-1.5 pl-5 text-sm leading-relaxed">
                {project.highlights.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <div className="skills flex flex-wrap gap-2 text-sm">
                {project.stack.map((tech) => (
                  <span key={tech} className="skill-chip rounded-full border px-3 py-1.5">
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>


        </div>
    </div>
  )
}

export default Projects
