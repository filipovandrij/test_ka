import { useAppSelector } from '../../app/hooks'
import { t } from '../../i18n/translations'
import './Header.css'

export function Header() {
  const lang = useAppSelector((state) => state.ui.language)

  return (
    <header className="header">
      <div className="container header__inner">
        <div className="header__logo">
          <span className="header__logo-icon" aria-hidden="true">
            ☁
          </span>
          <h1 className="header__title">{t(lang, 'appTitle')}</h1>
        </div>
      </div>
    </header>
  )
}
