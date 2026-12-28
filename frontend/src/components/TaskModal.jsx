import { useState } from 'react'
import { X } from 'lucide-react'
import { TEAM_MEMBERS } from '../data/mockData'
import Button from './Button'

const PRIORITIES = ['High', 'Medium', 'Low']

function TaskModal({ initialTask, projects, onClose, onSave }) {
  const isEditing = Boolean(initialTask)

  const [title, setTitle] = useState(initialTask?.title ?? '')
  const [description, setDescription] = useState(initialTask?.description ?? '')
  const [project, setProject] = useState(
    initialTask?.project ?? projects[0]?.name ?? 'General',
  )
  const [priority, setPriority] = useState(initialTask?.priority ?? 'Medium')
  const [dueDate, setDueDate] = useState(initialTask?.dueDate ?? '')
  const [assigneeName, setAssigneeName] = useState(
    initialTask?.assignee?.name ?? TEAM_MEMBERS[0].name,
  )
  const [errors, setErrors] = useState({})

  const validate = () => {
    const nextErrors = {}
    if (!title.trim()) nextErrors.title = 'Task title is required.'
    if (!dueDate.trim()) nextErrors.dueDate = 'Due date is required.'
    if (!assigneeName) nextErrors.assignee = 'Please select an assignee.'
    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!validate()) return

    const assignee =
      TEAM_MEMBERS.find((member) => member.name === assigneeName) ??
      TEAM_MEMBERS[0]

    onSave({
      ...(initialTask ?? {}),
      title: title.trim(),
      description: description.trim(),
      project,
      priority,
      dueDate: dueDate.trim(),
      assignee,
    })
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="task-modal-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-slate-200 bg-white p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <h2
            id="task-modal-title"
            className="text-lg font-semibold text-slate-900"
          >
            {isEditing ? 'Edit Task' : 'Create New Task'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} noValidate className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="task-title"
              className="block text-sm font-medium text-slate-700"
            >
              Title <span className="text-rose-500">*</span>
            </label>
            <input
              id="task-title"
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value)
                if (errors.title) setErrors((prev) => ({ ...prev, title: '' }))
              }}
              placeholder="e.g., Prepare sprint demo slides"
              className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                errors.title
                  ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                  : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
              }`}
            />
            {errors.title && (
              <p className="mt-1 text-xs text-rose-600">{errors.title}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="task-description"
              className="block text-sm font-medium text-slate-700"
            >
              Description
            </label>
            <textarea
              id="task-description"
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add context, acceptance criteria, or notes..."
              className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="task-project"
                className="block text-sm font-medium text-slate-700"
              >
                Project
              </label>
              <select
                id="task-project"
                value={project}
                onChange={(e) => setProject(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {projects.map((proj) => (
                  <option key={proj.id} value={proj.name}>
                    {proj.name}
                  </option>
                ))}
                {projects.length === 0 && (
                  <option value="General">General</option>
                )}
              </select>
            </div>

            <div>
              <label
                htmlFor="task-priority"
                className="block text-sm font-medium text-slate-700"
              >
                Priority <span className="text-rose-500">*</span>
              </label>
              <select
                id="task-priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
              >
                {PRIORITIES.map((level) => (
                  <option key={level} value={level}>
                    {level}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="task-due-date"
                className="block text-sm font-medium text-slate-700"
              >
                Due Date <span className="text-rose-500">*</span>
              </label>
              <input
                id="task-due-date"
                type="text"
                value={dueDate}
                onChange={(e) => {
                  setDueDate(e.target.value)
                  if (errors.dueDate) {
                    setErrors((prev) => ({ ...prev, dueDate: '' }))
                  }
                }}
                placeholder="e.g., Jan 18 or Tomorrow"
                className={`mt-1.5 w-full rounded-lg border px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 ${
                  errors.dueDate
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              />
              {errors.dueDate && (
                <p className="mt-1 text-xs text-rose-600">{errors.dueDate}</p>
              )}
            </div>

            <div>
              <label
                htmlFor="task-assignee"
                className="block text-sm font-medium text-slate-700"
              >
                Assignee <span className="text-rose-500">*</span>
              </label>
              <select
                id="task-assignee"
                value={assigneeName}
                onChange={(e) => {
                  setAssigneeName(e.target.value)
                  if (errors.assignee) {
                    setErrors((prev) => ({ ...prev, assignee: '' }))
                  }
                }}
                className={`mt-1.5 w-full rounded-lg border bg-white px-3 py-2 text-sm text-slate-900 focus:outline-none focus:ring-2 ${
                  errors.assignee
                    ? 'border-rose-400 focus:border-rose-500 focus:ring-rose-500/20'
                    : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20'
                }`}
              >
                {TEAM_MEMBERS.map((member) => (
                  <option key={member.name} value={member.name}>
                    {member.name}
                  </option>
                ))}
              </select>
              {errors.assignee && (
                <p className="mt-1 text-xs text-rose-600">{errors.assignee}</p>
              )}
            </div>
          </div>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={onClose}>
              Cancel
            </Button>
            <Button type="submit" variant="primary">
              {isEditing ? 'Save Changes' : 'Create Task'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default TaskModal
