import { useEffect, useState } from 'react'
import { LANGUAGE_TEXT } from '../../constants/language'

const DEFAULT_DIAGNOSIS =
  '- Nodulos esplenicos multiples.\n- Adrenomegalia bilateral con nodulo en glandula adrenal izquierda.\n- Linfadenomegalia gastrica.\n- Hernia inguinal.'
const DEFAULT_FINDINGS =
  'Higado: Parenquima homogeneo. Textura levemente granular. Contorno liso y regular, delineado por una fina capsula hiperecogenica. La porcion caudo ventral no sobrepasa el fundus gastrico.\n\nVesicula Biliar: Distension media por contenido anecoico, con un volumen de 6.61 cm3. Pared fina y lisa.\n\nBazo: De topografia habitual. Espesor de 11.05 mm, conservado, contornos regulares y margenes preservados.'

function buildCaseForm(report) {
  const caseData = report?.caseData || {}
  return {
    date: caseData.date || report?.date || '',
    animalName: caseData.animalName || report?.patient || '',
    species: caseData.species || report?.speciesKey || 'canine',
    studyType: caseData.studyType || report?.studyKey || 'ultrasound',
    age: caseData.age || '',
    unit: caseData.unit || 'years',
    breed: caseData.breed || '',
    gender: caseData.gender || 'male',
    referringProfessional: caseData.referringProfessional || '',
    professionalEmail: caseData.professionalEmail || '',
    guardian: caseData.guardian || (report?.tutor && report.tutor !== 'sn' ? report.tutor : ''),
    guardianEmail: caseData.guardianEmail || '',
  }
}

function InfoLine({ label, value }) {
  return (
    <div className="rounded-lg border border-slate-200 px-3 py-2.5">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-800">{value}</p>
    </div>
  )
}

