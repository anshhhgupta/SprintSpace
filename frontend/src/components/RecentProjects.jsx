import { ArrowRight } from 'lucide-react'
import ProjectCard from './ProjectCard'

function RecentProjects({ projects, onViewAll }) {
  return (
    <section aria-labelledby="recent-projects-heading">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2
            id="recent-projects-heading"
            className="text-lg font-semibold text-slate-900"
          >
            Recent Projects
          </h2>
          <p className="text-sm text-slate-500">
            Active initiatives across your product and engineering teams
          </p>
        </div>

        <button
          type="button"
          onClick={onViewAll}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-indigo-600 transition-colors hover:text-indigo-700 cursor-pointer"
        >
          <span>View all</span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>

      {projects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
          No projects match your current search.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  )
}

export default RecentProjects
