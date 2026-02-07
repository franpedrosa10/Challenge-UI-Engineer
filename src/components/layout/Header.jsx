import { useEffect, useRef, useState } from 'react'
import Avatar from '../common/Avatar'
import BrandMark from '../common/BrandMark'
import { LANGUAGE_TEXT } from '../../constants/language'

function Header({
  language,
  onLanguageChange,
  onOpenDashboard,
  onOpenAnalyze,
  onOpenSettings,
  onLogout,
}) {
  const t = LANGUAGE_TEXT[language]
  const [menuOpen, setMenuOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined
    const onClick = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }
    window.addEventListener('mousedown', onClick)
    return () => window.removeEventListener('mousedown', onClick)
  }, [menuOpen])

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 px-4 py-2 backdrop-blur md:px-8">
      <div className="mx-auto flex w-full max-w-[1200px] items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
        <button onClick={onOpenDashboard} className="flex items-center gap-3">
          <BrandMark />
        </button>

        <div className="hidden items-center gap-5 text-sm font-semibold text-slate-700 md:flex">
          <button onClick={onOpenDashboard} className="rounded-lg px-2 py-1 hover:bg-slate-100">
            {t.myStudies}
          </button>
          <button onClick={onOpenAnalyze} className="rounded-lg px-2 py-1 hover:bg-slate-100">
            {t.newReport}
          </button>
          <select
            value={language}
            onChange={(e) => onLanguageChange(e.target.value)}
            className="rounded-lg border border-slate-200 bg-slate-50 px-2 py-1 text-xs font-semibold text-slate-700"
          >
            <option value="es">ES</option>
            <option value="en">EN</option>
          </select>
        </div>

        <div ref={ref} className="relative">
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex items-center gap-2 rounded-xl border border-slate-200 px-2 py-1.5 hover:bg-slate-50"
          >
            <Avatar label="F" />
            <div className="hidden text-left md:block">
              <p className="text-sm font-semibold text-slate-900">{t.userName}</p>
              <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">{t.userOrg}</p>
            </div>
            <span className="text-sm text-slate-500">v</span>
          </button>

          {menuOpen && (
            <div className="absolute right-0 mt-2 w-56 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl">
              <button
                onClick={() => {
                  setMenuOpen(false)
                  onOpenSettings()
                }}
                className="flex w-full items-center justify-between border-b border-slate-100 px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t.settings}
                <span className="text-slate-400">&gt;</span>
              </button>
              <button
                onClick={() => {
                  setMenuOpen(false)
                  onLogout()
                }}
                className="flex w-full items-center px-4 py-3 text-left text-sm font-semibold text-slate-700 hover:bg-slate-50"
              >
                {t.logout}
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  )
}

export default Header