function FieldInput({ label, value, onChange }) {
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

function FieldSelect({ label, value, onChange, options }) {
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

function ReportPage({
  language,
  onBackToViewer,
  onBackToDashboard,
  report,
  initialFiles = [],
  onSaveReportContent,
}) {
  const t = LANGUAGE_TEXT[language]
  const [editing, setEditing] = useState(false)
  const [editingFindings, setEditingFindings] = useState(false)
  const [editingCaseData, setEditingCaseData] = useState(false)
  const [files, setFiles] = useState(initialFiles || [])
  const [text, setText] = useState(report?.diagnosisText || DEFAULT_DIAGNOSIS)
  const [findingsText, setFindingsText] = useState(report?.findingsText || DEFAULT_FINDINGS)
  const [caseForm, setCaseForm] = useState(() => buildCaseForm(report))

  const caseData = report?.caseData || {}
  const patientName = report?.patient || 'Pony'
  const speciesLabel = report?.speciesKey ? t[report.speciesKey] : language === 'es' ? 'Felino' : 'Feline'
  const reportDate = report?.date || '13/11/2025'
  const tutorName = report?.tutor || 'sn'
  const cleanLabel = (label) => String(label || '').replace('*', '')
  const display = (value) => (value && String(value).trim() ? value : '-')
  const ageValue =
    caseData.age && caseData.unit
      ? `${caseData.age} ${caseData.unit === 'months' ? (language === 'es' ? 'meses' : 'months') : language === 'es' ? 'anios' : 'years'}`
      : display(caseData.age)
  const genderValue =
    caseData.gender === 'female'
      ? language === 'es'
        ? 'Hembra'
        : 'Female'
      : caseData.gender === 'male'
        ? language === 'es'
          ? 'Macho'
          : 'Male'
        : '-'
  const studyTypeValue =
    caseData.studyType === 'echocardiography'
      ? language === 'es'
        ? 'Ecocardiografia'
        : 'Echocardiography'
      : caseData.studyType === 'ultrasound'
        ? language === 'es'
          ? 'Ecografia abdominal'
          : 'Abdominal ultrasound'
        : '-'
  const speciesValue =
    caseData.species && t[caseData.species] ? t[caseData.species] : display(caseData.species)

  const speciesOptions =
    language === 'es'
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
  const unitOptions =
    language === 'es'
      ? [
          { value: 'years', label: 'Anio(s)' },
          { value: 'months', label: 'Mes(es)' },
        ]
      : [
          { value: 'years', label: 'Year(s)' },
          { value: 'months', label: 'Month(s)' },
        ]
  const genderOptions =
    language === 'es'
      ? [
          { value: 'male', label: 'Macho' },
          { value: 'female', label: 'Hembra' },
        ]
      : [
          { value: 'male', label: 'Male' },
          { value: 'female', label: 'Female' },
        ]

  useEffect(() => {
    setFiles(initialFiles || [])
  }, [initialFiles])

  useEffect(() => {
    setText(report?.diagnosisText || DEFAULT_DIAGNOSIS)
    setFindingsText(report?.findingsText || DEFAULT_FINDINGS)
    setCaseForm(buildCaseForm(report))
    setEditing(false)
    setEditingFindings(false)
    setEditingCaseData(false)
  }, [report?.id, report?.diagnosisText, report?.findingsText, report?.caseData])

  const onPickFiles = (event) => {
    const picked = Array.from(event.target.files || [])
    if (!picked.length) return
    const mapped = picked.map((file) => ({
      name: file.name,
      size: file.size,
      lastModified: file.lastModified,
      preview: URL.createObjectURL(file),
      isObjectUrl: true,
    }))
    setFiles((prev) => [...prev, ...mapped])
    event.target.value = ''
  }

  const removeFile = (fileName, lastModified) => {
    setFiles((prev) => {
      const removed = prev.find((file) => file.name === fileName && file.lastModified === lastModified)
      if (removed && removed.isObjectUrl && removed.preview) {
        URL.revokeObjectURL(removed.preview)
      }
      return prev.filter((file) => !(file.name === fileName && file.lastModified === lastModified))
    })
  }

  const handleDiagnosisAction = () => {
    if (editing) {
      onSaveReportContent?.({ diagnosisText: text })
      setEditing(false)
      return
    }
    setEditing(true)
  }

  const handleFindingsAction = () => {
    if (editingFindings) {
      onSaveReportContent?.({ findingsText })
      setEditingFindings(false)
      return
    }
    setEditingFindings(true)
  }

  const handleCaseDataAction = () => {
    if (editingCaseData) {
      onSaveReportContent?.({
        patient: caseForm.animalName?.trim() || report?.patient || '',
        speciesKey: caseForm.species || report?.speciesKey || 'canine',
        studyKey: caseForm.studyType || report?.studyKey || 'ultrasound',
        tutor: caseForm.guardian?.trim() || 'sn',
        caseData: { ...caseForm },
      })
      setEditingCaseData(false)
      return
    }
    setEditingCaseData(true)
  }

  const updateCaseField = (field, value) => {
    setCaseForm((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <main className="mx-auto w-full max-w-[1200px] px-4 py-6 md:px-6">
      <section className="rounded-2xl border border-slate-200 bg-white">
        <div className="flex flex-wrap items-start justify-between gap-4 border-b border-slate-200 px-6 py-4">
          <div>
            <button
              onClick={onBackToDashboard}
              className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
            >
              {t.backToReports}
            </button>
            <h1 className="mt-3 text-3xl font-extrabold text-slate-900">{patientName}</h1>
            <p className="text-sm text-slate-500">
              {speciesLabel} - {language === 'es' ? 'Comun Europeo' : 'European Shorthair'} | {reportDate}
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <button className="rounded-lg bg-black px-4 py-2.5 text-sm font-semibold text-white">
              {t.printPdf}
            </button>
            <button
              onClick={onBackToViewer}
              className="rounded-lg border border-slate-300 px-4 py-2.5 text-sm font-semibold text-slate-700"
            >
              {t.editCase}
            </button>
            <button className="rounded-lg border border-slate-300 px-3 py-2.5 text-sm font-semibold text-slate-700">
              {t.options}
            </button>
          </div>
        </div>

        <div className="space-y-6 px-6 py-5">
          <div className="grid gap-4 md:grid-cols-2">
            <InfoLine label={t.veterinarian} value="Francisco Pedrosa" />
            <InfoLine label={t.reportAge} value={language === 'es' ? '10 anios' : '10 years'} />
            <InfoLine label={t.ultrasoundType} value="Abdominal" />
            <InfoLine label={t.tableTutor} value={tutorName} />
          </div>

          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-900">
                {language === 'es' ? 'Datos del caso' : 'Case data'}
              </h3>
              <button
                onClick={handleCaseDataAction}
                className="h-10 rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white"
              >
                {editingCaseData ? t.saveCaseData : t.editCaseData}
              </button>
            </div>

            {editingCaseData ? (
              <div className="grid gap-3 md:grid-cols-2">
                <FieldInput
                  label={cleanLabel(t.date)}
                  value={caseForm.date}
                  onChange={(e) => updateCaseField('date', e.target.value)}
                />
                <FieldInput
                  label={cleanLabel(t.animalName)}
                  value={caseForm.animalName}
                  onChange={(e) => updateCaseField('animalName', e.target.value)}
                />
                <FieldSelect
                  label={cleanLabel(t.species)}
                  value={caseForm.species}
                  onChange={(e) => updateCaseField('species', e.target.value)}
                  options={speciesOptions}
                />
                <FieldSelect
                  label={cleanLabel(t.studyType)}
                  value={caseForm.studyType}
                  onChange={(e) => updateCaseField('studyType', e.target.value)}
                  options={studyTypeOptions}
                />
                <FieldInput
                  label={cleanLabel(t.age)}
                  value={caseForm.age}
                  onChange={(e) => updateCaseField('age', e.target.value)}
                />
                <FieldSelect
                  label={cleanLabel(t.unit)}
                  value={caseForm.unit}
                  onChange={(e) => updateCaseField('unit', e.target.value)}
                  options={unitOptions}
                />
                <FieldInput
                  label={cleanLabel(t.breed)}
                  value={caseForm.breed}
                  onChange={(e) => updateCaseField('breed', e.target.value)}
                />
                <FieldSelect
                  label={cleanLabel(t.gender)}
                  value={caseForm.gender}
                  onChange={(e) => updateCaseField('gender', e.target.value)}
                  options={genderOptions}
                />
                <FieldInput
                  label={cleanLabel(t.guardian)}
                  value={caseForm.guardian}
                  onChange={(e) => updateCaseField('guardian', e.target.value)}
                />
                <FieldInput
                  label={cleanLabel(t.guardianEmail)}
                  value={caseForm.guardianEmail}
                  onChange={(e) => updateCaseField('guardianEmail', e.target.value)}
                />
                <FieldInput
                  label={cleanLabel(t.referringProfessional)}
                  value={caseForm.referringProfessional}
                  onChange={(e) => updateCaseField('referringProfessional', e.target.value)}
                />
                <FieldInput
                  label={cleanLabel(t.professionalEmail)}
                  value={caseForm.professionalEmail}
                  onChange={(e) => updateCaseField('professionalEmail', e.target.value)}
                />
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                <InfoLine label={cleanLabel(t.date)} value={display(caseData.date)} />
                <InfoLine label={cleanLabel(t.animalName)} value={display(caseData.animalName)} />
                <InfoLine label={cleanLabel(t.species)} value={speciesValue} />
                <InfoLine label={cleanLabel(t.studyType)} value={studyTypeValue} />
                <InfoLine label={cleanLabel(t.age)} value={ageValue} />
                <InfoLine label={cleanLabel(t.gender)} value={genderValue} />
                <InfoLine label={cleanLabel(t.breed)} value={display(caseData.breed)} />
                <InfoLine label={cleanLabel(t.guardian)} value={display(caseData.guardian)} />
                <InfoLine
                  label={cleanLabel(t.referringProfessional)}
                  value={display(caseData.referringProfessional)}
                />
                <InfoLine label={cleanLabel(t.professionalEmail)} value={display(caseData.professionalEmail)} />
                <InfoLine label={cleanLabel(t.guardianEmail)} value={display(caseData.guardianEmail)} />
              </div>
            )}
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-5xl font-extrabold text-slate-900">{t.diagnosis}</h2>
              <button
                onClick={handleDiagnosisAction}
                className="h-10 rounded-lg bg-blue-600 px-3 py-2 text-xs font-semibold text-white"
              >
                {editing ? t.saveDiagnosis : t.editDiagnosis}
              </button>
            </div>
            <div className="mt-3 rounded-xl border border-blue-300 bg-blue-50 p-4">
              {editing ? (
                <textarea
                  rows={5}
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  className="w-full resize-none rounded-lg border border-blue-300 bg-white p-3 text-sm text-slate-800 outline-none"
                />
              ) : (
                <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">{text}</pre>
              )}
            </div>
          </section>

          <section>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h2 className="text-4xl font-extrabold text-slate-900">{t.findings}</h2>
              <button
                onClick={handleFindingsAction}
                className="h-10 rounded-lg bg-slate-700 px-3 py-2 text-xs font-semibold text-white"
              >
                {editingFindings ? t.saveFindings : t.editFindings}
              </button>
            </div>
            <div className="space-y-4 text-sm leading-7 text-slate-700">
              {editingFindings ? (
                <textarea
                  rows={8}
                  value={findingsText}
                  onChange={(e) => setFindingsText(e.target.value)}
                  className="w-full resize-none rounded-lg border border-slate-300 bg-white p-3 text-sm text-slate-800 outline-none"
                />
              ) : (
                <pre className="whitespace-pre-wrap font-sans text-sm leading-7 text-slate-700">{findingsText}</pre>
              )}
            </div>
          </section>

          <section className="rounded-xl border border-slate-200 bg-slate-50 p-4">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-lg font-bold text-slate-900">{t.attachedFiles}</h3>
              <label className="cursor-pointer rounded-lg border border-cyan-300 bg-cyan-50 px-3 py-2 text-sm font-semibold text-cyan-700 hover:bg-cyan-100">
                {t.addFiles}
                <input type="file" multiple className="hidden" onChange={onPickFiles} />
              </label>
            </div>

            {files.length === 0 ? (
              <p className="text-sm text-slate-500">{t.noFiles}</p>
            ) : (
              <ul className="space-y-2">
                {files.map((file) => (
                  <li
                    key={`${file.name}-${file.lastModified}`}
                    className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white px-3 py-2"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      {file.preview && (
                        <img src={file.preview} alt={file.name} className="h-10 w-14 rounded object-cover" />
                      )}
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-slate-800">{file.name}</p>
                        <p className="text-xs text-slate-500">
                          {Math.max(1, Math.round(file.size / 1024))} KB
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => removeFile(file.name, file.lastModified)}
                      className="rounded-md border border-rose-200 bg-rose-50 px-2 py-1 text-xs font-semibold text-rose-700 hover:bg-rose-100"
                    >
                      {t.remove}
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </div>
      </section>
    </main>
  )
}

export default ReportPage
