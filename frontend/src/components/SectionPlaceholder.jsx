import Button from './Button'

function SectionPlaceholder({ title, onBackToDashboard }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-2xs">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
        This workspace view is scheduled for an upcoming sprint. Return to the
        main dashboard to manage your active projects and tasks.
      </p>
      <Button
        variant="primary"
        onClick={onBackToDashboard}
        className="mt-5"
      >
        Back to Dashboard
      </Button>
    </div>
  )
}

export default SectionPlaceholder
