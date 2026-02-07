import { LANGUAGE_TEXT } from '../../constants/language'

function InfoField({ label, value }) {
  return (
    <div className="mb-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  )
}

function SettingsPage({ language, onLanguageChange }) {
  const t = LANGUAGE_TEXT[language]

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-7 md:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-6 py-5">
          <h1 className="text-4xl font-extrabold text-slate-900">{t.settingsTitle}</h1>
          <p className="mt-2 text-sm text-slate-500">{t.settingsSubtitle}</p>
        </div>

        <div className="space-y-6 p-6">
          <article className="overflow-hidden rounded-xl border border-slate-200">
            <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
              <p className="font-semibold text-slate-800">{t.profileSummary}</p>
              <p className="text-sm text-slate-500">{t.profileSummaryDesc}</p>
            </div>
            <div className="space-y-6 p-4">
              <div className="flex flex-wrap items-center gap-4">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-violet-700 text-4xl font-semibold text-white">
                  F
                </div>
                <div>
                  <p className="text-3xl font-bold text-slate-900">{t.userName}</p>
                  <p className="text-sm text-slate-500">{t.memberSince} 20/11/2025</p>
                  <p className="mt-2 inline-flex rounded-md bg-blue-100 px-2 py-1 text-sm font-semibold text-blue-700">
                    PEDROSA CENTRO VETERINARIO
                  </p>
                </div>
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <div>
                  <p className="mb-3 text-lg font-semibold text-slate-900">{t.contactInfo}</p>
                  <InfoField label={t.email} value="francisco.pedrosa.vet@gmail.com" />
                  <InfoField label={t.phone} value="+54 11 5555 7788" />
                </div>
                <div>
                  <p className="mb-3 text-lg font-semibold text-slate-900">{t.professionalInfo}</p>
                  <InfoField label={t.displayName} value="Dr. Francisco Pedrosa" />
                  <InfoField label={t.license} value="MP 55678" />
                </div>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl border border-slate-200">
            <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
              <p className="font-semibold text-slate-800">{t.digitalSign}</p>
              <p className="text-sm text-slate-500">{t.digitalSignDesc}</p>
            </div>
            <div className="p-4">
              <div className="rounded-xl border-2 border-dashed border-slate-300 p-10 text-center text-sm text-slate-500">
                {t.noSign}
                <p className="mt-1 text-xs">{t.noSignDesc}</p>
              </div>
            </div>
          </article>

          <article className="overflow-hidden rounded-xl border border-slate-200">
            <div className="border-b border-slate-200 bg-gradient-to-r from-slate-50 to-cyan-50 px-4 py-3">
              <p className="font-semibold text-slate-800">{t.languagePrefs}</p>
              <p className="text-sm text-slate-500">{t.languagePrefsDesc}</p>
            </div>
            <div className="p-5">
              <label className="mb-2 block text-sm font-semibold text-slate-700">{t.language}</label>
              <select
                value={language}
                onChange={(e) => onLanguageChange(e.target.value)}
                className="mt-2 w-full max-w-md rounded-xl border border-cyan-300 bg-cyan-50/40 px-3 py-3 text-sm font-semibold text-slate-800 outline-none ring-cyan-300 transition focus:ring"
              >
                <option value="es">Español</option>
                <option value="en">English</option>
              </select>
            </div>
          </article>
        </div>
      </section>
    </main>
  )
}

export default SettingsPage
