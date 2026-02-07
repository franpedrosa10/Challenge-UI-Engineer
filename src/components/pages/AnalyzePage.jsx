import { useEffect, useRef, useState } from 'react'
import { LANGUAGE_TEXT } from '../../constants/language'

function FormInput({ label, value = '', onChange }) {
  return (
    <label className="text-xs font-semibold text-slate-500">
      {label}
      <input
        value={value}
        onChange={onChange}
        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-medium text-slate-700 outline-none ring-cyan-300 focus:ring"
      />
    </label>
  )
}

function FormSelect({ label, options, value, onChange }) {
  return (
    <label className="text-xs font-semibold text-slate-500">
      {label}
      <select
        value={value}
        onChange={onChange}
        className="mt-1.5 w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-medium text-slate-700 outline-none ring-cyan-300 focus:ring"
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </label>
  )
}

function AnalyzePage({
  language,
  formData,
  onFieldChange,
  images,
  onAddImages,
  onClearImages,
  onContinue,
  uploading,
}) {
  const t = LANGUAGE_TEXT[language]
  const [showOptional, setShowOptional] = useState(false)
  const fileInputRef = useRef(null)

  useEffect(() => {
    const hasOptionalValues = [
      formData.age,
      formData.breed,
      formData.referringProfessional,
      formData.professionalEmail,
      formData.guardian,
      formData.guardianEmail,
    ].some((value) => String(value || '').trim() !== '')
    if (hasOptionalValues) {
      setShowOptional(true)
    }
  }, [
    formData.age,
    formData.breed,
    formData.referringProfessional,
    formData.professionalEmail,
    formData.guardian,
    formData.guardianEmail,
  ])

  const unitOptions = language === 'es'
    ? [
        { value: 'years', label: 'Año(s)' },
        { value: 'months', label: 'Mes(es)' },
      ]
    : [
        { value: 'years', label: 'Year(s)' },
        { value: 'months', label: 'Month(s)' },
      ]
  const speciesOptions = language === 'es'
    ? [
        { value: 'canine', label: 'Canino' },
        { value: 'feline', label: 'Felino' },
        { value: 'equine', label: 'Equino' },
      ]
    : [
        { value: 'canine', label: 'Canine' },
        { value: 'feline', label: 'Feline' },
        { value: 'equine', label: 'Equine' },
      ]
  const genderOptions = language === 'es'
    ? [
        { value: 'male', label: 'Macho' },
        { value: 'female', label: 'Hembra' },
      ]
    : [
        { value: 'male', label: 'Male' },
        { value: 'female', label: 'Female' },
      ]
  const studyTypeOptions =
    language === 'es'
      ? [
          { value: 'ultrasound', label: 'Ecografia abdominal' },
          { value: 'echocardiography', label: 'Ecocardiografia' },
        ]
      : [
          { value: 'ultrasound', label: 'Abdominal ultrasound' },
          { value: 'echocardiography', label: 'Echocardiography' },
        ]

  const handlePick = () => {
    if (fileInputRef.current) {
      fileInputRef.current.click()
    }
  }

  const handleFilesSelected = (event) => {
    const files = Array.from(event.target.files || [])
    if (files.length > 0) {
      onAddImages(files)
    }
    event.target.value = ''
  }

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6">
      <div className="grid gap-6 xl:grid-cols-[1fr_1.1fr]">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h1 className="text-4xl font-extrabold text-slate-900">{t.analyzePatient}</h1>
          <p className="mt-2 text-sm text-slate-600">{t.analyzeLightDesc}</p>

          <div className="mt-5 rounded-xl border border-cyan-100 bg-cyan-50 p-4">
            <p className="text-sm font-semibold text-slate-900">{t.analyzeRequiredBlock}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <FormInput
                label={t.date}
                value={formData.date}
                onChange={(e) => onFieldChange('date', e.target.value)}
              />
              <FormInput
                label={t.animalName}
                value={formData.animalName}
                onChange={(e) => onFieldChange('animalName', e.target.value)}
              />
              <FormSelect
                label={t.species}
                options={speciesOptions}
                value={formData.species}
                onChange={(e) => onFieldChange('species', e.target.value)}
              />
              <FormSelect
                label={t.studyType}
                options={studyTypeOptions}
                value={formData.studyType}
                onChange={(e) => onFieldChange('studyType', e.target.value)}
              />
            </div>
          </div>

          <div className="mt-4 rounded-xl border border-slate-200 bg-white p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-slate-900">{t.analyzeOptionalBlock}</p>
                <p className="text-xs text-slate-500">{t.analyzeOptionalBlockDesc}</p>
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
              <div className="mt-3 grid gap-3 border-t border-slate-100 pt-3 sm:grid-cols-2">
                <FormInput
                  label={t.age}
                  value={formData.age}
                  onChange={(e) => onFieldChange('age', e.target.value)}
                />
                <FormSelect
                  label={t.unit}
                  options={unitOptions}
                  value={formData.unit}
                  onChange={(e) => onFieldChange('unit', e.target.value)}
                />
                <FormInput
                  label={t.breed}
                  value={formData.breed}
                  onChange={(e) => onFieldChange('breed', e.target.value)}
                />
                <FormSelect
                  label={t.gender}
                  options={genderOptions}
                  value={formData.gender}
                  onChange={(e) => onFieldChange('gender', e.target.value)}
                />
                <FormInput
                  label={t.referringProfessional}
                  value={formData.referringProfessional}
                  onChange={(e) => onFieldChange('referringProfessional', e.target.value)}
                />
                <FormInput
                  label={t.professionalEmail}
                  value={formData.professionalEmail}
                  onChange={(e) => onFieldChange('professionalEmail', e.target.value)}
                />
                <FormInput
                  label={t.guardian}
                  value={formData.guardian}
                  onChange={(e) => onFieldChange('guardian', e.target.value)}
                />
                <FormInput
                  label={t.guardianEmail}
                  value={formData.guardianEmail}
                  onChange={(e) => onFieldChange('guardianEmail', e.target.value)}
                />
              </div>
            )}
          </div>

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            multiple
            className="hidden"
            onChange={handleFilesSelected}
          />
          <button
            onClick={handlePick}
            className="mt-5 w-full rounded-lg bg-black px-4 py-3 text-sm font-semibold text-white hover:bg-slate-800"
          >
            {t.addImages}
          </button>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <button
              onClick={onClearImages}
              className="rounded-lg border border-rose-200 bg-rose-50 px-4 py-3 text-sm font-semibold text-rose-700 hover:bg-rose-100"
            >
              {t.clear}
            </button>
            <button
              onClick={onContinue}
              disabled={uploading}
              className="rounded-lg bg-emerald-600 px-4 py-3 text-sm font-semibold text-white hover:bg-emerald-700 disabled:cursor-not-allowed disabled:bg-emerald-300"
            >
              {uploading ? t.processing : t.continue}
            </button>
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-800">
              {t.images} ({images.length})
            </h2>
            <span className="rounded-full bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-500">
              {t.analyzeLightTitle}
            </span>
          </div>

          {images.length === 0 ? (
            <div className="mt-4 h-[420px] rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center text-sm text-slate-400">
              {t.uploadToStart}
            </div>
          ) : (
            <div className="mt-4 grid max-h-[420px] grid-cols-2 gap-3 overflow-auto rounded-xl border border-slate-200 bg-slate-50 p-3 sm:grid-cols-3">
              {images.map((img, idx) => (
                <div key={`${img.name}-${idx}`} className="overflow-hidden rounded-lg border border-slate-200 bg-white">
                  <img src={img.preview} alt={img.name} className="h-24 w-full object-cover" />
                  <p className="truncate px-2 py-1 text-[11px] font-medium text-slate-600">{img.name}</p>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default AnalyzePage
