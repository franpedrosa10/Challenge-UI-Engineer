import { useEffect, useState } from 'react'
import { LANGUAGE_TEXT } from '../../constants/language'
import { THUMBNAILS } from '../../constants/mockData'

function PanelCard({ title, children }) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-3">
      <p className="mb-3 text-sm font-semibold text-slate-800">{title}</p>
      {children}
    </div>
  )
}

function TextBox({ placeholder }) {
  return (
    <div className="rounded-lg border border-slate-300">
      <div className="flex gap-3 border-b border-slate-200 px-3 py-2 text-xs font-semibold text-slate-500">
        <span>B</span>
        <span>I</span>
        <span>U</span>
        <span>Lista</span>
      </div>
      <textarea
        rows={4}
        placeholder={placeholder}
        className="w-full resize-none px-3 py-2.5 text-sm text-slate-700 outline-none"
      />
    </div>
  )
}

function ViewerPage({ language, images, onGenerate }) {
  const t = LANGUAGE_TEXT[language]
  const hasImages = images.length > 0
  const [activeIndex, setActiveIndex] = useState(0)

  useEffect(() => {
    if (!hasImages) {
      setActiveIndex(0)
      return
    }
    if (activeIndex > images.length - 1) {
      setActiveIndex(0)
    }
  }, [hasImages, activeIndex, images.length])

  const nextImage = () => {
    if (!hasImages) return
    setActiveIndex((prev) => (prev + 1) % images.length)
  }

  const prevImage = () => {
    if (!hasImages) return
    setActiveIndex((prev) => (prev - 1 + images.length) % images.length)
  }

  return (
    <main className="h-[calc(100vh-84px)] bg-[#1f2124] px-3 py-2">
      <div className="mx-auto grid h-full max-w-[1200px] grid-cols-[84px_1fr_360px] gap-3">
        <aside className="rounded-xl border border-slate-700 bg-black/35 p-2">
          <div className="h-full space-y-2 overflow-y-auto pr-1">
            {(hasImages ? images : THUMBNAILS).map((thumb, index) => (
              <button
                key={hasImages ? `${thumb.name}-${index}` : thumb}
                onClick={() => hasImages && setActiveIndex(index)}
                className={`relative h-14 w-full overflow-hidden rounded-lg border bg-slate-800 ${
                  hasImages && index === activeIndex ? 'border-cyan-300' : 'border-slate-600'
                }`}
              >
                {hasImages ? (
                  <img src={thumb.preview} alt={thumb.name} className="h-full w-full object-cover opacity-90" />
                ) : (
                  <>
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-500 to-slate-900" />
                    <span className="relative text-[10px] font-semibold text-slate-200">{thumb}</span>
                  </>
                )}
              </button>
            ))}
          </div>
        </aside>

        <section className="relative overflow-hidden rounded-xl border border-slate-700 bg-black">
          <div className="absolute left-6 top-6 text-xs text-slate-400">SonoScape / DiagnoVet</div>
          <div className="absolute right-6 top-6 text-xs text-slate-400">24/10/2025 08:35:42</div>
          {hasImages ? (
            <img src={images[activeIndex].preview} alt={images[activeIndex].name} className="absolute inset-0 h-full w-full object-contain" />
          ) : (
            <>
              <div className="absolute inset-12 rounded-[46%_46%_42%_42%] border border-slate-700 bg-gradient-to-b from-slate-300 to-slate-900 opacity-90" />
              <div className="absolute bottom-16 left-1/2 -translate-x-1/2 text-2xl font-bold text-yellow-400/85">
                LES LAG
              </div>
            </>
          )}
          <button onClick={prevImage} className="absolute left-4 top-1/2 -translate-y-1/2 rounded-full bg-white/75 px-3 py-2 text-xs font-semibold text-slate-700">
            &lt;
          </button>
          <button onClick={nextImage} className="absolute right-4 top-1/2 -translate-y-1/2 rounded-full bg-white/75 px-3 py-2 text-xs font-semibold text-slate-700">
            &gt;
          </button>
        </section>

        <aside className="flex flex-col rounded-xl border border-slate-300 bg-[#f6f7f9] p-4">
          <div className="space-y-4 overflow-y-auto pr-1">
            <PanelCard title={t.tableStudyType}>
              <select className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm font-medium text-slate-700 outline-none ring-cyan-300 focus:ring">
                <option>{t.examType}</option>
                <option>{language === 'es' ? 'Ecografia abdominal' : 'Abdominal ultrasound'}</option>
              </select>
            </PanelCard>

            <PanelCard title={t.studyReason}>
              <TextBox placeholder={t.presumptiveDiagnosis} />
            </PanelCard>

            <PanelCard title={t.initialObservations}>
              <TextBox placeholder={t.addObservations} />
            </PanelCard>
          </div>

          <button
            onClick={onGenerate}
            className="mt-4 rounded-lg bg-gradient-to-r from-blue-600 to-violet-600 px-4 py-3 text-sm font-semibold text-white"
          >
            {t.aiDraft}
          </button>
        </aside>
      </div>
    </main>
  )
}

export default ViewerPage
