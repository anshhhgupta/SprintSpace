# SprintSpace

SprintSpace is a project and task management platform designed to help teams plan sprints, organize tasks, and track progress.

## Project Structure

```text
SprintSpace/
├── frontend/          # React + Vite frontend application (JavaScript + Tailwind CSS)
├── backend/           # Backend service (to be implemented)
├── docs/              # Project documentation
├── .gitignore         # Git ignore rules
└── README.md          # Project overview and setup instructions
```

## Technology Stack

### Frontend
- **React** — UI library
- **Vite** — Build tool and local development server
- **JavaScript (ES Modules)** — Application language
- **Tailwind CSS** — Utility-first CSS framework (via `@tailwindcss/vite`)

### Backend
- *Planned for a future phase.*

## Getting Started

### Prerequisites
- **Node.js** (v18+ recommended; verified on v22.x)
- **npm** (included with Node.js)

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the local development server:
   ```bash
   npm run dev
   ```
   The application will be available at the local URL printed by Vite (typically `http://localhost:5173`).

4. Build for production:
   ```bash
   npm run build
   ```

5. Preview the production build locally:
   ```bash
   npm run preview
   ```
