import TaskItem from './TaskItem'

const FILTER_OPTIONS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

function RecentTasks({ tasks, filter, onFilterChange, onToggleTask }) {
  return (
    <section aria-labelledby="recent-tasks-heading">
      <div className="mb-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2
            id="recent-tasks-heading"
            className="text-lg font-semibold text-slate-900"
          >
            Recent Tasks
          </h2>
          <p className="text-sm text-slate-500">
            Click a checkbox to update task completion in real time
          </p>
        </div>

        <div className="inline-flex self-start rounded-lg border border-slate-200 bg-white p-1 shadow-2xs">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => onFilterChange(option.id)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                filter === option.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
        {tasks.length === 0 ? (
          <div className="p-8 text-center text-sm text-slate-500">
            No tasks found for this filter.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {tasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggleTask} />
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

export default RecentTasks
