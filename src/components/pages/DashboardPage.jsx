import { LANGUAGE_TEXT } from '../../constants/language'

function MetricCard({ title, value }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white px-4 py-4 shadow-sm">
      <p className="text-sm text-slate-500">{title}</p>
      <p className="mt-1 text-4xl font-extrabold text-slate-900">{value}</p>
      <div className="mt-8 h-px bg-slate-200" />
      <div className="mt-2 flex justify-between text-[10px] text-slate-400">
        <span>Sem</span>
        <span>Sem</span>
        <span>Sem</span>
      </div>
    </div>
  )
}

function DashboardPage({
  language,
  onCreateReport,
  onOpenReport,
  onCopyReport,
  onDeleteReport,
  onDownloadReport,
  reports = [],
}) {
  const t = LANGUAGE_TEXT[language]
  const hasReports = reports.length > 0
  const totalReports = reports.length
  const totalPatients = new Set(reports.map((row) => row.patient)).size
  const activeReports = reports.filter((row) => row.statusKey === 'inProgress').length
  const createButtonLabel = hasReports ? t.createNewReport : t.dashboardPrimaryAction
  const showingResultsText =
    language === 'es'
      ? totalReports === 0
        ? 'Mostrando 0-0 de 0 informes'
        : `Mostrando 1-${totalReports} de ${totalReports} informes`
      : totalReports === 0
        ? 'Showing 0-0 of 0 reports'
        : `Showing 1-${totalReports} of ${totalReports} reports`
  const paginationText =
    totalReports === 0
      ? language === 'es'
        ? 'Sin paginas'
        : 'No pages'
      : language === 'es'
        ? 'Anterior 1 / 1 Siguiente'
        : 'Previous 1 / 1 Next'

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6">
      {!hasReports && (
        <section className="mb-5 rounded-2xl border border-cyan-100 bg-gradient-to-r from-cyan-50 to-sky-50 p-5 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xl font-bold text-slate-900">{t.dashboardGuideTitle}</p>
              <p className="mt-1 text-sm text-slate-600">{t.dashboardGuideDesc}</p>
              <p className="mt-2 text-xs font-semibold text-cyan-700">{t.dashboardGuideTime}</p>
            </div>
            <button
              onClick={onCreateReport}
              className="rounded-lg bg-black px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white"
            >
              {t.dashboardPrimaryAction}
            </button>
          </div>

          <div className="mt-4 grid gap-3 text-sm text-slate-700 md:grid-cols-3">
            <div className="rounded-xl border border-cyan-100 bg-white px-3 py-2">{t.dashboardGuideStep1}</div>
            <div className="rounded-xl border border-cyan-100 bg-white px-3 py-2">{t.dashboardGuideStep2}</div>
            <div className="rounded-xl border border-cyan-100 bg-white px-3 py-2">{t.dashboardGuideStep3}</div>
          </div>
        </section>
      )}

      <section className="grid gap-4 md:grid-cols-3">
        <MetricCard title={t.totalReports} value={String(totalReports)} />
        <MetricCard title={t.totalPatients} value={String(totalPatients)} />
        <MetricCard title={t.activeReports} value={String(activeReports)} />
      </section>

      <section className="mt-5 flex flex-col gap-3 md:flex-row">
        <div className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-400">
          {t.searchPatients}
        </div>
        <button
          onClick={onCreateReport}
          className="rounded-lg bg-black px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white"
        >
          {createButtonLabel}
        </button>
      </section>

      {hasReports ? (
        <section className="mt-5 overflow-hidden rounded-2xl border border-slate-200 bg-white">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[980px] text-sm">
              <thead className="bg-slate-50 text-left text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">{t.tablePatient}</th>
                  <th className="px-5 py-3">{t.tableTutor}</th>
                  <th className="px-5 py-3">{t.tableStudyType}</th>
                  <th className="px-5 py-3">{t.tableStatus}</th>
                  <th className="px-5 py-3">{t.tableDate}</th>
                  <th className="px-5 py-3">{t.tableActions}</th>
                </tr>
              </thead>
              <tbody>
                {reports.map((row) => (
                  <tr key={row.id} className="border-t border-slate-100 text-slate-700">
                    <td className="px-5 py-4">
                      <div className="font-semibold text-slate-900">{row.patient}</div>
                      <div className="text-xs text-slate-500">{t[row.speciesKey]}</div>
                    </td>
                    <td className="px-5 py-4">{row.tutor}</td>
                    <td className="px-5 py-4">{t[row.studyKey]}</td>
                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
                          row.statusKey === 'completed'
                            ? 'bg-emerald-100 text-emerald-700'
                            : 'bg-blue-100 text-blue-700'
                        }`}
                      >
                        {t[row.statusKey]}
                      </span>
                    </td>
                    <td className="px-5 py-4">{row.date}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2 text-xs font-semibold">
                        <button
                          onClick={() =>
                            row.actionKey === 'download'
                              ? onDownloadReport?.(row.id)
                              : onOpenReport?.(row.id)
                          }
                          className="rounded-md border border-cyan-200 bg-cyan-50 px-2.5 py-1.5 text-cyan-700 hover:bg-cyan-100"
                        >
                          {row.actionKey === 'download' ? t.download : t.actionOpen}
                        </button>
                        <button
                          onClick={() => onCopyReport?.(row.id)}
                          className="rounded-md border border-slate-200 bg-white px-2.5 py-1.5 text-slate-600 hover:bg-slate-50"
                        >
                          {t.actionCopy}
                        </button>
                        <button
                          onClick={() => onDeleteReport?.(row.id)}
                          className="rounded-md border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-rose-700 hover:bg-rose-100"
                        >
                          {t.actionDelete}
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        <section className="mt-5 rounded-2xl border border-dashed border-slate-300 bg-white px-5 py-12 text-center shadow-sm">
          <p className="text-xl font-bold text-slate-900">{t.dashboardEmptyTitle}</p>
          <p className="mx-auto mt-2 max-w-xl text-sm text-slate-500">{t.dashboardEmptyDesc}</p>
          <button
            onClick={onCreateReport}
            className="mt-6 rounded-lg bg-black px-5 py-2.5 text-sm font-semibold uppercase tracking-wide text-white"
          >
            {t.dashboardPrimaryAction}
          </button>
        </section>
      )}

      <div className="mt-4 flex items-center justify-between text-xs font-semibold text-slate-400">
        <p>{showingResultsText}</p>
        <p>{paginationText}</p>
      </div>
    </main>
  )
}

export default DashboardPage
