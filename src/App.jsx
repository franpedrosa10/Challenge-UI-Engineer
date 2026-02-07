import { useEffect, useMemo, useState } from 'react'
import Header from './components/layout/Header'
import LoginPage from './components/pages/LoginPage'
import OnboardingLayout from './components/pages/OnboardingLayout'
import DashboardPage from './components/pages/DashboardPage'
import SettingsPage from './components/pages/SettingsPage'
import AnalyzePage from './components/pages/AnalyzePage'
import ViewerPage from './components/pages/ViewerPage'
import ReportPage from './components/pages/ReportPage'
import UploadOverlay from './components/feedback/UploadOverlay'
import { LANGUAGE_TEXT } from './constants/language'
import { TABLE_ROWS } from './constants/mockData'

function buildDefaultAnalyzeForm(seed = {}) {
  return {
    date: seed.date || '10/15/2025',
    animalName: seed.patient || '',
    species: seed.speciesKey || 'canine',
    studyType: seed.studyKey || 'ultrasound',
    age: seed.caseData?.age || '',
    unit: seed.caseData?.unit || 'years',
    breed: seed.caseData?.breed || '',
    gender: seed.caseData?.gender || 'male',
    referringProfessional: seed.caseData?.referringProfessional || '',
    professionalEmail: seed.caseData?.professionalEmail || '',
    guardian: seed.caseData?.guardian || (seed.tutor && seed.tutor !== 'sn' ? seed.tutor : ''),
    guardianEmail: seed.caseData?.guardianEmail || '',
  }
}

