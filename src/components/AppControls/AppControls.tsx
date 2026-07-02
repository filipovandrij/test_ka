import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { setLanguage, setTheme } from '../../features/ui/uiSlice'
import { t } from '../../i18n/translations'
import type { Language } from '../../shared/types/weather'
import './AppControls.css'

export function AppControls() {
  const dispatch = useAppDispatch()
  const lang = useAppSelector((state) => state.ui.language)
  const theme = useAppSelector((state) => state.ui.theme)

  return (
    <div className="app-controls">
      <div className="app-controls__group" role="group" aria-label={t(lang, 'language')}>
        {(['uk', 'en'] as Language[]).map((code) => (
          <button
            key={code}
            type="button"
            className={`app-controls__btn ${lang === code ? 'app-controls__btn--active' : ''}`}
            onClick={() => dispatch(setLanguage(code))}
          >
            {code.toUpperCase()}
          </button>
        ))}
      </div>
      <div className="app-controls__group" role="group">
        <button
          type="button"
          className={`app-controls__btn ${theme === 'day' ? 'app-controls__btn--active' : ''}`}
          title={t(lang, 'themeDay')}
          onClick={() => dispatch(setTheme('day'))}
        >
          ☀
        </button>
        <button
          type="button"
          className={`app-controls__btn ${theme === 'night' ? 'app-controls__btn--active' : ''}`}
          title={t(lang, 'themeNight')}
          onClick={() => dispatch(setTheme('night'))}
        >
          🌙
        </button>
      </div>
    </div>
  )
}
