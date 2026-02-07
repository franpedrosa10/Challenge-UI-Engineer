import BrandMark from '../common/BrandMark'
import { LANGUAGE_TEXT } from '../../constants/language'

function LoginPage({ language, onLanguageChange, onGoogleContinue, onContinue }) {
  const t = LANGUAGE_TEXT[language]

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f6f7f8] px-4 py-12">
      <section className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-8 shadow-lg">
        <div className="mb-3 flex justify-end">
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-700"
          >
            <option value="es">ES</option>
            <option value="en">EN</option>
          </select>
        </div>

        <div className="mb-6 flex justify-center">
          <BrandMark />
        </div>

        <h1 className="text-center text-[42px] font-extrabold leading-tight text-slate-900">
          {t.loginTitle}
        </h1>

        <button
          onClick={onGoogleContinue}
          className="mt-7 flex w-full items-center justify-center rounded-lg border border-slate-300 px-4 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50"
        >
          {t.google}
        </button>

        <div className="my-6 flex items-center gap-3 text-xs font-semibold text-slate-400">
          <span className="h-px flex-1 bg-slate-200" />
          {t.or}
          <span className="h-px flex-1 bg-slate-200" />
        </div>

        <label className="mb-2 block text-sm font-semibold text-slate-700">{t.loginEmail}</label>
        <input
          placeholder={t.loginEmail}
          className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none ring-cyan-300 focus:ring"
        />

        <button
          onClick={onContinue}
          className="mt-4 w-full rounded-lg bg-cyan-500 px-4 py-3 text-sm font-semibold text-white hover:bg-cyan-600"
        >
          {t.continue}
        </button>

        <p className="mt-7 text-center text-sm text-slate-500">
          {t.noAccount} <span className="font-semibold text-cyan-600">{t.register}</span>
        </p>
      </section>
    </main>
  )
}

export default LoginPage