function App() {
  const [screen, setScreen] = useState('login')
  const [language, setLanguage] = useState(() => {
    if (typeof window === 'undefined') return 'es'
    const saved = window.localStorage.getItem('diagnovet_language')
    return saved === 'en' || saved === 'es' ? saved : 'es'
  })
  const [uploading, setUploading] = useState(false)
  const [uploadProgress, setUploadProgress] = useState(0)
  const [toast, setToast] = useState('')
  const [analyzeImages, setAnalyzeImages] = useState([])
  const [analyzeForm, setAnalyzeForm] = useState(() => buildDefaultAnalyzeForm())
  const [reports, setReports] = useState([])
  const [activeReportId, setActiveReportId] = useState(null)

  const totalImages = analyzeImages.length || 21
  const t = LANGUAGE_TEXT[language]

  const uploadedCount = useMemo(() => {
    const value = Math.round((uploadProgress / 100) * totalImages)
    return Math.max(0, Math.min(totalImages, value))
  }, [uploadProgress, totalImages])

  const addAnalyzeImages = (files) => {
    const mapped = files.map((file) => ({
      name: file.name,
      size: file.size,
      lastModified: file.lastModified,
      preview: URL.createObjectURL(file),
      isObjectUrl: true,
    }))
    setAnalyzeImages((prev) => [...prev, ...mapped])
    setUploading(true)
  }

  const clearAnalyzeImages = () => {
    analyzeImages.forEach((img) => {
      if (img.preview) URL.revokeObjectURL(img.preview)
    })
    setAnalyzeImages([])
    setUploading(false)
    setUploadProgress(0)
  }

  useEffect(() => {
    if (!uploading) return undefined

    setUploadProgress(0)
    let progress = 0

    const id = window.setInterval(() => {
      progress += Math.random() * 9 + 6

      if (progress >= 100) {
        progress = 100
        setUploadProgress(progress)
        window.clearInterval(id)
        window.setTimeout(() => {
          setUploading(false)
          setToast(LANGUAGE_TEXT[language].imagesUploaded)
        }, 500)
        return
      }

      setUploadProgress(progress)
    }, 320)

    return () => window.clearInterval(id)
  }, [uploading, language])

  useEffect(() => {
    if (!toast) return undefined
    const id = window.setTimeout(() => setToast(''), 1800)
    return () => window.clearTimeout(id)
  }, [toast])

  useEffect(() => {
    if (typeof window === 'undefined') return
    window.localStorage.setItem('diagnovet_language', language)
  }, [language])

  const showHeader = ['dashboard', 'settings', 'analyze', 'viewer', 'report'].includes(screen)

  const resetCurrentCase = () => {
    analyzeImages.forEach((img) => {
      if (img.preview && img.isObjectUrl) {
        URL.revokeObjectURL(img.preview)
      }
    })
    setAnalyzeImages([])
    setUploading(false)
    setUploadProgress(0)
  }

  const buildNewReport = () => {
    const locale = language === 'es' ? 'es-AR' : 'en-US'
    const formattedDate = new Intl.DateTimeFormat(locale, {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    }).format(new Date())

    return {
      id: Date.now(),
      patient: analyzeForm.animalName?.trim() || (language === 'es' ? 'Nuevo paciente' : 'New patient'),
      speciesKey: analyzeForm.species || 'canine',
      tutor: analyzeForm.guardian?.trim() || 'sn',
      studyKey: analyzeForm.studyType || 'ultrasound',
      statusKey: 'completed',
      date: formattedDate,
      actionKey: 'download',
      caseData: { ...analyzeForm },
    }
  }

  const openReportFromDashboard = (reportId) => {
    const selected = reports.find((item) => item.id === reportId)
    if (selected) {
      setAnalyzeForm(buildDefaultAnalyzeForm(selected))
    }
    setActiveReportId(reportId)
    setScreen('report')
    setToast(t.reportOpened)
  }

  const copyReportFromDashboard = (reportId) => {
    setReports((prev) => {
      const source = prev.find((item) => item.id === reportId)
      if (!source) return prev

      const locale = language === 'es' ? 'es-AR' : 'en-US'
      const copied = {
        ...source,
        id: Date.now(),
        date: new Intl.DateTimeFormat(locale, {
          day: '2-digit',
          month: 'long',
          year: 'numeric',
        }).format(new Date()),
        statusKey: 'inProgress',
        actionKey: 'continue',
      }
      return [copied, ...prev]
    })
    setToast(t.reportCopied)
  }

  const deleteReportFromDashboard = (reportId) => {
    setReports((prev) => prev.filter((item) => item.id !== reportId))
    setActiveReportId((prev) => (prev === reportId ? null : prev))
    setToast(t.reportDeleted)
  }

  const downloadReportFromDashboard = () => {
    setToast(t.downloadSimulated)
  }

  const saveReportContent = (changes) => {
    if (!activeReportId) return
    setReports((prev) =>
      prev.map((item) => (item.id === activeReportId ? { ...item, ...changes } : item)),
    )
    setToast(t.reportUpdated)
  }

  const updateAnalyzeField = (field, value) => {
    setAnalyzeForm((prev) => ({ ...prev, [field]: value }))
  }

  const clinicFields = [
    {
      label:
        language === 'es'
          ? 'Nombre legal de la clinica veterinaria'
          : 'Legal name of the veterinary clinic',
      required: true,
      placeholder: language === 'es' ? 'Ej: Clinica Veterinaria San Juan' : 'E.g: Veterinary Clinic San Juan',
    },
    {
      label: language === 'es' ? 'Direccion' : 'Address',
      required: true,
      placeholder: language === 'es' ? 'Ej: Av Principal 123, Ciudad' : 'E.g: Main Ave 123, City',
    },
    {
      label: language === 'es' ? 'Telefono' : 'Phone number',
      required: true,
      placeholder: language === 'es' ? 'Ej: +54 11 5555-1234' : 'E.g: +1 555 123-4567',
    },
  ]

  const profileFields = [
    {
      label: language === 'es' ? 'Numero de Telefono' : 'Phone Number',
      required: false,
      placeholder: '+54 11 5555 7788',
      value: '+54 11 5555 7788',
    },
    {
      label: language === 'es' ? 'Titulo Profesional' : 'Professional Title',
      required: false,
      type: 'select',
      options: ['M.V.', 'D.V.M.', language === 'es' ? 'Tecnico Vet' : 'Vet Tech'],
    },
    {
      label: language === 'es' ? 'Nombre Completo' : 'Full Name',
      required: true,
      placeholder: 'Francisco Pedrosa',
      value: 'Francisco Pedrosa',
    },
    {
      label: language === 'es' ? 'Matricula Profesional (Opcional)' : 'Professional License (Optional)',
      required: false,
      placeholder: language === 'es' ? 'Ej: MP 12345' : 'E.g: MP 12345',
    },
  ]

  return (
    <div className="min-h-screen bg-[#f4f6f8] text-slate-900">
      {showHeader && (
        <Header
          language={language}
          onLanguageChange={(value) => {
            setLanguage(value)
            setToast(LANGUAGE_TEXT[value].languageUpdated)
          }}
          onOpenDashboard={() => setScreen('dashboard')}
          onOpenAnalyze={() => setScreen('analyze')}
          onOpenSettings={() => setScreen('settings')}
          onLogout={() => {
            setScreen('login')
            setToast(t.logoutDone)
          }}
        />
      )}

      {toast && (
        <div className="pointer-events-none fixed left-1/2 top-5 z-[70] -translate-x-1/2 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 shadow-md">
          {toast}
        </div>
      )}

      {screen === 'login' && (
        <LoginPage
          language={language}
          onLanguageChange={(value) => {
            setLanguage(value)
            setToast(LANGUAGE_TEXT[value].languageUpdated)
          }}
          onGoogleContinue={() => {
            resetCurrentCase()
            setAnalyzeForm(buildDefaultAnalyzeForm())
            setReports(
              TABLE_ROWS.map((row) => ({
                ...row,
                caseData: buildDefaultAnalyzeForm(row),
              })),
            )
            setActiveReportId(null)
            setScreen('dashboard')
            setToast(t.googleLoginOk)
          }}
          onContinue={() => {
            resetCurrentCase()
            setAnalyzeForm(buildDefaultAnalyzeForm())
            setReports([])
            setActiveReportId(null)
            setScreen('onboarding-clinic')
          }}
        />
      )}

      {screen === 'onboarding-clinic' && (
        <OnboardingLayout
          language={language}
          onLanguageChange={(value) => {
            setLanguage(value)
            setToast(LANGUAGE_TEXT[value].languageUpdated)
          }}
          step={1}
          total={2}
          title={language === 'es' ? 'Informacion Veterinaria' : 'Veterinary Information'}
          subtitle={
            language === 'es'
              ? 'Completa los datos de tu clinica veterinaria para continuar'
              : 'Complete your veterinary clinic data to continue'
          }
          fields={clinicFields}
          imageTone="light"
          onContinue={() => setScreen('onboarding-profile')}
        />
      )}

      {screen === 'onboarding-profile' && (
        <OnboardingLayout
          language={language}
          onLanguageChange={(value) => {
            setLanguage(value)
            setToast(LANGUAGE_TEXT[value].languageUpdated)
          }}
          step={2}
          total={2}
          title={language === 'es' ? 'Casi listo...' : 'Almost done...'}
          subtitle={
            language === 'es'
              ? 'Necesitamos un par de datos mas para mejorar la experiencia'
              : 'We need to ask you for a couple more details to improve the experience'
          }
          fields={profileFields}
          imageTone="dark"
          onContinue={() => {
            setAnalyzeForm(buildDefaultAnalyzeForm())
            setReports([])
            setActiveReportId(null)
            setScreen('dashboard')
            setToast(t.onboardingDone)
          }}
        />
      )}

      {screen === 'dashboard' && (
        <DashboardPage
          language={language}
          reports={reports}
          onCreateReport={() => {
            resetCurrentCase()
            setAnalyzeForm(buildDefaultAnalyzeForm())
            setActiveReportId(null)
            setScreen('analyze')
          }}
          onOpenReport={openReportFromDashboard}
          onCopyReport={copyReportFromDashboard}
          onDeleteReport={deleteReportFromDashboard}
          onDownloadReport={downloadReportFromDashboard}
        />
      )}

      {screen === 'settings' && (
        <SettingsPage
          language={language}
          onLanguageChange={(value) => {
            setLanguage(value)
            setToast(LANGUAGE_TEXT[value].languageUpdated)
          }}
        />
      )}

      {screen === 'analyze' && (
        <AnalyzePage
          language={language}
          formData={analyzeForm}
          onFieldChange={updateAnalyzeField}
          images={analyzeImages}
          uploading={uploading}
          onAddImages={addAnalyzeImages}
          onClearImages={clearAnalyzeImages}
          onContinue={() => {
            if (uploading) return
            setScreen('viewer')
          }}
        />
      )}

      {screen === 'viewer' && (
        <ViewerPage
          language={language}
          images={analyzeImages}
          onGenerate={() => {
            const existing = activeReportId && reports.some((item) => item.id === activeReportId)
            const reportData = buildNewReport()

            if (existing) {
              setReports((prev) =>
                prev.map((item) =>
                  item.id === activeReportId ? { ...item, ...reportData, id: activeReportId } : item,
                ),
              )
            } else {
              const newReport = { ...reportData, id: Date.now() }
              setReports((prev) => [newReport, ...prev])
              setActiveReportId(newReport.id)
            }

            setToast(t.aiDraftDone)
            setScreen('report')
          }}
        />
      )}

      {screen === 'report' && (
        <ReportPage
          language={language}
          report={reports.find((item) => item.id === activeReportId) || null}
          initialFiles={analyzeImages}
          onSaveReportContent={saveReportContent}
          onBackToViewer={() => {
            const active = reports.find((item) => item.id === activeReportId)
            if (active) {
              setAnalyzeForm(buildDefaultAnalyzeForm(active))
            }
            setScreen('analyze')
          }}
          onBackToDashboard={() => setScreen('dashboard')}
        />
      )}

      {uploading && (
        <UploadOverlay language={language} progress={uploadProgress} count={uploadedCount} total={totalImages} />
      )}
    </div>
  )
}

export default App
