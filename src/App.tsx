import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from './app/hooks'
import { addBlock, setBlocksFromFavorites, setInitialBlockCity } from './features/blocks/blocksSlice'
import { fetchUserCityByIp } from './services/geoApi'
import { MAX_BLOCKS } from './shared/config/constants'
import { t } from './i18n/translations'
import { AppControls } from './components/AppControls/AppControls'
import { Header } from './components/Header/Header'
import { ModalManager } from './components/Modal/ModalManager'
import { Tabs } from './components/Tabs/Tabs'
import { WeatherBlockComponent } from './components/WeatherBlock/WeatherBlock'
import './components/Button/Button.css'
import './styles/index.css'

function AppContent() {
  const dispatch = useAppDispatch()
  const lang = useAppSelector((state) => state.ui.language)
  const theme = useAppSelector((state) => state.ui.theme)
  const activeTab = useAppSelector((state) => state.ui.activeTab)
  const blocks = useAppSelector((state) => state.blocks.items)
  const favorites = useAppSelector((state) => state.favorites.items)

  useEffect(() => {
    document.documentElement.lang = lang
    document.documentElement.dataset.theme = theme
  }, [lang, theme])

  useEffect(() => {
    let cancelled = false

    async function loadDefaultCity() {
      const city = await fetchUserCityByIp()
      if (!cancelled && city) {
        dispatch(setInitialBlockCity(city))
      }
    }

    loadDefaultCity()

    return () => {
      cancelled = true
    }
  }, [dispatch])

  useEffect(() => {
    if (activeTab === 'favorites') {
      dispatch(setBlocksFromFavorites(favorites))
    }
  }, [activeTab, favorites, dispatch])

  const showAddButton = activeTab === 'main' && blocks.length < MAX_BLOCKS
  const isFavoritesEmpty = activeTab === 'favorites' && favorites.length === 0

  return (
    <div className="app">
      <Header />
      <main className="app__main">
        <div className="container">
          <div className="app__top-bar">
            <Tabs />
            <AppControls />
          </div>

          {isFavoritesEmpty ? (
            <div className="app__empty">{t(lang, 'emptyFavorites')}</div>
          ) : (
            <div className="app__blocks">
              {blocks.map((block) => (
                <WeatherBlockComponent
                  key={block.id}
                  block={block}
                  showCityInput={activeTab === 'main'}
                  showDelete={activeTab === 'main'}
                />
              ))}
            </div>
          )}

          {showAddButton ? (
            <div className="app__add-row">
              <button
                type="button"
                className="btn btn--primary"
                onClick={() => dispatch(addBlock())}
              >
                + {t(lang, 'addBlock')}
              </button>
            </div>
          ) : null}

          {activeTab === 'main' && blocks.length >= MAX_BLOCKS ? (
            <p className="app__limit text-muted">{t(lang, 'maxBlocks')}</p>
          ) : null}
        </div>
      </main>
      <ModalManager />
    </div>
  )
}

export default function App() {
  return <AppContent />
}
