import { useMemo, useState } from 'react'
import { Plus } from 'lucide-react'
import Button from '../components/Button'
import ProjectCard from '../components/ProjectCard'

const STATUS_FILTERS = ['All', 'On Track', 'In Progress', 'At Risk', 'Completed']

function Projects({ projects, searchQuery, onOpenNewProject }) {
  const [statusFilter, setStatusFilter] = useState('All')

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return projects.filter((project) => {
      const matchesStatus =
        statusFilter === 'All' || project.status === statusFilter
      const matchesSearch =
        !query ||
        project.name.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query)

      return matchesStatus && matchesSearch
    })
  }, [projects, statusFilter, searchQuery])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Projects
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Manage and track all initiatives across your SprintSpace workspace.
          </p>
        </div>

        <Button
          variant="primary"
          size="lg"
          icon={Plus}
          onClick={onOpenNewProject}
          className="self-start sm:self-auto"
        >
          New Project
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        {STATUS_FILTERS.map((status) => (
          <button
            key={status}
            type="button"
            onClick={() => setStatusFilter(status)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
              statusFilter === status
                ? 'bg-slate-900 text-white'
                : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {filteredProjects.length === 0 ? (
        <div className="rounded-xl border border-dashed border-slate-300 bg-white p-10 text-center text-sm text-slate-500">
          No projects match the selected status or search query.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </div>
  )
}

export default Projects

