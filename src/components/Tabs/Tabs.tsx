import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { restoreMainBlocks, setBlocksFromFavorites } from '../../features/blocks/blocksSlice'
import { saveMainBlocks, setActiveTab } from '../../features/ui/uiSlice'
import { t } from '../../i18n/translations'
import type { AppTab } from '../../shared/types/weather'
import './Tabs.css'

export function Tabs() {
  const dispatch = useAppDispatch()
  const activeTab = useAppSelector((state) => state.ui.activeTab)
  const lang = useAppSelector((state) => state.ui.language)
  const mainBlocks = useAppSelector((state) => state.blocks.items)
  const savedMainBlocks = useAppSelector((state) => state.ui.savedMainBlocks)
  const favorites = useAppSelector((state) => state.favorites.items)

  const tabs: { id: AppTab; label: string }[] = [
    { id: 'main', label: t(lang, 'tabMain') },
    { id: 'favorites', label: t(lang, 'tabFavorites') },
  ]

  const handleTabChange = (tab: AppTab) => {
    if (tab === activeTab) return

    if (tab === 'favorites') {
      dispatch(saveMainBlocks(mainBlocks))
      dispatch(setBlocksFromFavorites(favorites))
      dispatch(setActiveTab('favorites'))
      return
    }

    if (savedMainBlocks) {
      dispatch(restoreMainBlocks(savedMainBlocks))
    }
    dispatch(setActiveTab('main'))
  }

  return (
    <nav className="tabs" aria-label="Navigation">
      {tabs.map((tab) => (
        <button
          key={tab.id}
          type="button"
          className={`tabs__item ${activeTab === tab.id ? 'tabs__item--active' : ''}`}
          onClick={() => handleTabChange(tab.id)}
        >
          {tab.label}
        </button>
      ))}
    </nav>
  )
}
