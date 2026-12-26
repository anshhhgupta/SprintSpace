import { useMemo, useState } from 'react'
import { CheckCircle2, FolderKanban, ListTodo, Plus } from 'lucide-react'
import Button from '../components/Button'
import RecentProjects from '../components/RecentProjects'
import RecentTasks from '../components/RecentTasks'
import StatCard from '../components/StatCard'

function Dashboard({
  userName,
  projects,
  tasks,
  searchQuery,
  onOpenNewProject,
  onViewAllProjects,
  onToggleTask,
}) {
  const [taskFilter, setTaskFilter] = useState('all')

  const totalProjects = projects.length
  const totalTasks = tasks.length
  const completedTasks = useMemo(
    () => tasks.filter((task) => task.completed).length,
    [tasks],
  )
  const completionRate =
    totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0

  const filteredProjects = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    if (!query) return projects
    return projects.filter(
      (project) =>
        project.name.toLowerCase().includes(query) ||
        project.category.toLowerCase().includes(query),
    )
  }, [projects, searchQuery])

  const filteredTasks = useMemo(() => {
    const query = searchQuery.trim().toLowerCase()
    return tasks.filter((task) => {
      const matchesFilter =
        taskFilter === 'all' ||
        (taskFilter === 'completed' && task.completed) ||
        (taskFilter === 'active' && !task.completed)

      const matchesSearch =
        !query ||
        task.title.toLowerCase().includes(query) ||
        task.project.toLowerCase().includes(query)

      return matchesFilter && matchesSearch
    })
  }, [tasks, taskFilter, searchQuery])

  const stats = [
    {
      id: 'total-projects',
      label: 'Total Projects',
      value: totalProjects,
      trend: 'Across 4 active teams',
      icon: FolderKanban,
      accentClass: 'bg-indigo-50 text-indigo-600',
    },
    {
      id: 'total-tasks',
      label: 'Total Tasks',
      value: totalTasks,
      trend: `${totalTasks - completedTasks} remaining in current sprint`,
      icon: ListTodo,
      accentClass: 'bg-sky-50 text-sky-600',
    },
    {
      id: 'completed-tasks',
      label: 'Completed Tasks',
      value: completedTasks,
      trend: `${completionRate}% sprint completion rate`,
      icon: CheckCircle2,
      accentClass: 'bg-emerald-50 text-emerald-600',
    },
  ]

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {userName.split(' ')[0]}
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Here is what is happening across your SprintSpace projects today.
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

      <section
        aria-label="Key statistics"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
      >
        {stats.map((stat) => (
          <StatCard
            key={stat.id}
            label={stat.label}
            value={stat.value}
            trend={stat.trend}
            icon={stat.icon}
            accentClass={stat.accentClass}
          />
        ))}
      </section>

      <RecentProjects
        projects={filteredProjects}
        onViewAll={onViewAllProjects}
      />

      <RecentTasks
        tasks={filteredTasks}
        filter={taskFilter}
        onFilterChange={setTaskFilter}
        onToggleTask={onToggleTask}
      />
    </div>
  )
}

export default Dashboard
