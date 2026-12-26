import { useMemo, useState } from 'react'
import TaskItem from '../components/TaskItem'

const STATUS_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

const PRIORITY_FILTERS = ['All', 'High', 'Medium', 'Low']

function Tasks({ tasks, searchQuery, onToggleTask }) {
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('All')

  const activeCount = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks],
  )
  const completedCount = tasks.length - activeCount

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && task.completed) ||
        (statusFilter === 'active' && !task.completed)

      const matchesPriority =
        priorityFilter === 'All' || task.priority === priorityFilter

      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.project.toLowerCase().includes(query)

      return matchesStatus && matchesPriority && matchesSearch
    })
  }, [tasks, statusFilter, priorityFilter, searchQuery])

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Tasks
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track deliverables, priorities, and completion across sprints.
          </p>
        </div>

        <p className="text-sm font-medium text-slate-600">
          {activeCount} active · {completedCount} completed
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="inline-flex self-start rounded-lg border border-slate-200 bg-white p-1 shadow-2xs">
          {STATUS_FILTERS.map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setStatusFilter(option.id)}
              className={`rounded-md px-3 py-1 text-xs font-medium transition-colors cursor-pointer ${
                statusFilter === option.id
                  ? 'bg-slate-900 text-white'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PRIORITY_FILTERS.map((priority) => (
            <button
              key={priority}
              type="button"
              onClick={() => setPriorityFilter(priority)}
              className={`rounded-lg px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                priorityFilter === priority
                  ? 'bg-indigo-600 text-white'
                  : 'border border-slate-200 bg-white text-slate-600 hover:bg-slate-50 hover:text-slate-900'
              }`}
            >
              {priority === 'All' ? 'All Priorities' : priority}
            </button>
          ))}
        </div>
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
        {filteredTasks.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No tasks match your current filters.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {filteredTasks.map((task) => (
              <TaskItem key={task.id} task={task} onToggle={onToggleTask} />
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}

export default Tasks

