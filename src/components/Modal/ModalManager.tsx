import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { removeBlock } from '../../features/blocks/blocksSlice'
import { removeFavorite } from '../../features/favorites/favoritesSlice'
import { closeModal } from '../../features/ui/uiSlice'
import { clearBlockWeather } from '../../features/weather/weatherSlice'
import { t } from '../../i18n/translations'
import { Modal } from '../Modal/Modal'

export function ModalManager() {
  const dispatch = useAppDispatch()
  const modal = useAppSelector((state) => state.ui.modal)
  const lang = useAppSelector((state) => state.ui.language)
  const favorites = useAppSelector((state) => state.favorites.items)

  if (!modal.type) return null

  const handleClose = () => dispatch(closeModal())

  if (modal.type === 'confirm-delete-block' && modal.blockId) {
    const blockId = modal.blockId

    return (
      <Modal title={t(lang, 'confirmDeleteTitle')} onClose={handleClose}>
        <p className="modal__text">{t(lang, 'confirmDeleteText')}</p>
        <div className="modal__actions">
          <button type="button" className="btn btn--ghost" onClick={handleClose}>
            {t(lang, 'cancel')}
          </button>
          <button
            type="button"
            className="btn btn--danger"
            onClick={() => {
              dispatch(removeBlock(blockId))
              dispatch(clearBlockWeather(blockId))
              dispatch(closeModal())
            }}
          >
            {t(lang, 'confirm')}
          </button>
        </div>
      </Modal>
    )
  }

  if (modal.type === 'favorites-limit') {
    return (
      <Modal title={t(lang, 'favoritesLimitTitle')} onClose={handleClose}>
        <p className="modal__text">{t(lang, 'favoritesLimitText')}</p>
        <div className="modal__favorites-list">
          {favorites.map((city) => (
            <div key={city.id} className="modal__favorite-item">
              <span>
                {city.name}
                {city.country ? `, ${city.country}` : ''}
              </span>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => dispatch(removeFavorite(city.id))}
              >
                {t(lang, 'deleteCityFromFavorites')}
              </button>
            </div>
          ))}
        </div>
        <div className="modal__actions">
          <button type="button" className="btn btn--primary" onClick={handleClose}>
            {t(lang, 'cancel')}
          </button>
        </div>
      </Modal>
    )
  }

  return null
}
