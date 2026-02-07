import { useMemo, useState } from 'react'
import BrandMark from '../common/BrandMark'
import { LANGUAGE_TEXT } from '../../constants/language'

function FieldControl({ field, language }) {
  return (
    <div>
      <label className="text-sm font-semibold text-slate-700">
        {field.label}
        {field.required && <span className="ml-1 text-red-500">*</span>}
      </label>
      {field.type === 'select' ? (
        <select className="mt-1.5 w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-800 outline-none ring-cyan-300 focus:ring">
          {(field.options || []).map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      ) : (
        <input
          type="text"
          defaultValue={field.value}
          placeholder={field.placeholder}
          className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-medium text-slate-800 outline-none ring-cyan-300 focus:ring"
        />
      )}
      {field.helperKey && (
        <p className="mt-1 text-xs text-slate-400">{LANGUAGE_TEXT[language][field.helperKey]}</p>
      )}
    </div>
  )
}

function OnboardingLayout({
  language,
  onLanguageChange,
  step,
  total,
  title,
  subtitle,
  fields,
  onContinue,
  imageTone = 'light',
}) {
  const t = LANGUAGE_TEXT[language]
  const [showOptional, setShowOptional] = useState(false)
  const progress = useMemo(() => Math.round((step / total) * 100), [step, total])
  const requiredFields = useMemo(() => fields.filter((field) => field.required), [fields])
  const optionalFields = useMemo(() => fields.filter((field) => !field.required), [fields])

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f7f8fa] px-4 py-8">
      <section className="w-full max-w-[980px] rounded-3xl border border-slate-200 bg-white p-6 shadow-sm md:p-10">
        <div className="mb-5 flex items-start justify-between gap-3">
          <BrandMark />
          <div className="flex items-center gap-2">
            <select
              value={language}
              onChange={(e) => onLanguageChange(e.target.value)}
              className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-700"
            >
              <option value="es">ES</option>
              <option value="en">EN</option>
            </select>
            <div className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500">
              {t.stepOf} {step} / {total}
            </div>
          </div>
        </div>

        <section className="mb-6 rounded-2xl border border-cyan-100 bg-cyan-50 p-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-slate-900">{t.onboardingProgressTitle}</p>
              <p className="text-sm text-slate-600">{t.onboardingProgressDesc}</p>
            </div>
            <span className="rounded-full border border-cyan-200 bg-white px-3 py-1 text-xs font-semibold text-cyan-700">
              {t.onboardingEstimatedTime}
            </span>
          </div>
          <div className="mt-3 h-2 overflow-hidden rounded-full bg-cyan-100">
            <div className="h-full rounded-full bg-cyan-500" style={{ width: `${progress}%` }} />
          </div>
        </section>

        <h1 className="text-center text-4xl font-extrabold text-slate-900">{title}</h1>
        <p className="mx-auto mt-3 max-w-xl text-center text-lg text-slate-600">{subtitle}</p>

        <div className="mt-8 grid items-start gap-8 md:grid-cols-[290px_1fr]">
          <div
            className={`relative h-[330px] overflow-hidden rounded-3xl border border-slate-200 ${
              imageTone === 'dark' ? 'bg-slate-900' : 'bg-slate-100'
            }`}
          >
            <div
              className={`absolute inset-0 ${
                imageTone === 'dark'
                  ? 'bg-gradient-to-b from-slate-800 to-slate-900'
                  : 'bg-gradient-to-b from-slate-50 to-slate-200'
              }`}
            />
            <div className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/65" />
            <div className="absolute bottom-4 left-0 right-0 text-center text-xs font-semibold uppercase tracking-[0.18em] text-slate-500">
              {t.referenceImage}
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4">
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.requiredNow}</p>
              <div className="mt-3 space-y-4">
                {requiredFields.map((field) => (
                  <FieldControl key={field.label} field={field} language={language} />
                ))}
              </div>
            </div>

            {optionalFields.length > 0 && (
              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{t.optionalDetails}</p>
                    <p className="text-xs text-slate-500">{t.optionalDetailsDesc}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowOptional((prev) => !prev)}
                    className="rounded-md border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    {showOptional ? t.hideOptional : t.showOptional}
                  </button>
                </div>
                {showOptional && (
                  <div className="mt-3 space-y-4 border-t border-slate-100 pt-3">
                    {optionalFields.map((field) => (
                      <FieldControl key={field.label} field={field} language={language} />
                    ))}
                  </div>
                )}
              </div>
            )}

            <button
              onClick={onContinue}
              className="mt-2 w-full rounded-lg bg-cyan-500 px-4 py-3 text-sm font-semibold text-white hover:bg-cyan-600"
            >
              {t.continue}
            </button>

            <div className="rounded-xl border border-cyan-100 bg-cyan-50 p-4">
              <p className="text-sm font-semibold text-slate-900">{t.whyNeedInfo}</p>
              <ul className="mt-2 space-y-1 text-sm text-slate-600">
                {t.whyNeedInfoList.map((item) => (
                  <li key={item}>- {item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}

export default OnboardingLayout
