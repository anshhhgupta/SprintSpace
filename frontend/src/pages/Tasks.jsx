import { useMemo, useState } from 'react'
import { Plus, Search } from 'lucide-react'
import Button from '../components/Button'
import ConfirmDeleteModal from '../components/ConfirmDeleteModal'
import TaskItem from '../components/TaskItem'
import TaskModal from '../components/TaskModal'

const STATUS_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'active', label: 'Active' },
  { id: 'completed', label: 'Completed' },
]

const PRIORITY_FILTERS = ['All', 'High', 'Medium', 'Low']

function Tasks({
  tasks,
  projects,
  searchQuery,
  onToggleTask,
  onCreateTask,
  onUpdateTask,
  onDeleteTask,
}) {
  const [statusFilter, setStatusFilter] = useState('all')
  const [priorityFilter, setPriorityFilter] = useState('All')
  const [titleSearch, setTitleSearch] = useState('')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [editingTask, setEditingTask] = useState(null)
  const [taskToDelete, setTaskToDelete] = useState(null)

  const activeCount = useMemo(
    () => tasks.filter((task) => !task.completed).length,
    [tasks],
  )
  const completedCount = tasks.length - activeCount

  const filteredTasks = useMemo(() => {
    const localQuery = titleSearch.trim().toLowerCase()
    const headerQuery = searchQuery.trim().toLowerCase()

    return tasks.filter((task) => {
      const matchesStatus =
        statusFilter === 'all' ||
        (statusFilter === 'completed' && task.completed) ||
        (statusFilter === 'active' && !task.completed)

      const matchesPriority =
        priorityFilter === 'All' || task.priority === priorityFilter

      const matchesLocalSearch =
        !localQuery || task.title.toLowerCase().includes(localQuery)

      const matchesHeaderSearch =
        !headerQuery ||
        task.title.toLowerCase().includes(headerQuery) ||
        task.project.toLowerCase().includes(headerQuery)

      return (
        matchesStatus &&
        matchesPriority &&
        matchesLocalSearch &&
        matchesHeaderSearch
      )
    })
  }, [tasks, statusFilter, priorityFilter, titleSearch, searchQuery])

  const handleSaveTask = (taskData) => {
    if (editingTask) {
      onUpdateTask(taskData)
    } else {
      onCreateTask(taskData)
    }
  }

  const handleCloseModal = () => {
    setIsCreateModalOpen(false)
    setEditingTask(null)
  }

  const handleConfirmDelete = () => {
    if (taskToDelete) {
      onDeleteTask(taskToDelete.id)
      setTaskToDelete(null)
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            My Tasks
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Track deliverables, priorities, and completion across sprints.
            <span className="ml-2 font-medium text-slate-700">
              {activeCount} active · {completedCount} completed
            </span>
          </p>
        </div>

        <Button
          variant="primary"
          size="lg"
          icon={Plus}
          onClick={() => setIsCreateModalOpen(true)}
          className="self-start sm:self-auto"
        >
          New Task
        </Button>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative w-full lg:max-w-xs">
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={titleSearch}
            onChange={(e) => setTitleSearch(e.target.value)}
            placeholder="Search tasks by title..."
            aria-label="Search tasks by title"
            className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-3 text-sm text-slate-900 placeholder:text-slate-400 shadow-2xs focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between lg:justify-end">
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
      </div>

      <div className="overflow-hidden rounded-xl border border-slate-200/80 bg-white shadow-xs">
        {filteredTasks.length === 0 ? (
          <div className="p-10 text-center text-sm text-slate-500">
            No tasks match your current filters.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100">
            {filteredTasks.map((task) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={onToggleTask}
                onEdit={setEditingTask}
                onDelete={setTaskToDelete}
              />
            ))}
          </ul>
        )}
      </div>

      {(isCreateModalOpen || editingTask) && (
        <TaskModal
          key={editingTask ? editingTask.id : 'create'}
          initialTask={editingTask}
          projects={projects}
          onClose={handleCloseModal}
          onSave={handleSaveTask}
        />
      )}

      {taskToDelete && (
        <ConfirmDeleteModal
          title="Delete Task"
          message={`Are you sure you want to delete "${taskToDelete.title}"? This action cannot be undone.`}
          onCancel={() => setTaskToDelete(null)}
          onConfirm={handleConfirmDelete}
        />
      )}
    </div>
  )
}

export default Tasks
