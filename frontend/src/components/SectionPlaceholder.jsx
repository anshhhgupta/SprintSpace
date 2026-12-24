function SectionPlaceholder({ title, onBackToDashboard }) {
  return (
    <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-2xs">
      <h2 className="text-xl font-semibold text-slate-900">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm text-slate-500">
        This workspace view is scheduled for an upcoming sprint. Return to the
        main dashboard to manage your active projects and tasks.
      </p>
      <button
        type="button"
        onClick={onBackToDashboard}
        className="mt-5 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-indigo-700 cursor-pointer"
      >
        Back to Dashboard
      </button>
    </div>
  )
}

export default SectionPlaceholder
