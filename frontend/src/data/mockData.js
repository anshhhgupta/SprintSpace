export const NAV_ITEMS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { id: 'projects', label: 'My Projects', icon: 'FolderKanban' },
  { id: 'tasks', label: 'My Tasks', icon: 'CheckSquare' },
  { id: 'calendar', label: 'Calendar', icon: 'Calendar' },
  { id: 'team', label: 'Team', icon: 'Users' },
  { id: 'settings', label: 'Settings', icon: 'Settings' },
]

export const CURRENT_USER = {
  name: 'Alex Morgan',
  role: 'Product Lead',
  initials: 'AM',
}

export const TEAM_MEMBERS = [
  { name: 'Alex Morgan', initials: 'AM', color: 'bg-indigo-600' },
  { name: 'Jordan Diaz', initials: 'JD', color: 'bg-sky-600' },
  { name: 'Kira Lin', initials: 'KL', color: 'bg-amber-600' },
  { name: 'Nadia Patel', initials: 'NP', color: 'bg-rose-600' },
  { name: 'Samira Rao', initials: 'SR', color: 'bg-emerald-600' },
]

export const INITIAL_PROJECTS = [
  {
    id: 'proj-1',
    name: 'Customer Onboarding Flow',
    category: 'Product',
    status: 'On Track',
    progress: 78,
    tasksCompleted: 14,
    totalTasks: 18,
    dueDate: 'Jan 12',
    members: [
      { initials: 'AM', color: 'bg-indigo-600' },
      { initials: 'SR', color: 'bg-emerald-600' },
      { initials: 'KL', color: 'bg-amber-600' },
    ],
  },
  {
    id: 'proj-2',
    name: 'Billing & Subscription v2',
    category: 'Platform',
    status: 'In Progress',
    progress: 54,
    tasksCompleted: 7,
    totalTasks: 13,
    dueDate: 'Jan 24',
    members: [
      { initials: 'JD', color: 'bg-sky-600' },
      { initials: 'AM', color: 'bg-indigo-600' },
    ],
  },
  {
    id: 'proj-3',
    name: 'Mobile Workspace Redesign',
    category: 'Design',
    status: 'At Risk',
    progress: 35,
    tasksCompleted: 5,
    totalTasks: 14,
    dueDate: 'Feb 03',
    members: [
      { initials: 'KL', color: 'bg-amber-600' },
      { initials: 'NP', color: 'bg-rose-600' },
      { initials: 'SR', color: 'bg-emerald-600' },
    ],
  },
  {
    id: 'proj-4',
    name: 'API Gateway Hardening',
    category: 'Infrastructure',
    status: 'Completed',
    progress: 100,
    tasksCompleted: 11,
    totalTasks: 11,
    dueDate: 'Dec 20',
    members: [
      { initials: 'JD', color: 'bg-sky-600' },
      { initials: 'NP', color: 'bg-rose-600' },
    ],
  },
]

export const INITIAL_TASKS = [
  {
    id: 'task-1',
    title: 'Finalize interactive checklist for step-2 onboarding',
    description:
      'Add completion states and progress indicator to the second step of the workspace setup wizard.',
    project: 'Customer Onboarding Flow',
    priority: 'High',
    completed: false,
    dueDate: 'Today',
    assignee: TEAM_MEMBERS[0],
  },
  {
    id: 'task-2',
    title: 'Audit webhook retry policies for failed invoices',
    description:
      'Verify exponential backoff intervals and ensure dead-letter alerts trigger after 5 failed attempts.',
    project: 'Billing & Subscription v2',
    priority: 'High',
    completed: false,
    dueDate: 'Tomorrow',
    assignee: TEAM_MEMBERS[1],
  },
  {
    id: 'task-3',
    title: 'Review responsive breakpoint tokens for tablet drawer',
    description:
      'Validate spacing and tap targets across 768px and 1024px viewports in the redesigned navigation.',
    project: 'Mobile Workspace Redesign',
    priority: 'Medium',
    completed: true,
    dueDate: 'Dec 22',
    assignee: TEAM_MEMBERS[2],
  },
  {
    id: 'task-4',
    title: 'Publish rate-limiter telemetry dashboard to ops',
    description:
      'Share latency and throttling panels with the platform engineering channel before rollout.',
    project: 'API Gateway Hardening',
    priority: 'Low',
    completed: true,
    dueDate: 'Dec 20',
    assignee: TEAM_MEMBERS[3],
  },
  {
    id: 'task-5',
    title: 'Update empty-state copy for workspace invitations',
    description:
      'Clarify role permissions and next steps when a team has no pending invitations.',
    project: 'Customer Onboarding Flow',
    priority: 'Medium',
    completed: false,
    dueDate: 'Dec 28',
    assignee: TEAM_MEMBERS[4],
  },
  {
    id: 'task-6',
    title: 'Configure proration preview endpoint mockups',
    description:
      'Document sample JSON payloads for mid-cycle plan upgrades and seat adjustments.',
    project: 'Billing & Subscription v2',
    priority: 'Low',
    completed: true,
    dueDate: 'Dec 19',
    assignee: TEAM_MEMBERS[0],
  },
]
