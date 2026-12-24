import { useMemo, useState } from 'react'
import { CheckCircle2, FolderKanban, ListTodo, Plus } from 'lucide-react'
import Header from './components/Header'
import NewProjectModal from './components/NewProjectModal'
import RecentProjects from './components/RecentProjects'
import RecentTasks from './components/RecentTasks'
import SectionPlaceholder from './components/SectionPlaceholder'
import Sidebar from './components/Sidebar'
import StatCard from './components/StatCard'
import {
  CURRENT_USER,
  INITIAL_PROJECTS,
  INITIAL_TASKS,
  NAV_ITEMS,
} from './data/mockData'

function App() {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [projects, setProjects] = useState(INITIAL_PROJECTS)
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [taskFilter, setTaskFilter] = useState('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false)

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

  const handleToggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleCreateProject = ({ name, category, dueDate }) => {
    const newProject = {
      id: `proj-${Date.now()}`,
      name,
      category,
      status: 'In Progress',
      progress: 0,
      tasksCompleted: 0,
      totalTasks: 5,
      dueDate,
      members: [{ initials: CURRENT_USER.initials, color: 'bg-indigo-600' }],
    }
    setProjects((prev) => [newProject, ...prev])
  }

  const activeNavItem = NAV_ITEMS.find((item) => item.id === activeNav)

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
    <div className="flex min-h-screen bg-slate-50 text-slate-900">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        isOpen={isMobileMenuOpen}
        onClose={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onOpenMenu={() => setIsMobileMenuOpen(true)}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          {activeNav === 'dashboard' ? (
            <div className="space-y-8">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                    Welcome back, {CURRENT_USER.name.split(' ')[0]}
                  </h1>
                  <p className="mt-1 text-sm text-slate-500">
                    Here is what is happening across your SprintSpace projects today.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsNewProjectOpen(true)}
                  className="inline-flex items-center justify-center gap-2 self-start rounded-lg bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 sm:self-auto cursor-pointer"
                >
                  <Plus className="h-4 w-4" aria-hidden="true" />
                  <span>New Project</span>
                </button>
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
                onViewAll={() => setActiveNav('projects')}
              />

              <RecentTasks
                tasks={filteredTasks}
                filter={taskFilter}
                onFilterChange={setTaskFilter}
                onToggleTask={handleToggleTask}
              />
            </div>
          ) : (
            <SectionPlaceholder
              title={activeNavItem?.label ?? 'Workspace'}
              onBackToDashboard={() => setActiveNav('dashboard')}
            />
          )}
        </main>
      </div>

      <NewProjectModal
        isOpen={isNewProjectOpen}
        onClose={() => setIsNewProjectOpen(false)}
        onCreate={handleCreateProject}
      />
    </div>
  )
}

export default App
