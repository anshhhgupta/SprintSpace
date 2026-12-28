import { useState } from 'react'
import Header from './components/Header'
import NewProjectModal from './components/NewProjectModal'
import SectionPlaceholder from './components/SectionPlaceholder'
import Sidebar from './components/Sidebar'
import {
  CURRENT_USER,
  INITIAL_PROJECTS,
  INITIAL_TASKS,
  NAV_ITEMS,
} from './data/mockData'
import Dashboard from './pages/Dashboard'
import Projects from './pages/Projects'
import Tasks from './pages/Tasks'

function App() {
  const [activeNav, setActiveNav] = useState('dashboard')
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [projects, setProjects] = useState(INITIAL_PROJECTS)
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [searchQuery, setSearchQuery] = useState('')
  const [isNewProjectOpen, setIsNewProjectOpen] = useState(false)

  const handleToggleTask = (taskId) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === taskId ? { ...task, completed: !task.completed } : task,
      ),
    )
  }

  const handleCreateTask = (newTask) => {
    const task = {
      ...newTask,
      id: `task-${Date.now()}`,
      completed: false,
    }
    setTasks((prev) => [task, ...prev])
  }

  const handleUpdateTask = (updatedTask) => {
    setTasks((prev) =>
      prev.map((task) => (task.id === updatedTask.id ? updatedTask : task)),
    )
  }

  const handleDeleteTask = (taskId) => {
    setTasks((prev) => prev.filter((task) => task.id !== taskId))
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

  const renderPage = () => {
    switch (activeNav) {
      case 'dashboard':
        return (
          <Dashboard
            userName={CURRENT_USER.name}
            projects={projects}
            tasks={tasks}
            searchQuery={searchQuery}
            onOpenNewProject={() => setIsNewProjectOpen(true)}
            onViewAllProjects={() => setActiveNav('projects')}
            onToggleTask={handleToggleTask}
          />
        )
      case 'projects':
        return (
          <Projects
            projects={projects}
            searchQuery={searchQuery}
            onOpenNewProject={() => setIsNewProjectOpen(true)}
          />
        )
      case 'tasks':
        return (
          <Tasks
            tasks={tasks}
            projects={projects}
            searchQuery={searchQuery}
            onToggleTask={handleToggleTask}
            onCreateTask={handleCreateTask}
            onUpdateTask={handleUpdateTask}
            onDeleteTask={handleDeleteTask}
          />
        )
      default:
        return (
          <SectionPlaceholder
            title={activeNavItem?.label ?? 'Workspace'}
            onBackToDashboard={() => setActiveNav('dashboard')}
          />
        )
    }
  }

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
          {renderPage()}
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
