import { Calendar } from 'lucide-react'

const STATUS_STYLES = {
  'On Track': 'bg-emerald-50 text-emerald-700 ring-emerald-600/20',
  'In Progress': 'bg-indigo-50 text-indigo-700 ring-indigo-600/20',
  'At Risk': 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Completed: 'bg-slate-100 text-slate-700 ring-slate-500/20',
}

function ProjectCard({ project }) {
  const statusClass =
    STATUS_STYLES[project.status] ?? 'bg-slate-100 text-slate-700 ring-slate-500/20'

  const barColor =
    project.status === 'At Risk'
      ? 'bg-amber-500'
      : project.status === 'Completed'
        ? 'bg-emerald-500'
        : 'bg-indigo-600'

  return (
    <article className="group rounded-xl border border-slate-200/80 bg-white p-5 shadow-xs transition-all duration-150 hover:border-indigo-200 hover:shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
            {project.category}
          </span>
          <h3 className="mt-1 truncate text-base font-semibold text-slate-900 group-hover:text-indigo-600 transition-colors">
            {project.name}
          </h3>
        </div>
        <span
          className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statusClass}`}
        >
          {project.status}
        </span>
      </div>

      <div className="mt-4">
        <div className="flex items-center justify-between text-xs text-slate-500">
          <span>
            {project.tasksCompleted} of {project.totalTasks} tasks
          </span>
          <span className="font-medium text-slate-700">{project.progress}%</span>
        </div>
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-slate-100">
          <div
            className={`h-full rounded-full transition-all duration-300 ${barColor}`}
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-3.5">
        <div className="flex -space-x-2">
          {project.members.map((member, index) => (
            <span
              key={`${project.id}-${member.initials}-${index}`}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white ring-2 ring-white ${member.color}`}
            >
              {member.initials}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-xs text-slate-500">
          <Calendar className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
          <span>Due {project.dueDate}</span>
        </div>
      </div>
    </article>
  )
}

export default ProjectCard
