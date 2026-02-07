import { LANGUAGE_TEXT } from '../../constants/language'

function UploadOverlay({ language, progress, count, total }) {
  const t = LANGUAGE_TEXT[language]

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-white/70 backdrop-blur-sm">
      <div className="text-center">
        <div className="mx-auto h-14 w-14 animate-spin rounded-full border-4 border-slate-300 border-t-blue-500" />
        <h3 className="mt-4 text-3xl font-semibold text-slate-800">{t.uploadingData}</h3>
        <p className="mt-1 text-lg text-slate-600">{t.waitDoNotClose}</p>
      </div>

      <div className="absolute bottom-10 left-1/2 w-[360px] -translate-x-1/2 rounded-2xl border border-slate-200 bg-white px-5 py-4 shadow-xl">
        <div className="mb-2 flex items-center justify-between text-sm font-semibold text-slate-700">
          <span>{t.uploadingImages}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 overflow-hidden rounded-full bg-slate-200">
          <div className="h-full rounded-full bg-blue-500" style={{ width: `${progress}%` }} />
        </div>
        <p className="mt-2 text-center text-xs font-semibold text-slate-500">
          {count} / {total} imagenes
        </p>
      </div>
    </div>
  )
}

export default UploadOverlay
