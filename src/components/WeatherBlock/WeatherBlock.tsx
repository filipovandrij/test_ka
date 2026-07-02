import { useEffect } from 'react'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import {
  setBlockCity,
  setBlockDisplayMode,
  setBlockViewMode,
} from '../../features/blocks/blocksSlice'
import {
  addFavorite,
  canAddFavorite,
  isFavorite,
  removeFavoriteByCity,
} from '../../features/favorites/favoritesSlice'
import { openModal } from '../../features/ui/uiSlice'
import { fetchBlockWeather } from '../../features/weather/weatherSlice'
import { t } from '../../i18n/translations'
import type { WeatherBlock } from '../../shared/types/weather'
import { CityAutocomplete } from '../CityAutocomplete/CityAutocomplete'
import { Preloader } from '../Preloader/Preloader'
import { TemperatureChart } from '../TemperatureChart/TemperatureChart'
import { WeatherCard } from '../WeatherCard/WeatherCard'
import '../Button/Button.css'
import './WeatherBlock.css'

interface WeatherBlockProps {
  block: WeatherBlock
  showCityInput?: boolean
  showDelete?: boolean
}

export function WeatherBlockComponent({
  block,
  showCityInput = true,
  showDelete = true,
}: WeatherBlockProps) {
  const dispatch = useAppDispatch()
  const lang = useAppSelector((state) => state.ui.language)
  const activeTab = useAppSelector((state) => state.ui.activeTab)
  const favorites = useAppSelector((state) => state.favorites.items)
  const blocksCount = useAppSelector((state) => state.blocks.items.length)
  const weatherData = useAppSelector((state) => state.weather.byBlockId[block.id])
  const isLoading = useAppSelector((state) => state.weather.loading[block.id])
  const error = useAppSelector((state) => state.weather.error[block.id])

  const favorite = isFavorite(favorites, block.city)

  useEffect(() => {
    if (!block.city) return

    dispatch(
      fetchBlockWeather({
        blockId: block.id,
        city: block.city,
        lang,
        displayMode: block.displayMode,
      }),
    )
  }, [block.id, block.city, block.displayMode, lang, dispatch])

  const handleFavoriteToggle = () => {
    if (!block.city) return

    if (favorite) {
      dispatch(removeFavoriteByCity(block.city))
      return
    }

    if (!canAddFavorite(favorites)) {
      dispatch(openModal({ type: 'favorites-limit', cityName: block.city.name }))
      return
    }

    dispatch(addFavorite(block.city))
  }

  const errorMessage =
    error === 'API_KEY_MISSING'
      ? t(lang, 'errorApiKey')
      : error
        ? t(lang, 'errorGeneric')
        : null

  return (
    <section className="weather-block">
      <div className="weather-block__toolbar">
        {showCityInput ? (
          <CityAutocomplete
            value={block.city}
            onSelect={(city) => dispatch(setBlockCity({ blockId: block.id, city }))}
          />
        ) : (
          <h2 className="weather-block__city-title">
            {block.city?.name}
            {block.city?.country ? `, ${block.city.country}` : ''}
          </h2>
        )}

        <div className="weather-block__actions">
          {block.city && activeTab === 'main' ? (
            <button
              type="button"
              className={`btn btn--favorite ${favorite ? 'btn--favorite-active' : ''}`}
              onClick={handleFavoriteToggle}
            >
              {favorite ? t(lang, 'removeFromFavorites') : t(lang, 'addToFavorites')}
            </button>
          ) : null}

          {block.city && activeTab === 'favorites' ? (
            <button
              type="button"
              className="btn btn--favorite btn--favorite-active"
              onClick={handleFavoriteToggle}
            >
              {t(lang, 'removeFromFavorites')}
            </button>
          ) : null}

          {showDelete && blocksCount > 1 ? (
            <button
              type="button"
              className="btn btn--ghost btn--icon"
              title={t(lang, 'removeBlock')}
              onClick={() =>
                dispatch(openModal({ type: 'confirm-delete-block', blockId: block.id }))
              }
            >
              ✕
            </button>
          ) : null}
        </div>
      </div>

      <div className="weather-block__toggles">
        <div className="toggle-group" role="group">
          <button
            type="button"
            className={`toggle-group__btn ${block.viewMode === 'day' ? 'toggle-group__btn--active' : ''}`}
            onClick={() => dispatch(setBlockViewMode({ blockId: block.id, viewMode: 'day' }))}
          >
            {t(lang, 'viewDay')}
          </button>
          <button
            type="button"
            className={`toggle-group__btn ${block.viewMode === 'week' ? 'toggle-group__btn--active' : ''}`}
            onClick={() => dispatch(setBlockViewMode({ blockId: block.id, viewMode: 'week' }))}
          >
            {t(lang, 'viewWeek')}
          </button>
        </div>

        <div className="toggle-group" role="group">
          <button
            type="button"
            className={`toggle-group__btn ${block.displayMode === 'day' ? 'toggle-group__btn--active' : ''}`}
            onClick={() =>
              dispatch(setBlockDisplayMode({ blockId: block.id, displayMode: 'day' }))
            }
          >
            {t(lang, 'displayDay')}
          </button>
          <button
            type="button"
            className={`toggle-group__btn ${block.displayMode === 'night' ? 'toggle-group__btn--active' : ''}`}
            onClick={() =>
              dispatch(setBlockDisplayMode({ blockId: block.id, displayMode: 'night' }))
            }
          >
            {t(lang, 'displayNight')}
          </button>
        </div>
      </div>

      <div className="weather-block__content">
        {!block.city ? (
          <div className="weather-block__placeholder">{t(lang, 'selectCity')}</div>
        ) : isLoading ? (
          <Preloader label={t(lang, 'loading')} />
        ) : errorMessage ? (
          <div className="weather-block__error">{errorMessage}</div>
        ) : weatherData ? (
          <>
            <WeatherCard data={weatherData} displayMode={block.displayMode} isFavorite={favorite} />
            <TemperatureChart
              viewMode={block.viewMode}
              hourly={weatherData.hourly}
              daily={weatherData.daily}
            />
          </>
        ) : null}
      </div>
    </section>
  )
}
