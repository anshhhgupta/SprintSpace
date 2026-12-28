import { Check, Pencil, Trash2 } from 'lucide-react'

const PRIORITY_STYLES = {
  High: 'bg-rose-50 text-rose-700 ring-rose-600/20',
  Medium: 'bg-amber-50 text-amber-700 ring-amber-600/20',
  Low: 'bg-slate-100 text-slate-600 ring-slate-500/20',
}

function TaskItem({ task, onToggle, onEdit, onDelete }) {
  const priorityClass =
    PRIORITY_STYLES[task.priority] ?? 'bg-slate-100 text-slate-600 ring-slate-500/20'

  return (
    <li className="group flex flex-col gap-3 px-5 py-3.5 transition-colors hover:bg-slate-50/80 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
      <div className="flex min-w-0 items-start gap-3.5">
        <button
          type="button"
          onClick={() => onToggle(task.id)}
          aria-label={`Mark "${task.title}" as ${task.completed ? 'incomplete' : 'completed'}`}
          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-md border transition-colors cursor-pointer ${
            task.completed
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : 'border-slate-300 bg-white hover:border-indigo-500'
          }`}
        >
          {task.completed && <Check className="h-3.5 w-3.5" strokeWidth={2.5} />}
        </button>

        <div className="min-w-0">
          <p
            className={`truncate text-sm font-medium transition-colors ${
              task.completed
                ? 'text-slate-400 line-through'
                : 'text-slate-900'
            }`}
          >
            {task.title}
          </p>
          {task.description && (
            <p className="mt-0.5 truncate text-xs text-slate-500">
              {task.description}
            </p>
          )}
          <p className="mt-0.5 truncate text-xs text-slate-400">
            {task.project}
          </p>
        </div>
      </div>

      <div className="flex shrink-0 items-center justify-between gap-3 pl-8 sm:justify-end sm:pl-0">
        <div className="flex items-center gap-2.5 sm:gap-3">
          <span
            className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${priorityClass}`}
          >
            {task.priority}
          </span>
          <span className="text-xs text-slate-500 sm:w-20 sm:text-right">
            {task.dueDate}
          </span>
          <span
            title={task.assignee.name}
            className={`inline-flex h-7 w-7 items-center justify-center rounded-full text-[11px] font-semibold text-white ${task.assignee.color}`}
          >
            {task.assignee.initials}
          </span>
        </div>

        {(onEdit || onDelete) && (
          <div className="flex items-center gap-1 border-l border-slate-200 pl-2">
            {onEdit && (
              <button
                type="button"
                onClick={() => onEdit(task)}
                aria-label={`Edit "${task.title}"`}
                title="Edit task"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-indigo-50 hover:text-indigo-600 cursor-pointer"
              >
                <Pencil className="h-4 w-4" />
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                onClick={() => onDelete(task)}
                aria-label={`Delete "${task.title}"`}
                title="Delete task"
                className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600 cursor-pointer"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            )}
          </div>
        )}
      </div>
    </li>
  )
}

export default TaskItem
